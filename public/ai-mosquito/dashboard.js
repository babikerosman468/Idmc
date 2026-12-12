let D=[],P=[];const $=x=>document.getElementById(x);
function csv(t){let lines=t.replace(/^\uFEFF/,'').trim().split(/\r?\n/);function row(s){let a=[],v='',q=false;for(let i=0;i<s.length;i++){let c=s[i];if(c=='"'&&q&&s[i+1]=='"'){v+='"';i++}else if(c=='"')q=!q;else if(c==','&&!q){a.push(v);v=''}else v+=c}a.push(v);return a}let h=row(lines.shift());return lines.filter(x=>x.trim()).map(s=>{let a=row(s),o={};h.forEach((k,i)=>o[k]=a[i]||'');return o})}
function n(x){return Number(x)}function pct(x){return n(x)*100}
function metrics(a){let sw=0,A=0,S=0,L=0;for(let r of a){let y=n(r.observed_mortality),p=Math.max(.000001,Math.min(.999999,n(r.predicted_mortality))),w=n(r.tested);if(![y,p,w].every(Number.isFinite)||w<=0)continue;sw+=w;A+=w*Math.abs(y-p);S+=w*(y-p)**2;L-=w*(y*Math.log(p)+(1-y)*Math.log(1-p))}return sw?{mae:A/sw,rmse:Math.sqrt(S/sw),ll:L/sw,brier:S/sw,sw}:null}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function fill(id,vals){let e=$(id),old=e.value;e.innerHTML='<option value="">All</option>'+[...new Set(vals)].sort().map(v=>'<option>'+esc(v)+'</option>').join('');e.value=old}
function filtered(){return P.filter(r=>(!$('species').value||r.species===$('species').value)&&(!$('insect').value||r.insecticide===$('insect').value)&&(!$('study').value||r.study===$('study').value))}
function plot(a){let c=$('plot'),x=c.getContext('2d'),w=c.width,h=c.height,L=65,R=25,T=20,B=48,pw=w-L-R,ph=h-T-B;x.clearRect(0,0,w,h);x.fillStyle='#0b1729';x.fillRect(0,0,w,h);x.font='13px system-ui';x.fillStyle='#a9bad0';x.strokeStyle='#30435e';for(let v=0;v<=100;v+=20){let xx=L+pw*v/100,yy=T+ph-ph*v/100;x.beginPath();x.moveTo(xx,T);x.lineTo(xx,T+ph);x.moveTo(L,yy);x.lineTo(L+pw,yy);x.stroke();x.fillText(v+'%',L-42,yy+4);x.fillText(v+'%',xx-12,T+ph+24)}x.strokeStyle='#e5b85f';x.setLineDash([8,6]);x.beginPath();x.moveTo(L,T+ph);x.lineTo(L+pw,T);x.stroke();x.setLineDash([]);for(let r of a){let ox=pct(r.observed_mortality),py=pct(r.predicted_mortality);if(!Number.isFinite(ox)||!Number.isFinite(py))continue;x.fillStyle='#55c2b5aa';x.beginPath();x.arc(L+pw*ox/100,T+ph-ph*py/100,5,0,Math.PI*2);x.fill()}x.fillStyle='#eaf1fb';x.fillText('Observed mortality (%)',w/2-70,h-8)}
function render(){if(!P.length)return;let a=filtered(),m=metrics(a),all=metrics(P),th=+$('threshold').value;$('tests').textContent=P.length;$('mae').textContent=(all.mae*100).toFixed(2)+' pp';$('thval').textContent=th+'%';$('below').textContent=a.filter(r=>pct(r.predicted_mortality)<th).length;$('above').textContent=a.filter(r=>pct(r.predicted_mortality)>=th).length;$('filtered').textContent=a.length;if(m){$('metrics').innerHTML=[['Weighted MAE',m.mae.toFixed(5)],['Weighted RMSE',m.rmse.toFixed(5)],['Weighted log-loss',m.ll.toFixed(5)],['Weighted Brier score',m.brier.toFixed(5)],['Mosquitoes represented',Math.round(m.sw).toLocaleString()]].map(v=>'<div class="metric"><span>'+v[0]+'</span><b>'+v[1]+'</b></div>').join('');$('uncertainty').innerHTML='Weighted RMSE: '+m.rmse.toFixed(5)+'<br>Weighted log-loss: '+m.ll.toFixed(5)+'<br>Weighted Brier: '+m.brier.toFixed(5)}else $('metrics').textContent='No valid records for these filters.';$('tbody').innerHTML=a.slice(0,300).map(r=>'<tr><td>'+esc(r.study)+'</td><td>'+esc(r.species)+'</td><td>'+esc(r.insecticide)+'</td><td>'+(pct(r.observed_mortality)).toFixed(1)+'%</td><td>'+(pct(r.predicted_mortality)).toFixed(1)+'%</td><td>'+esc(r.tested)+'</td><td>'+((n(r.predicted_mortality)-n(r.observed_mortality))*100).toFixed(1)+' pp</td></tr>').join('')||'<tr><td colspan="7">No matching records.</td></tr>';plot(a)}
async function load(input,kind){let f=input.files[0];if(!f)return;let a=csv(await f.text());if(kind==='d'){D=a;$('assays').textContent=D.length;$('studies').textContent=new Set(D.map(r=>r.synthetic_study)).size}else{P=a;fill('species',P.map(r=>r.species));fill('insect',P.map(r=>r.insecticide));fill('study',P.map(r=>r.study))}$('status').textContent=D.length&&P.length?'Loaded '+D.length+' assay records and '+P.length+' held-out predictions. Dashboard ready.':'Loaded '+a.length+' records. Select the other CSV.';if(D.length&&P.length)render()}
async function autoLoad(){
 try{
  const [d,p]=await Promise.all([
   fetch('/ai-mosquito/SYNTHETIC_ASSAY_DATA.csv'),
   fetch('/ai-mosquito/SYNTHETIC_HELDOUT_PREDICTIONS.csv')
  ]);
  if(!d.ok||!p.ok)throw Error('CSV files unavailable');
  D=csv(await d.text());
  P=csv(await p.text());
  $('assays').textContent=D.length;
  $('studies').textContent=new Set(D.map(r=>r.synthetic_study)).size;
  fill('species',P.map(r=>r.species));
  fill('insect',P.map(r=>r.insecticide));
  fill('study',P.map(r=>r.study));
  $('status').textContent='Synthetic datasets loaded automatically. Dashboard ready.';
  render();
 }catch(e){
  $('status').textContent='Automatic loading unavailable. Please select the two CSV files manually.';
 }
}
autoLoad();
$('dataFile').onchange=e=>load(e.target,'d');$('predFile').onchange=e=>load(e.target,'p');['species','insect','study','threshold'].forEach(id=>$(id).addEventListener('input',render));plot([]);
