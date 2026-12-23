const $=id=>document.getElementById(id);
const drivers=[['Accepted contact (%)',60,30],['Qualified per acceptance (%)',50,40],['Launch per qualified (%)',40,35],['Retained per launch (%)',60,60],['Sales hours per 100',50,22]];
$('drivers').querySelector('tbody').innerHTML=drivers.map(([s,a,b])=>'<tr><td>'+s+'</td>'+[a,b].map((x,i)=>'<td><input style="width:80px" aria-label="'+(i?'Direct ':'Partner ')+s+'" min="'+(s.includes('%')?0:1)+'" max="'+(s.includes('%')?100:10000)+'" required type="number" value="'+x+'"></td>').join('')+'</tr>').join('');
const boxes=[...$('drivers').querySelectorAll('input')];
let csv='';
function calc(){
 const err=boxes.some(b=>!b.checkValidity());$('download').disabled=err;
 if(err){$('eff').textContent='Enter whole rates from 0 to 100 and positive hours.';return}
 const v=boxes.map(b=>b.valueAsNumber);
 const line=(a,b)=>'<div class="stat"><span>'+a+'</span><b>'+b+'</b></div>';
 const format=x=>x.toFixed(2);
 const out=[0,1].map(k=>{let accept=v[k],qual=accept*v[k+2]/100,launch=qual*v[k+4]/100,repeat=launch*v[k+6]/100;return [accept,qual,launch,repeat,repeat*10/v[k+8]]});
 const [p,d]=out,cut=d[4]?10*p[3]/d[4]:null;
 $('eff').innerHTML=['Partner','Direct'].map((n,i)=>line(n,format(out[i][4]))+'<div class="track"><i class="'+(i?'alt':'')+'" style="width:'+(100*out[i][4]/Math.max(.0001,p[4],d[4]))+'%"></i></div>').join('')+
 ['Accepted','Qualified','First launches','Second month'].map((n,j)=>line(n,format(p[j])+' / '+format(d[j]))).join('')+'<p class="note">Partner / direct, per 100 assignments</p><p><strong>'+(Math.abs(p[4]-d[4])<.000001?'Equal productivity.':(p[4]>d[4]?'Partner introductions':'Direct outreach')+' yield more retained advertisers per hour.')+'</strong> '+(cut&&p[3]?'The partner route ties direct outreach at '+format(cut)+' total hours for these 100 brands. Above that, direct outreach wins.':'There is no positive break-even time at these rates.')+'</p>';
 csv=['Simulation per 100 brands,Partner,Direct',...drivers.map(([s],i)=>[s,v[i*2],v[i*2+1]].join(',')),...['Accepted','Qualified','First launches','Second month','Retained per ten hours'].map((s,j)=>[s,p[j],d[j]].join(','))].join('\r\n')
}
$('drivers').oninput=calc;$('restore').onclick=()=>{boxes.forEach(b=>b.value=b.defaultValue);calc()};$('download').onclick=()=>{const link=document.createElement('a');link.download='referral-simulation.csv';link.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));link.click();setTimeout(()=>URL.revokeObjectURL(link.href),2000)};calc();
function start(rows){
 $('choice').innerHTML=rows.map(([x],i)=>'<option value="'+i+'">'+(i+1)+'. '+x+'</option>').join('');
 $('grid').innerHTML=rows.map(([n,b,h,r,v,a])=>'<tr><td>'+n+'</td><td>'+h+'</td><td>'+v+'</td><td>'+a+'</td></tr>').join('');
 const buttons=[...$('verdict').querySelectorAll('button')];
 function draw(v){
  const [n,b,h,r,k,a]=rows[+$('choice').value];
  $('request').textContent='“'+b+'”';$('status').textContent=v?'What the partner knows':'Before the introduction';
  $('behind').innerHTML=v?'<h3>'+h+'</h3><p>'+r+'</p><p><strong>'+k+'.</strong> '+a+'</p>':'<h3>Does a film mean there’s a buyer?</h3><p>Check permission before asking about first-time advertising, commercial rights, spending authority and the ability to fulfil and measure new orders.</p><p>Choose a response to reveal the facts behind the request.</p>';
  $('reason').innerHTML=v?'<p class="note">Your call · '+v+'<br>With the extra information · '+k+'</p>':'';
  buttons.forEach(z=>z.setAttribute('aria-pressed',z.textContent===v));
 }
 $('choice').onchange=()=>draw();$('next').onclick=()=>{$('choice').value=(+$('choice').value+1)%rows.length;draw()};
 buttons.forEach(z=>z.onclick=()=>draw(z.textContent));draw();
}
start(window.briefs);
