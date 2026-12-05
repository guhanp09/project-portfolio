'use strict';

for (const collection of document.querySelectorAll('[role="tablist"]')) {
  const tabs = Array.from(collection.querySelectorAll('[role="tab"]'));
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));

  function show(index, focus) {
    tabs.forEach((tab, position) => {
      const active = position === index;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panels[position].hidden = !active;
    });
    if (focus) tabs[index].focus();
    collection.dispatchEvent(new Event('casechange', { bubbles: true }));
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => show(index, false));
    tab.addEventListener('keydown', event => {
      const positions = {
        ArrowRight: (index + 1) % tabs.length,
        ArrowLeft: (index + tabs.length - 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      };
      if (Object.hasOwn(positions, event.key)) {
        event.preventDefault();
        show(positions[event.key], true);
      }
    });
  });
}

const tutorial = document.querySelector('#tutorial-steps');
if (tutorial) setUpTutorial(tutorial.content);

function setUpTutorial(content) {
  const steps = Array.from(content.children);
  const startButton = document.querySelector('#tutorial');
  const workbench = document.querySelector('#try');
  const spotlight = document.createElement('div');
  spotlight.className = 'tutorial-spotlight';
  spotlight.hidden = true;
  spotlight.setAttribute('aria-hidden', 'true');

  const card = document.createElement('aside');
  card.id = 'project-tutorial';
  card.className = 'tutorial-card';
  card.hidden = true;
  card.setAttribute('aria-label', 'Project tutorial');
  card.innerHTML = `
    <div class="tutorial-progress">
      <p id="tutorial-progress"></p>
      <button type="button" aria-label="Skip tutorial">Skip</button>
    </div>
    <div class="tutorial-bar" aria-hidden="true"><span></span></div>
    <h2 tabindex="-1" aria-describedby="tutorial-progress tutorial-copy"></h2>
    <p class="tutorial-copy" id="tutorial-copy"></p>
    <div class="tutorial-nav">
      <button type="button" class="tutorial-back">Back</button>
      <button type="button" class="button tutorial-next">Next</button>
    </div>`;
  workbench.before(spotlight, card);

  const title = card.querySelector('h2');
  const copy = card.querySelector('.tutorial-copy');
  const progress = card.querySelector('#tutorial-progress');
  const skip = card.querySelector('.tutorial-progress button');
  const back = card.querySelector('.tutorial-back');
  const next = card.querySelector('.tutorial-next');
  let index = 0;

  function currentTarget() {
    return workbench.querySelector(steps[index].dataset.target);
  }

  function getLayout() {
    const target = currentTarget().getBoundingClientRect();
    const viewportWidth = document.documentElement.clientWidth;
    const viewportHeight = window.innerHeight;
    const docked = target.left < card.offsetWidth + 36;
    card.toggleAttribute('data-docked', docked);
    return { target, viewportWidth, viewportHeight, docked };
  }

  function positionGuide() {
    if (card.hidden) return;
    const { target, viewportWidth, viewportHeight, docked } = getLayout();
    const maxTop = viewportHeight - card.offsetHeight - 12;
    const guideTop = docked ? maxTop : Math.max(12, Math.min(maxTop, target.top + (target.height - card.offsetHeight) / 2));
    const guideLeft = docked ? (viewportWidth - card.offsetWidth) / 2 : target.left - card.offsetWidth - 18;
    card.style.top = `${guideTop}px`;
    card.style.left = `${guideLeft}px`;

    const left = Math.max(2, target.left - 5);
    const top = Math.max(2, target.top - 5);
    const right = Math.min(viewportWidth - 2, target.right + 5);
    const bottom = Math.min(viewportHeight - 2, target.bottom + 5);
    spotlight.hidden = bottom <= top || right <= left;
    spotlight.style.left = `${left}px`;
    spotlight.style.top = `${top}px`;
    spotlight.style.width = `${right - left}px`;
    spotlight.style.height = `${bottom - top}px`;
  }

  function revealTarget() {
    const { target, viewportHeight, docked } = getLayout();
    const freeHeight = viewportHeight - (docked ? card.offsetHeight + 26 : 16);
    if (target.top < 12 || target.bottom > freeHeight) {
      const top = Math.max(12, (freeHeight - target.height) / 2);
      window.scrollBy({ top: target.top - top, behavior: 'instant' });
    }
    positionGuide();
  }

  function showStep(stepIndex) {
    index = stepIndex;
    const step = steps[index];
    card.hidden = false;
    startButton.setAttribute('aria-expanded', 'true');
    if (step.dataset.case) document.getElementById(step.dataset.case).click();
    title.textContent = step.querySelector('h2').textContent;
    copy.textContent = step.querySelector('p').textContent;
    const stepNumber = index + 1;
    progress.textContent = `Step ${stepNumber} of ${steps.length}`;
    card.style.setProperty('--progress', `${stepNumber / steps.length * 100}%`);
    back.disabled = index === 0;
    next.textContent = stepNumber === steps.length ? 'Finish' : 'Next';
    card.scrollTop = 0;
    revealTarget();
    title.focus({ preventScroll: true });
  }

  function closeTutorial(focusTarget) {
    card.hidden = true;
    startButton.setAttribute('aria-expanded', 'false');
    spotlight.hidden = true;
    startButton.textContent = 'Replay tutorial';
    focusTarget.focus();
  }

  startButton.setAttribute('aria-controls', card.id);
  startButton.setAttribute('aria-expanded', 'false');
  startButton.hidden = false;
  startButton.addEventListener('click', () => showStep(0));
  skip.addEventListener('click', () => closeTutorial(startButton));
  back.addEventListener('click', () => showStep(index - 1));
  next.addEventListener('click', () => {
    if (index + 1 === steps.length) closeTutorial(workbench);
    else showStep(index + 1);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !card.hidden && !event.defaultPrevented) {
      event.preventDefault();
      closeTutorial(startButton);
    }
  });
  workbench.addEventListener('casechange', positionGuide);
  window.addEventListener('scroll', positionGuide, { passive: true });
  window.addEventListener('resize', () => {
    if (!card.hidden) revealTarget();
  });

  function openFromHash() {
    if (window.location.hash === '#tutorial' && card.hidden) showStep(0);
  }

  window.addEventListener('load', openFromHash, { once: true });
  window.addEventListener('hashchange', openFromHash);
}
