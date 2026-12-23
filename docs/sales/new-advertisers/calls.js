const $=id=>document.getElementById(id), money=x=>'₹'+Math.round(x).toLocaleString('en-IN'), stat=(s,x)=>'<div class="stat"><span>'+s+'</span><b>'+x+'</b></div>';
const ids=accounts.map((_,i)=>i),sel=new Set(),modes=[ids,[...ids].sort((a,b)=>accounts[b].budget-accounts[a].budget),[...ids].sort((a,b)=>accounts[b].fair.includes('+')-accounts[a].fair.includes('+')),[]];
let revealed=false,mode=0;
$('focus').innerHTML=accounts.map((a,i)=>'<option value="'+i+'">'+a.name+' · '+a.city+'</option>').join('');
function brief(){
 const a=accounts[+$('focus').value];
 $('brief').innerHTML='<p><a href="'+a.url+'">'+a.product+'</a> · '+a.fair+'</p><div class="note">Proposed Search query</div><b>“'+a.query+'”</b><p><strong>'+a.question+'</strong></p><p>'+a.offer+'</p><div class="note">'+a.company+' · proposed '+money(a.budget)+'</div>';
}
function render(){
 const active=[...sel].map(i=>accounts[i]);
 document.querySelectorAll('#preset button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.k===mode));
 $('num').textContent='Edit selection · '+sel.size+' of 10 calls';
 document.querySelectorAll('#list input').forEach((b,i)=>{b.checked=sel.has(i);b.disabled=sel.size>=10&&!b.checked});
 const delay=+$('delay').value,scale=+$('cut').value/100;
 $('delayText').textContent=delay+' days';$('cutText').textContent=Math.round(scale*100)+'% of baseline';
 let gross=0,weighted=0,live=0;
 $('forecast').innerHTML=active.map(a=>{
 const due=a.day+delay,p=due<=90?a.probability*scale:0;gross+=a.budget;weighted+=a.budget*p;if(p>0)live++;
 return '<tr><td><b>'+a.name+'</b><br>'+money(a.budget)+'</td><td>'+a.scenario+'</td><td>'+(a.day?due:'Hold')+'</td><td>'+(100*p).toFixed(1)+'%</td><td>'+money(a.budget*p)+'</td></tr>'}).join('');
 $('totals').innerHTML='<div class="big">'+money(revealed?weighted:gross)+'</div><p>'+(revealed?'Probability-weighted pilot commitments':'Potential budget before discovery')+'</p>'+stat('Selected accounts',sel.size)+(revealed?stat('In the 90-day window with a chance to launch',live)+stat('Before qualification',money(gross)):'<p class="note">Explore a product before choosing. The simulated calls reveal what could delay or rule out a launch.</p>');
 $('later').hidden=!revealed;$('show').disabled=sel.size===0;$('show').textContent=revealed?'Hide the calls':'Reveal the calls';
}
$('list').innerHTML=accounts.map((a,i)=>'<label><input type="checkbox" value="'+i+'"><span><b>'+a.name+' · '+money(a.budget)+'</b>'+a.product+'<span class="note">'+a.city+' · '+a.fair+'</span></span></label>').join('');
$('list').onchange=e=>{const i=+e.target.value;if(e.target.checked&&sel.size<10)sel.add(i);else sel.delete(i);mode=-1;$('focus').value=i;brief();if(sel.size===0)revealed=false;render()};
function preset(k){mode=k;sel.clear();modes[k].slice(0,10).forEach(i=>sel.add(i));$('focus').value=modes[k][0]||0;brief();if(k===3){$('pick').open=true;revealed=false}render()}
$('preset').onclick=e=>{if(e.target.matches('button'))preset(+e.target.dataset.k)};
$('focus').onchange=brief;$('show').onclick=()=>{revealed=!revealed;render()};$('delay').oninput=$('cut').oninput=render;preset(0);
const fairFields=[['Budget per option (₹)',60000],['Contribution per sale (₹)',30000],['Extra booth quotes',15],['Booth close rate (%)',20],['Search quotes',25],['Search close rate (%)',16],['Search wins that would happen anyway (%)',35]];
$('booth').innerHTML=fairFields.map(([label,v],i)=>'<label>'+label+'<input type="number" required min="'+(i<2?1:0)+'" max="'+(label.includes('%')?100:100000000)+'" value="'+v+'"></label>').join('');
function fair(){
 const fields=[...$('booth').querySelectorAll('input')],o=$('boothAnswer');
 if(fields.some(i=>!i.checkValidity())){o.innerText='Enter valid amounts and rates between 0 and 100%.';return}
 const [budget,m,a,p,b,q,f]=fields.map(i=>i.valueAsNumber),event=a*p/100,ads=b*q/100,inc=ads*(1-f/100),cutoff=ads?100*(1-event/ads):null;
 o.innerHTML='<div class="heroNum">'+(Math.abs(event-inc)<1e-8?'A tie':event>inc?'Booth upgrade':'Search pilot')+'</div>'+stat('Extra event sales · '+event.toFixed(2),money(event*m-budget))+stat('Extra Search sales · '+inc.toFixed(2),money(inc*m-budget))+'<p>'+(Math.max(event,inc)*m<=budget?'Neither option creates a positive contribution. Hold the budget. ':'')+(cutoff===null||cutoff<0?'Even zero overlap cannot put Search ahead.':'Search and the event tie at <strong>'+cutoff.toFixed(1)+'% overlap</strong>. With no overlap, Search would add '+ads.toFixed(2)+' sales.')+'</p>';
}
$('booth').oninput=fair;$('fairReset').onclick=()=>{document.querySelectorAll('#booth input').forEach((e,i)=>e.value=fairFields[i][1]);fair()};fair();
let page=0;
function directory(){
 let r=roster.filter(([n,c,s])=>n.toLowerCase().includes($('search').value.toLowerCase().trim())&&c.includes($('town').value)&&(!$('both').checked||s.includes('+')));
 $('results').replaceChildren();r.slice(8*page,8*(page+1)).forEach(a=>{let tr=$('results').insertRow();for(let x of a)tr.insertCell().textContent=x});
 $('rescount').textContent=r.length+(r.length===1?' name':' names');$('pr').disabled=!page;$('nx').disabled=8*(page+1)>=r.length;$('numPage').innerText=r.length?'Page '+(page+1)+' of '+Math.ceil(r.length/8):'No matches';
}
for(let k of ['town','search','both'])$(k).oninput=()=>{page=0;directory()};$('pr').onclick=()=>{page--;directory()};$('nx').onclick=()=>{page++;directory()};directory()
