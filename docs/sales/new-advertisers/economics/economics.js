const $=i=>document.getElementById(i), money=n=>(n<0?'−':'')+'₹'+Math.abs(n).toLocaleString('en-IN',{maximumFractionDigits:2}),stat=(x,n)=>'<div class="stat"><span>'+x+'</span><b>'+n+'</b></div>';
const labels=['First order revenue','Variable fulfilment cost','Extra freight paid by seller','Displaced contribution','Amount to retain','Expected repeat contribution','Qualified leads that buy (%)','Orders that are additional (%)','Qualified leads','Available order slots','Extra creative cost'];
let selected=0;
$('presets').innerHTML=sectors.map(([n],i)=>'<button data-ind="'+i+'">'+n+'</button>').join('');
// Relative binomial probabilities from the mode, so the zero-order mass can underflow safely.
function expected(n,p,k){
 if(!n||!k||!p)return 0;
 if(p===1||k>=n)return Math.min(n*p,k);
 const m=Math.floor((n+1)*p);let w=1,total=1,sum=Math.min(k,m);
 for(let j=m;j>0&&w>0;j--){w*=j/(n-j+1)*((1-p)/p);total+=w;sum+=w*Math.min(j-1,k)}
 w=1;for(let j=m;j<n&&w>0;j++){w*=(n-j)/(j+1)*(p/(1-p));total+=w;sum+=w*Math.min(j+1,k)}
 return Math.min(k,n*p,sum/total);
}
function recalc(){
 const a=[...$('fields').querySelectorAll('input')],o=$('answer');
 if(a.some(x=>!x.checkValidity())){o.innerText='Use non-negative whole numbers. Rates must be between 0 and 100%.';return}
 const [r,v,f,d,m,t,q,k,l,c,h]=a.map(x=>x.valueAsNumber);
 const net=r-v-f-d-m+t,cap=Math.max(0,net),orders=l*q*k/10000,slots=expected(l,q*k/10000,c),media=Math.max(0,cap*slots-h),lead=cap*q*k/10000;
 const why=net<=0?'Renegotiate the price or free up a slot. The order cannot fund acquisition.':!slots?'No additional orders can be served at these inputs.':media<=0?'Production of the ad consumes the available budget. Reuse an existing creative or wait.':orders>c?'Capacity limits the test. Reduce reach or agree on a later delivery window.':'These are ceilings. Start below them and verify the first qualified lead.';
 o.innerHTML='<small>Capacity-adjusted media limit · 90 days</small><div class="big">'+money(Math.round(media))+'</div>'+stat('Headroom per additional order',money(net))+stat('Per lead before capacity and creative',money(lead))+stat('Expected additional orders',orders.toFixed(2))+stat('Expected orders fulfilled',slots.toFixed(3))+stat('Media limit per planned lead',l?money(media/l):'No leads')+'<p>'+why+'</p>';
}
function choose(n){
 selected=n;document.querySelectorAll('#presets button').forEach((b,i)=>b.setAttribute('aria-pressed',i===n));
 const [,arr,q,a]=sectors[n];$('fields').innerHTML=arr.map((x,j)=>'<label>'+labels[j]+'<input type="number" required min="0" max="'+([6,7].includes(j)?100:[8,9].includes(j)?100000:1000000000)+'" value="'+x+'"></label>').join('');
 $('ask').innerText=q;$('advice').innerText=a;recalc();
}
$('fields').oninput=recalc;$('presets').onclick=e=>{if(e.target.matches('button'))choose(+e.target.dataset.ind)};$('reset').onclick=()=>choose(selected);choose(0);
