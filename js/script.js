const $=(s,r=document)=>r.querySelector(s);
const W=[[90,7],[82,8],[75,8],[86,8],[91,8],[52,10],[3,8]];
const n=null,x='x';
const people=[["T-01","Tələbə A"],["T-02","Tələbə B"],["T-03","Tələbə C"],["T-04","Tələbə D"],["T-05","Tələbə E"],["T-06","Tələbə F"],["T-07","Tələbə G"]];
const D={
6:{cols:[["Tableau","Homework"],["Tableau","Case study"],["SPSS","Homework D1"],["SPSS","Homework D2"],["SPSS","Case study 1"],["SPSS","Case study 2"],["Python","Homework D1"],["Python","Case study 1"],["SQL","Homework D1"]],
rows:[[n,n,x,x,x,x,x,x,x],[n,n,x,x,x,x,x,x,x],[n,n,10,n,9.9,n,8.5,10,9],[n,n,10,n,10,n,10,10,10],[n,n,10,n,10,n,4.5,10,9.9],[n,n,10,n,9.9,n,10,10,10],[n,n,10,n,9.9,n,9,10,n]]},
7:{cols:[["Python","Homework D1"],["Python","Case D1"],["R","Homework D1"],["R","Case D1"],["Python","Homework D2"],["Python","Case D2"],["R","Homework D2"],["R","Case D2"]],
rows:[[x,x,x,x,x,x,x,x],[x,x,x,x,x,x,x,x],[n,n,9.5,n,n,n,n,n],[n,n,n,n,n,n,n,n],[n,n,n,n,n,n,n,n],[n,n,n,n,n,n,n,n],[n,n,n,n,n,n,n,n]]}
};
const cls=p=>p>=85?'':p>=60?'w':'r', pcls=p=>p>=85?'ok':p>=60?'w':'r';

function table(w){const d=D[w];
 const groups=[];d.cols.forEach(c=>{const l=groups[groups.length-1];l&&l[0]===c[0]?l[1]++:groups.push([c[0],1])});
 let h=`<div class="scroll"><table><thead><tr><th rowspan="2">İştirakçı</th>${groups.map(g=>`<th colspan="${g[1]}">${g[0]}</th>`).join('')}<th rowspan="2">Təhvil</th><th rowspan="2">Bal</th><th rowspan="2">Ort.</th></tr><tr>${d.cols.map(c=>`<th>${c[1]}</th>`).join('')}</tr></thead><tbody>`;
 people.forEach((p,ri)=>{h+=`<tr data-r="${(p[0]+' '+p[1]).toLowerCase()}"><td><b>${p[0]}</b><small>${p[1]}</small></td>`;
  d.rows[ri].forEach(v=>{
   if(v===x)h+='<td class="na">–</td>';
   else h+=`<td><span class="cell"><input type="checkbox" ${v!=null?'checked':''} aria-label="Təhvil verildi"><input class="g" type="number" min="0" max="10" step="0.1" value="${v??''}" ${v==null?'disabled placeholder="–"':''}></span></td>`});
  h+=`<td><span class="chip"></span></td><td class="sm"></td><td class="sm"></td></tr>`});
 return h+'</tbody></table></div>'}
function calc(tr){const cells=[...tr.querySelectorAll('.cell')];let d=0,s=0;
 cells.forEach(c=>{const ck=c.children[0],g=c.children[1];if(ck.checked){d++;s+=parseFloat(g.value)||0}});
 const t=cells.length,chip=tr.querySelector('.chip');
 chip.textContent=`${d}/${t}`;chip.classList.toggle('d',d>0);
 const tds=tr.querySelectorAll('.sm');tds[0].textContent=s?+s.toFixed(1):0;tds[1].textContent=d?(s/d).toFixed(2):'–'}

