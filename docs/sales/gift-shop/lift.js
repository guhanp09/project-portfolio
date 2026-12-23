const $=k=>document.getElementById(k),fmt=v=>v.toLocaleString('en-US'),m=v=>'₹'+fmt(Math.round(v)),fix=v=>v.toFixed(2),stat=(a,b)=>'<div class="stat"><span>'+a+'</span><b>'+b+'</b></div>';
function gift(){
 const n=10-(+$('natural').value);
 $('organic').textContent=(10-n)+' of 10';$('acq').textContent=n?m(2400/n):'No lift';
 $('decision').innerHTML=stat('Additional orders',n)+stat('Additional contribution after ads',m(n*400-2400))+'<p><strong>'+(n>=8?'Clears the target. Verify with a holdout.':n>=6?'Covers the ads but misses the owner’s target.':'The extra orders cannot cover the ads.')+'</strong></p>';
}
$('natural').oninput=gift;gift();
const g=results.overall;
$('counts').innerHTML=[['Eligible',g.conversion.nt,g.conversion.yt],['Withheld',g.conversion.nc,g.conversion.yc],['Exposed',g.asSeen.nt,g.asSeen.yt],['Unexposed',g.asSeen.nc,g.asSeen.yc]].map(([s,n,y])=>'<tr><td>'+s+'</td><td>'+fmt(n)+'</td><td>'+fmt(y)+'</td><td>'+(y*100/n).toFixed(3)+'%</td></tr>').join('');
const buttons=[...$('shares').querySelectorAll('button')];
function share(n){
 const a=results.cuts[n];buttons.forEach(b=>b.setAttribute('aria-pressed',parseInt(b.textContent)===n));
 const groups=[['Random',a.random],['Purchase likelihood',a.risk],['Predicted lift',a.lift]],max=Math.max(...groups.map(([,x])=>x.per10k));
 $('bars').innerHTML=groups.map(([s,x])=>stat(s,fix(x.per10k)+' ['+fix(x.lo)+', '+fix(x.hi)+']')+'<div class="track"><i style="width:'+100*x.per10k/max+'%"></i></div>').join('');
 $('audit').innerHTML=groups.map(([s,x])=>'<tr><td>'+s+'</td><td>'+fmt(x.yt)+' / '+fmt(x.nt)+'</td><td>'+fmt(x.yc)+' / '+fmt(x.nc)+'</td></tr>').join('');
 $('verdict').innerHTML='<small>Lift ranking minus purchase ranking</small><div class="big">'+(a.diff>0?'+':'')+fix(a.diff)+'</div><p>per 10,000 selected · 95% interval ['+a.dlo.toFixed(3)+', '+a.dhi.toFixed(3)+']</p>'+stat('Selected by each',fmt(a.n))+stat('Selected by both',fmt(a.overlap)+' ('+(100*a.overlap/a.n).toFixed(1)+'%)')+'<p><strong>'+(n===100?'Everyone qualifies, so the rules coincide.':a.dhi<0?'The purchase ranking leads on this split.':a.dlo>0?'The lift ranking leads on this split.':'The interval spans zero. No clear winner.')+'</strong></p>';
}
buttons.forEach(b=>b.onclick=()=>share(parseInt(b.textContent)));share(20);
function power(){
 const a=$('p0').valueAsNumber/100,b=$('p1').valueAsNumber/100,p=(a+b)/2;
 $('power').textContent=!(a>0&&b>a&&b<1)?'Choose a higher target below 100%.':fmt(Math.ceil(((1.96*Math.sqrt(2*p*(1-p))+.84162*Math.sqrt(a*(1-a)+b*(1-b)))/(b-a))**2))+' prospects per arm';
}
$('p0').oninput=$('p1').oninput=power;power()