$('#bars').innerHTML=Array.from({length:12},(_,i)=>{const p=W[i]?W[i][0]:null;return `<div><span class="${p==null?'e':cls(p)}" style="--h:${p??0}"></span><em>${i+1}</em></div>`}).join('');
const miss=people.map(p=>[p[1],0]);[6,7].forEach(k=>D[k].rows.forEach((r,i)=>r.forEach(v=>{if(v===null)miss[i][1]++})));
$('#att').innerHTML=miss.sort((a,b)=>b[1]-a[1]).slice(0,3).map(m=>`<li><span>${m[0]}</span><em>${m[1]} gözləyən təhvil</em></li>`).join('');
const PH=[['Əsaslar','Python, SQL və statistika bazası',1,4],['Alət ustalığı','Tableau, SPSS, R və Python tətbiqi',5,8],['Yekun mərhələ','İmtahan və capstone layihəsi',9,12]],weeks=$('#weeks');
PH.forEach(([t,d,a,b],pi)=>{let sum=0,h='';for(let k=a;k<=b;k++){const w=W[k-1],has=!!D[k];sum+=w?w[0]:0;
 h+=w?`<div class="week" data-w="${k}"><button class="wh" ${has?'':'disabled'} aria-expanded="false"><h3>Week ${k}</h3><span class="pill ${pcls(w[0])}">${w[0]}% tamamlanıb</span><span class="bar"><i class="${cls(w[0])}" style="--p:${w[0]}"></i></span><span class="cnt">${w[1]} tapşırıq</span><span class="chev">${has?'▾':''}</span></button>${has?`<div class="body"><div>${table(k)}</div></div>`:''}</div>`
 :`<div class="week" data-w="${k}"><button class="wh" disabled><h3>Week ${k}</h3><span class="pill">Planlaşdırılıb</span><span class="bar"></span><span class="cnt">Tapşırıq yoxdur</span><span class="chev"></span></button></div>`}
 const avg=Math.round(sum/(b-a+1)),el=document.createElement('section');el.className='ph rv';el.style.setProperty('--i',pi);
 el.innerHTML=`<header class="ph-h"><span class="ph-n">0${pi+1}</span><div><h3>${t}</h3><p>${d} · Week ${a}–${b}</p></div><div class="ph-p"><b>${avg}%</b><span class="bar"><i style="--p:${avg}"></i></span></div></header><div class="ph-b">${h}</div>`;weeks.appendChild(el)});
$('#wsel').insertAdjacentHTML('beforeend',Array.from({length:12},(_,i)=>`<option value="${i+1}">Week ${i+1}</option>`).join(''));
document.querySelectorAll('tbody tr').forEach(calc);
weeks.addEventListener('click',e=>{const b=e.target.closest('.wh');if(!b||b.disabled)return;const o=b.parentElement.classList.toggle('open');b.setAttribute('aria-expanded',o)});
weeks.addEventListener('change',e=>{const c=e.target.closest('.cell');if(!c)return;const [ck,g]=c.children;
 if(e.target===ck){g.disabled=!ck.checked;if(ck.checked){g.value=g.value||10}else g.value=''}else{let v=Math.min(10,Math.max(0,parseFloat(g.value)));g.value=isNaN(v)?'':v}
 calc(c.closest('tr'))});
let allOpen=false;$('#all').onclick=e=>{allOpen=!allOpen;document.querySelectorAll('.week').forEach(w=>{if(w.querySelector('.body'))w.classList.toggle('open',allOpen)});e.target.textContent=allOpen?'Hamısını bağla':'Hamısını aç'};
function filter(){const q=$('#q').value.trim().toLowerCase(),s=$('#wsel').value;
 document.querySelectorAll('.week').forEach(w=>{w.style.display=!s||w.dataset.w===s?'':'none'});
 document.querySelectorAll('tbody tr').forEach(r=>r.style.display=r.dataset.r.includes(q)?'':'none');
 document.querySelectorAll('.ph').forEach(p=>p.style.display=[...p.querySelectorAll('.week')].some(w=>w.style.display!=='none')?'':'none');
 if(q)document.querySelectorAll('.week').forEach(w=>{if(w.querySelector('.body'))w.classList.add('open')})}
$('#q').oninput=filter;$('#wsel').onchange=filter;
const T=["Homework & Case study","Weekly & Total Grading","Midterm","Final","Capstone"],tabs=$('#tabs'),msg=$('#tabmsg');
function tab(i){[...tabs.children].forEach((b,j)=>b.classList.toggle('on',i===j));msg.innerHTML=i===0?'Ev tapşırıqları yuxarıdakı həftələrdə göstərilir. Hər xananı işarələyib qiymət yaza bilərsən.':`<b>${T[i]}</b> üçün hələ məlumat yoxdur.<br>Google cədvəlindən yenilə və ya Excel faylı yüklə.`}
T.forEach((t,i)=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>tab(i);tabs.appendChild(b)});tab(0);
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)}
document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>toast(b.dataset.t));
(function(){const r=document.documentElement,b=$('#th'),set=v=>{r.dataset.theme=v;b.textContent=v==='dark'?'☀':'☾'};set(r.dataset.theme||'dark');
 b.onclick=()=>{const v=r.dataset.theme==='dark'?'light':'dark';set(v);try{localStorage.setItem('theme',v)}catch(e){}}})();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});document.querySelectorAll('.rv').forEach(el=>io.observe(el));
const nio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)document.querySelectorAll('.nav a[data-s]').forEach(a=>a.classList.toggle('on',a.dataset.s===e.target.id))}),{rootMargin:'-40% 0px -55% 0px'});['xulase','heftaler','baholama'].forEach(id=>nio.observe(document.getElementById(id)));
// sidebar
(function(){
const P={home:'M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',cap:'M22 9L12 4 2 9l10 5 10-5zM6 11v5c3 2.5 9 2.5 12 0v-5',users:'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-3.3 2.7-5 6-5s6 1.7 6 5M17 11a2.5 2.5 0 1 0 0-5M17.5 15c2.2.3 3.5 1.8 3.5 5',check:'M4 5h16v14H4zM8 12l3 3 5-6',cal:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',go:'M9 6l6 6-6 6'};
const sv=(d,c='')=>`<svg ${c?`class="${c}" `:''}viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const it=(k,l,h)=>`<a class="si" href="${h}"><span class="li">${sv(P[k])}</span><span>${l}</span></a>`,nm=((document.querySelector('.me b')||{}).textContent||'Xumar Həsənova').trim();
$('#side').innerHTML=`<div class="lg"><i class="bm"></i><b>Academy</b></div><span class="kp">KOMANDA PORTALI</span><div class="nv"><a class="si root" href="#hub"><span class="li">${sv(P.home)}</span><span>İdarəetmə</span>${sv(P.go,'br')}</a><div class="tr"><div class="tr-in"><div class="tr-h">Tədris</div>${it('cap','Bootcamplar','#bootcamplar')}${it('users','Tələbələr','#telebeler')}${it('check','Tapşırıqlar','#tapsiriqlar')}${it('cal','Agenda','#agenda')}</div></div></div><div class="sd"><i>${nm[0]}</i><div><b>${nm}</b><small>Hesabım</small></div><span class="dot"></span></div>`;
const sd=$('#side'),sh=$('#sh'),mb=$('#mb'),tog=o=>{sd.classList.toggle('open',o);sh.classList.toggle('on',o);mb.setAttribute('aria-expanded',o)};
mb.onclick=()=>tog(!sd.classList.contains('open'));sh.onclick=()=>tog(false);addEventListener('keydown',e=>e.key==='Escape'&&tog(false));
sd.addEventListener('click',e=>{if(e.target.closest('.si'))tog(false)});
window.SB={td:v=>sd.classList.toggle('td',v),open:()=>tog(true)};
})();
// radial hub + section pages
(function(){
const I={home:'M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',cap:'M22 9L12 4 2 9l10 5 10-5zM6 11v5c3 2.5 9 2.5 12 0v-5',users:'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-3.3 2.7-5 6-5s6 1.7 6 5M17 11a2.5 2.5 0 1 0 0-5M17.5 15c2.2.3 3.5 1.8 3.5 5',check:'M4 5h16v14H4zM8 12l3 3 5-6',chart:'M4 20V4M4 20h16M9 20v-7M14 20V9M19 20v-4',cal:'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',brief:'M4 8h16v11H4zM9 8V5h6v3M4 13h16',award:'M12 3a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM8.5 12.5L7 21l5-3 5 3-1.5-8.5'};
const ic=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${I[k]}"/></svg>`;
const N=[['tedris','Tədris','cap'],['karyera','Karyera','brief'],['sertifikat','Sertifikat','award'],['hesabat','Hesabat','chart']];
const hub=$('#hub'),pts=N.map((_,i)=>{const a=-Math.PI/2+i*2*Math.PI/N.length;return[50+40*Math.cos(a),50+40*Math.sin(a)]});
const paths=pts.map(([px,py],i)=>{const dx=px-50,dy=py-50,l=Math.hypot(dx,dy),cx=(50+px)/2-dy/l*7,cy=(50+py)/2+dx/l*7;return `<path d="M50 50Q${cx.toFixed(1)} ${cy.toFixed(1)} ${px.toFixed(1)} ${py.toFixed(1)}" pathLength="1" style="--i:${i}"/>`}).join('');
hub.innerHTML=`<button class="hx" aria-label="Bağla">✕</button><div class="hub-in"><svg class="ln" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${paths}</svg><div class="hn c" style="left:50%;top:50%;--i:0"><span class="hc">${ic('home')}</span><span class="hl">İdarəetmə</span></div>${N.map((n,i)=>{const t=n[0]==='tedris'?'button':'a';return `<${t} class="hn" ${t==='a'?`href="#${n[0]}"`:'data-td'} style="left:${pts[i][0].toFixed(1)}%;top:${pts[i][1].toFixed(1)}%;--i:${i+1}"><span class="hc">${ic(n[2])}</span><span class="hl">${n[1]}</span></${t}>`}).join('')}</div>`;
const st=people.map((p,i)=>{let ok=0,tot=0,sum=0,ms=0;[6,7].forEach(k=>D[k].rows[i].forEach(v=>{if(v===x)return;tot++;if(v===null)ms++;else{ok++;sum+=v}}));return{id:p[0],name:p[1],ok,tot,ms,avg:ok?sum/ok:0,pct:tot?Math.round(ok/tot*100):0}});
const pg=(id,t,s,b)=>`<section class="pg" id="pg-${id}" hidden><div class="pgw"><a class="crumb" href="#hub">← İdarəetmə</a><h2 class="pgt">${t}</h2><p class="pgs">${s}</p>${b}</div></section>`,dm='<span class="demo">Nümunə məlumat</span>';
const KC=[['CV hazırlanır',[0,1]],['Müraciət göndərilib',[2,3]],['Müsahibə',[4,5]],['Təklif',[6]]];
const DY=[['B.e.',[['10:00','Python dərsi'],['14:00','Case study'],['17:00','Mentor saatı']]],['Ç.a.',[['10:00','SQL dərsi'],['14:00','Tableau praktika'],['17:00','Sual-cavab']]],['Çər.',[['10:00','SPSS dərsi'],['14:00','Case study'],['17:00','Karyera klubu']]],['C.a.',[['10:00','R dərsi'],['14:00','Komanda işi'],['17:00','Mentor saatı']]],['Cümə',[['10:00','Həftə təkrarı'],['14:00','Təqdimatlar'],['17:00','Rəy görüşü']]]];
const today=(new Date().getDay()+6)%7,miss=st.reduce((a,b)=>a+b.ms,0),el=st.filter(s=>s.pct>=80&&s.avg>=7).length;
$('#pages').innerHTML=
pg('telebeler','Tələbələr','6 və 7-ci həftələrin real təhvil və qiymət məlumatlarına əsaslanır.',`<div class="sgrid">${st.map(s=>`<div class="sc"><div class="sc-h"><i>${s.name.slice(-1)}</i><div><b>${s.name}</b><small>${s.id}</small></div><span class="pill ${pcls(s.pct)}">${s.pct}%</span></div><span class="bar"><i class="${cls(s.pct)}" style="--p:${s.pct}"></i></span><div class="mini"><div><small>Təhvil</small><b>${s.ok}/${s.tot}</b></div><div><small>Orta bal</small><b>${s.ok?s.avg.toFixed(2):'–'}</b></div><div><small>Gözləyən</small><b>${s.ms}</b></div></div></div>`).join('')}</div>`)+
pg('karyera','Karyera '+dm,'Məzunların iş axtarışı mərhələləri.',`<div class="kb">${KC.map(([t,a])=>`<div class="col"><h3>${t}<span>${a.length}</span></h3>${a.map(i=>`<div class="kc">${st[i].name}</div>`).join('')}</div>`).join('')}</div>`)+
pg('sertifikat','Sertifikat','Meyar: təhvillərin ≥80%-i və orta bal ≥7. '+el+' tələbə hazırdır.',`<div class="sgrid">${st.map(s=>{const e=s.pct>=80&&s.avg>=7;return `<div class="cert"><small>SERTİFİKAT</small><h3>${s.name}</h3><p>Bootcamp 45 · Data Science</p><span class="pill ${e?'ok':'w'}">${e?'Hazırdır':'Gözləyir'}</span></div>`}).join('')}</div>`)+
pg('tapsiriqlar','Tapşırıqlar','Həftələr üzrə tapşırıq sayı və təhvil. Detallı qiymətlər üçün həftəni aç.',`<div class="scroll"><table><thead><tr><th>Həftə</th><th>Tapşırıq</th><th>Təhvil</th><th></th></tr></thead><tbody>${Array.from({length:12},(_,i)=>{const w=W[i],k=i+1;return `<tr><td><b>Week ${k}</b></td><td>${w?w[1]:'–'}</td><td>${w?`<span class="pill ${pcls(w[0])}">${w[0]}%</span>`:'<span class="pill">Planlaşdırılıb</span>'}</td><td>${D[k]?`<button class="btn g" data-go="${k}">Aç</button>`:''}</td></tr>`}).join('')}</tbody></table></div>`)+
pg('agenda','Agenda '+dm,'Həftəlik dərs və görüş cədvəli.',`<div class="ag">${DY.map(([d,a],i)=>`<div class="dc${i===today?' today':''}"><h3>${d}${i===today?' · bu gün':''}</h3>${a.map(z=>`<div class="sl2"><b>${z[0]}</b>${z[1]}</div>`).join('')}</div>`).join('')}</div>`)+
pg('hesabat','Hesabat','Bootcamp 45 üzrə ümumi göstəricilər.',`<div class="bento"><div class="t s3"><small>Cari tamamlanma</small><div class="big">68%</div></div><div class="t s3"><small>12 həftə üzrə</small><div class="big">40%</div></div><div class="t s3"><small>Orta qiymət</small><div class="big">9.48</div></div><div class="t s3"><small>Gözləyən təhvil</small><div class="big">${miss}</div></div><div class="t s7"><small>Həftələr üzrə tamamlanma</small><div class="bars">${$('#bars').innerHTML}</div></div><div class="t s5"><small>Orta bala görə</small><ul class="att">${[...st].sort((a,b)=>b.avg-a.avg).slice(0,4).map(s=>`<li><span>${s.name}</span><em style="color:var(--ok)">${s.ok?s.avg.toFixed(2):'–'}</em></li>`).join('')}</ul></div></div><div class="act"><button class="btn" data-t="Excel yükləmə nümunə səhifədə qapalıdır">Excel yüklə</button></div>`);
document.querySelectorAll('#pages [data-t]').forEach(b=>b.onclick=()=>toast(b.dataset.t));
$('#pages').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(!b)return;nav('heftaler');setTimeout(()=>{const w=document.querySelector('.week[data-w="'+b.dataset.go+'"]');w&&w.classList.add('open')},80)});
const V=['telebeler','karyera','sertifikat','tapsiriqlar','agenda','hesabat'],bd=document.body,close=()=>nav('bootcamplar');
function route(h){if(typeof h!=='string')h=location.hash.slice(1);const sub=V.includes(h);bd.classList.toggle('sub',sub);
 document.querySelectorAll('.pg').forEach(p=>p.hidden=p.id!=='pg-'+h);hub.classList.toggle('on',h==='hub');hub.setAttribute('aria-hidden',h!=='hub');
 document.querySelectorAll('.si').forEach(a=>a.classList.remove('on'));if(['telebeler','tapsiriqlar','agenda'].includes(h))SB.td(true);
 const c=document.querySelector('.si[href="#'+(sub||h==='hub'?h:'bootcamplar')+'"]');c&&c.classList.add('on');
 if(sub||h==='bootcamplar')scrollTo(0,0);else if(h&&h!=='hub'){const t=document.getElementById(h);t?setTimeout(()=>t.scrollIntoView(),0):scrollTo(0,0)}}
const nav=h=>{try{location.hash='#'+h}catch(e){}route(h)};
addEventListener('hashchange',route);
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||a.getAttribute('href')==='#')return;e.preventDefault();nav(a.getAttribute('href').slice(1))});
hub.addEventListener('click',e=>{if(e.target.closest('[data-td]')){SB.td(true);nav('bootcamplar');if(innerWidth<1100)setTimeout(SB.open,350);return}if(e.target.closest('.hx')||e.target===hub||e.target.classList.contains('hub-in'))close()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&hub.classList.contains('on'))close()});route();
})();
// hero: name + daily quote
(function(){try{
const nm=((document.querySelector('.me b')||{}).textContent||'').trim().replace(/\s+/g,' '),d=new Date();
$('#dHi').innerHTML='<span class="gw">Xoş gəlmisiniz,</span><span class="gn"></span>';if(nm)$('#dHi .gn').textContent=nm;else $('#dHi .gn').remove();
const Q=[["Min millik yol bir addımdan başlayır.","Lao Tszı","Filosof","Dao De Tszin, 64"],["Öyrənib düşünməyən boşuna çalışır, düşünüb öyrənməyən isə təhlükəyə düşür.","Konfutsi","Filosof","Lunyu (Söhbətlər), 2.15"],["Bütün insanlar təbiətən bilməyə can atırlar.","Aristotel","Filosof","Metafizika, I kitab"],["Mən yalnız onu bilirəm ki, heç nə bilmirəm.","Sokrat","Filosof","Platon, Sokratın müdafiəsi (məzmunca)"],["Bizi narahat edən hadisələrin özü deyil, onlara verdiyimiz qiymətdir.","Epiktet","Stoik filosof","Enxeiridion, 5"],["Əməlin qarşısındakı maneə əməlin özünə yol açır.","Mark Avreli","Filosof, imperator","Özümə, 5.20"],["İşlər çətin olduğu üçün cəsarət etmirik deyil; cəsarət etmədiyimiz üçün çətinləşir.","Seneka","Filosof","Lusiliyə məktublar, 104"],["Yaşamaq üçün səbəbi olan insan demək olar ki, hər cür “necə”yə dözə bilər.","Fridrix Nitsşe","Filosof","Bütlərin alatoranlığı, 1888"],["İnsandan hər şeyi almaq olar, yalnız bir şeyi yox: verilmiş şəraitdə öz yolunu seçmək azadlığını.","Viktor Frankl","Psixiatr","İnsanın məna axtarışı, 1946"],["Təxəyyül biliyin özündən daha vacibdir.","Albert Eynşteyn","Fizik","The Saturday Evening Post, 1929"],["Mənim xüsusi istedadım yoxdur, sadəcə güclü maraq duyuram.","Albert Eynşteyn","Fizik","K. Zeeligə məktub, 1952"],["Təhsil gələcək həyata hazırlıq deyil, həyatın özüdür.","Con Dyui","Filosof, pedaqoq","Mənim pedaqoji kredom, 1897"],["Əlində yalnız çəkic varsa, hər şeyi mismar kimi görməyə başlayırsan.","Abraham Maslou","Psixoloq","Elmin psixologiyası, 1966"],["Təhsilin əsas məqsədi təkcə əvvəlkilərin etdiyini təkrarlamayan, yeni şeylər edə bilən insanlar yetişdirməkdir.","Jan Piaje","Psixoloq","Kornell universitetində çıxış, 1964"],["Öz ağlından istifadə etməyə cəsarət et!","İmmanuil Kant","Filosof","Aydınlanma nədir?, 1784"],["Biliyin özü qüdrətdir.","Frensis Bekon","Filosof, alim","Meditationes Sacrae, 1597"]];
const n=Q.length,day=Math.floor((Date.now()-d.getTimezoneOffset()*6e4)/864e5);
const pm=c=>{let s=(c*2654435761+12345)>>>0;const r=()=>(s=(s*1664525+1013904223)>>>0)/4294967296,p=[...Q.keys()];for(let i=n-1;i>0;i--){const j=Math.floor(r()*(i+1));[p[i],p[j]]=[p[j],p[i]]}return p};
const pr=pm(Math.floor(day/n));if(day>=n&&pm(Math.floor(day/n)-1)[n-1]===pr[0])[pr[0],pr[1]]=[pr[1],pr[0]];
const q=Q[pr[((day%n)+n)%n]];$('#dQt').textContent=q[0];$('#dAu').textContent=q[1];
}catch(e){console.error(e)}})();
// hero: animated neural network (canvas)
(function(){try{
const sec=$('#dh'),cv=$('#dCv'),cx=cv.getContext('2d'),Rm=matchMedia('(prefers-reduced-motion:reduce)').matches,sm=()=>innerWidth<700,rnd=(a,b)=>a+Math.random()*(b-a);
let W=0,H=0,D=150,N=[],S=[],P=[],ptr={x:0,y:0,on:0},raf=0,vis=true,last=0,spawn=0;
function init(){W=sec.clientWidth;H=sec.offsetHeight;const dpr=Math.min(devicePixelRatio||1,sm()?1.5:2);cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0);D=Math.max(110,Math.min(170,W/8));
 const c=Math.round(Math.min(sm()?46:96,Math.max(34,W*H/11000)));
 N=Array.from({length:c},()=>{const z=rnd(.35,1);return{x:rnd(0,W),y:rnd(0,H),z,vx:rnd(-.2,.2)*z,vy:rnd(-.15,.15)*z,r:1+z*1.9}});
 S=Array.from({length:sm()?30:70},()=>({x:rnd(0,W),y:rnd(0,H),v:rnd(.08,.3),r:rnd(.4,1.2),p:rnd(0,6.28)}));P=[];draw(0)}
function step(k){N.forEach(o=>{let px=0,py=0;if(ptr.on){const dx=ptr.x-o.x,dy=ptr.y-o.y,d=Math.hypot(dx,dy);if(d<220&&d>1){const f=(1-d/220)*.35*o.z;px=dx/d*f;py=dy/d*f}}
 o.x+=(o.vx+px)*k;o.y+=(o.vy+py)*k;if(o.x<-20)o.x=W+20;else if(o.x>W+20)o.x=-20;if(o.y<-20)o.y=H+20;else if(o.y>H+20)o.y=-20});
 S.forEach(o=>{o.y-=o.v*k;if(o.y<-5){o.y=H+5;o.x=rnd(0,W)}});
 spawn-=k;if(spawn<=0&&P.length<14){spawn=rnd(14,30);const i=Math.floor(Math.random()*N.length),nb=[];N.forEach((o,j)=>{if(j!==i&&Math.hypot(o.x-N[i].x,o.y-N[i].y)<D)nb.push(j)});if(nb.length)P.push({i,j:nb[Math.floor(Math.random()*nb.length)],t:0,sp:rnd(.008,.017)})}
 P.forEach(o=>o.t+=o.sp*k);P=P.filter(o=>o.t<1)}
function draw(t){cx.clearRect(0,0,W,H);
 cx.fillStyle='#bfe0ff';S.forEach(o=>{cx.globalAlpha=.2+.4*Math.pow(Math.sin(t/1300+o.p),2);cx.beginPath();cx.arc(o.x,o.y,o.r,0,6.28);cx.fill()});cx.globalAlpha=1;
 cx.lineWidth=1;const D2=D*D;
 for(let i=0;i<N.length;i++){const a=N[i];for(let j=i+1;j<N.length;j++){const b=N[j],dx=a.x-b.x,dy=a.y-b.y,d2=dx*dx+dy*dy;if(d2<D2){cx.strokeStyle=`rgba(90,160,255,${((1-Math.sqrt(d2)/D)*.4*Math.min(a.z,b.z)).toFixed(3)})`;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(b.x,b.y);cx.stroke()}}
  if(ptr.on){const d=Math.hypot(a.x-ptr.x,a.y-ptr.y);if(d<190){cx.strokeStyle=`rgba(150,225,255,${((1-d/190)*.6).toFixed(3)})`;cx.beginPath();cx.moveTo(a.x,a.y);cx.lineTo(ptr.x,ptr.y);cx.stroke()}}}
 P.forEach(o=>{const a=N[o.i],b=N[o.j],x=a.x+(b.x-a.x)*o.t,y=a.y+(b.y-a.y)*o.t,t0=Math.max(0,o.t-.12),x0=a.x+(b.x-a.x)*t0,y0=a.y+(b.y-a.y)*t0;
  cx.strokeStyle='rgba(150,225,255,.65)';cx.lineWidth=1.6;cx.beginPath();cx.moveTo(x0,y0);cx.lineTo(x,y);cx.stroke();cx.lineWidth=1;
  cx.fillStyle='rgba(111,210,255,.2)';cx.beginPath();cx.arc(x,y,7,0,6.28);cx.fill();cx.fillStyle='#d8f3ff';cx.beginPath();cx.arc(x,y,2,0,6.28);cx.fill()});
 N.forEach(o=>{cx.fillStyle=`rgba(120,190,255,${(.06+.08*o.z).toFixed(3)})`;cx.beginPath();cx.arc(o.x,o.y,o.r*3.2,0,6.28);cx.fill();cx.fillStyle=`rgba(180,220,255,${(.35+.55*o.z).toFixed(3)})`;cx.beginPath();cx.arc(o.x,o.y,o.r,0,6.28);cx.fill()})}
function loop(ts){raf=0;if(!vis||document.hidden)return;const dt=last?ts-last:16.7;last=ts;step(Math.min(dt,50)/16.7);draw(ts);raf=requestAnimationFrame(loop)}
function start(){if(Rm||raf||!vis)return;last=0;raf=requestAnimationFrame(loop)}
init();start();
if(window.ResizeObserver)new ResizeObserver(()=>init()).observe(sec);else addEventListener('resize',init);
new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis)start()}).observe(sec);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)start()});
sec.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();ptr.x=e.clientX-r.left;ptr.y=e.clientY-r.top;ptr.on=1});
sec.addEventListener('pointerleave',()=>{ptr.on=0});
}catch(e){console.error(e)}})();
