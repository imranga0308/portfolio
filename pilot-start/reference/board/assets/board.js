(()=>{
const C={ink:'#1E1E1C',pencil:'#5F5B54',career:'#1C5592',work:'#0E6B66',services:'#8A5A00',live:'#256B35',peach:'#FFD9B8',need:'#B3261E',paper:'#F5F2EA'};
const NS='http://www.w3.org/2000/svg';
const M=()=>innerWidth<768;const MODE=document.documentElement.dataset.mode||'staging';
function accentOf(el){return getComputedStyle(el).getPropertyValue('--accent').trim()||C.ink}
function hexA(h,a){h=h.replace('#','');if(h.length===3)h=h.split('').map(x=>x+x).join('');const n=parseInt(h,16);return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`}
let seed=7;
function o(x){return Object.assign({roughness:1.05,bowing:1,strokeWidth:2,stroke:C.ink,seed:seed++},x||{})}
function overlay(){
 const old=document.getElementById('rough');if(old)old.remove();
 const svg=document.createElementNS(NS,'svg');svg.id='rough';
 const H=document.documentElement.scrollHeight,W=document.documentElement.scrollWidth;
 svg.setAttribute('width',W);svg.setAttribute('height',H);svg.setAttribute('aria-hidden','true');
 document.body.prepend(svg);const rc=rough.svg(svg);seed=7;
 document.querySelectorAll('[data-r]').forEach(el=>{
  if(el.offsetParent===null&&getComputedStyle(el).position!=='fixed')return;
  if(getComputedStyle(el).position==='fixed')return; // fixed ones get own svg
  const b=el.getBoundingClientRect(),x=b.left+scrollX,y=b.top+scrollY,w=b.width,h=b.height;
  const t=el.dataset.r,col=el.dataset.c?C[el.dataset.c]||el.dataset.c:accentOf(el);
  const sw=+(el.dataset.w||2);let n;
  if(t==='box')n=rc.rectangle(x,y,w,h,o({stroke:col,strokeWidth:sw}));
  else if(t==='ink')n=rc.rectangle(x,y,w,h,o({stroke:C.ink,strokeWidth:sw}));
  else if(t==='hatch'){svg.appendChild(rc.rectangle(x,y,w,h,o({stroke:'none',fill:hexA(col,.26),fillStyle:'hachure',hachureGap:10,hachureAngle:-41})));n=rc.rectangle(x,y,w,h,o({stroke:col,strokeWidth:2.6}))}
  else if(t==='dash'){n=rc.rectangle(x,y,w,h,o({stroke:col,strokeWidth:1.6,strokeLineDash:[8,7],disableMultiStroke:true}))}
  else if(t==='sticky'){n=rc.rectangle(x,y,w,h,o({fill:C.peach,fillStyle:'solid',stroke:C.ink,strokeWidth:1.6,roughness:.8}))}
  else if(t==='btn'){n=rc.rectangle(x,y,w,h,o({stroke:col,strokeWidth:2,roughness:.9}))}
  else if(t==='btnfill'){svg.appendChild(rc.rectangle(x,y,w,h,o({stroke:'none',fill:hexA(col,.18),fillStyle:'solid'})));n=rc.rectangle(x,y,w,h,o({stroke:col,strokeWidth:2.2}))}
  else if(t==='ell')n=rc.ellipse(x+w/2,y+h/2,w+24,h+18,o({stroke:col,strokeWidth:2.6}));
  else if(t==='ul')n=rc.line(x,y+h+2,x+w,y+h+4,o({stroke:col,strokeWidth:3,roughness:1.4}));
  else if(t==='zig'){const g=document.createElementNS(NS,'g');let p=[];for(let i=0;i<=w;i+=10)p.push([x+i,y+h+(i/10%2?6:1)]);n=rc.linearPath(p,o({stroke:C.need,strokeWidth:1.8,roughness:.4}))}
  else if(t==='heavy')n=rc.rectangle(x,y,w,h,o({stroke:col,strokeWidth:3,roughness:1.15}));
  else if(t==='note'){n=document.createElementNS(NS,'g');n.appendChild(rc.rectangle(x,y,w,h,o({stroke:'none',fill:'#FBF9F3',fillStyle:'solid',roughness:.5})));n.appendChild(rc.rectangle(x,y,w,h,o({stroke:C.pencil,strokeWidth:1.4,roughness:.9})));n.appendChild(rc.circle(x+w/2,y+3,13,o({stroke:C.ink,strokeWidth:1.2,fill:C.ink,fillStyle:'solid',roughness:.4})))}
  if(n){if(el.dataset.rot){n.setAttribute('transform',`rotate(${el.dataset.rot} ${x+w/2} ${y+h/2})`)}svg.appendChild(n)}
 });
 document.querySelectorAll('.mapbtn').forEach(el=>{let s=el.querySelector('svg.fx');if(s)s.remove();s=document.createElementNS(NS,'svg');s.classList.add('fx');const b=el.getBoundingClientRect();s.setAttribute('width',b.width+8);s.setAttribute('height',b.height+8);s.style.cssText='position:absolute;left:-4px;top:-4px;pointer-events:none';const r=rough.svg(s);seed=901;s.appendChild(M()?r.ellipse(b.width/2+4,b.height/2+4,b.width,b.height,o({strokeWidth:2})):r.rectangle(4,4,b.width,b.height,o({strokeWidth:1.8})));el.appendChild(s)});
 // ghosts for I1
 document.querySelectorAll('.card[data-i1]').forEach(el=>{let g=el.querySelector(':scope>.ghost');if(g)g.remove();g=document.createElement('div');g.className='ghost';g.setAttribute('aria-hidden','true');const b=el.getBoundingClientRect();const s=document.createElementNS(NS,'svg');s.setAttribute('width',b.width+12);s.setAttribute('height',b.height+12);const r=rough.svg(s);seed=500;s.appendChild(r.rectangle(10,10,b.width-6,b.height-6,o({stroke:C.pencil,strokeWidth:1.3,roughness:1.6})));g.appendChild(s);el.appendChild(g)});
}
// ---------- figures ----------
function svgEl(w,h){const s=document.createElementNS(NS,'svg');s.setAttribute('viewBox',`0 0 ${w} ${h}`);s.setAttribute('aria-hidden','true');s.setAttribute('role','presentation');return s}
function T(s,x,y,txt,{size=20,fill=C.ink,w=700,anchor='start',font='Kalam',deco=''}={}){const t=document.createElementNS(NS,'text');t.setAttribute('x',x);t.setAttribute('y',y);t.setAttribute('font-family',font==='Kalam'?'Kalam, Familjen Grotesk':'Familjen Grotesk');t.setAttribute('font-weight',w);t.setAttribute('font-size',size);t.setAttribute('fill',fill);t.setAttribute('text-anchor',anchor);if(deco)t.setAttribute('text-decoration',deco);t.textContent=txt;s.appendChild(t);return t}
function arrow(r,s,pts,col=C.ink,w=2){s.appendChild(r.curve(pts,o({stroke:col,strokeWidth:w,roughness:.8})));const [x1,y1]=pts[pts.length-2],[x2,y2]=pts[pts.length-1];const a=Math.atan2(y2-y1,x2-x1);for(const d of [.45,-.45])s.appendChild(r.line(x2,y2,x2-14*Math.cos(a+d),y2-14*Math.sin(a+d),o({stroke:col,strokeWidth:w,roughness:.5})))}
function wrapT(s,x,y,txt,maxCh,opt,lh){const words=txt.split(' ');let line='',yy=y;for(const wd of words){if((line+' '+wd).trim().length>maxCh){T(s,x,yy,line.trim(),opt);yy+=lh;line=wd}else line+=' '+wd}if(line.trim())T(s,x,yy,line.trim(),opt);return yy}
const FIG={
 bringtable(el){seed=820;const m=M();const words=(el.dataset.words||'').split('|').flatMap(w=>w.split(', ')).filter(Boolean);
  const fs=m?17:21,cw=m?8.6:10.6,bh=m?36:42,gap=m?8:12,W=m?360:1160;
  const bw=w=>Math.round(w.length*cw+(m?22:30));
  const rows=[];let row=[],rw=0;const maxW=m?W-40:W-260;
  if(!m){const cut=[5,4,words.length-9];let k=0;cut.forEach(c=>{if(c>0)rows.push(words.slice(k,k+=c))})}
  else{for(const w of words){const b=bw(w);if(row.length&&rw+b+gap>maxW){rows.push(row);row=[];rw=0}row.push(w);rw+=b+gap}if(row.length)rows.push(row);rows.sort((a,b)=>b.length-a.length)}
  const top=20+rows.length*(bh+6),H=top+(m?70:86),s=svgEl(W,H),r=rough.svg(s);
  rows.forEach((rw2,ri)=>{const tot=rw2.reduce((t,w)=>t+bw(w)+gap,-gap);let x=(W-tot)/2+(ri%2?14:-10);const y=top-(ri+1)*(bh+6)+4;
   rw2.forEach((w,wi)=>{const b=bw(w);s.appendChild(r.rectangle(x,y,b,bh,o({stroke:C.career,strokeWidth:1.8,roughness:1.1})));T(s,x+b/2,y+bh/2+fs*.36,w,{size:fs,anchor:'middle'});x+=b+gap})});
  const tl=m?16:110,tr=W-(m?16:110);
  s.appendChild(r.rectangle(tl,top+4,tr-tl,m?10:13,o({strokeWidth:2.4,roughness:1})));
  [[tl+(m?22:60),tl+(m?14:44)],[tr-(m?22:60),tr-(m?14:44)]].forEach(([a,b])=>{s.appendChild(r.line(a,top+16,b,H-8,o({strokeWidth:2.4})))});
  el.appendChild(s)},
 swimlane(el){const m=M();seed=300;
  const stages=['Requirements','Impact + plan','Build','Data migration','Go-live','Support'];
  const lanes=[['My part (backend)',C.work],['Backend developers (team)',C.pencil],['Stakeholders',C.pencil],['Product',C.pencil],['QA',C.pencil],['Data engineering',C.pencil],['Customer Success',C.pencil]];
  if(!m){const W=1160,H=720,s=svgEl(W,H),r=rough.svg(s),x0=230,cw=(W-x0-10)/6,y0=110,lh=82;
   [['analyse',0,2],['build',2,4],['take it live',4,6]].forEach(([v,a,b])=>{const xa=x0+a*cw+10,xb=x0+b*cw-10;s.appendChild(r.line(xa,34,xb,34,o({stroke:C.pencil,strokeWidth:1.3})));s.appendChild(r.line(xa,28,xa,40,o({stroke:C.pencil,strokeWidth:1.3})));s.appendChild(r.line(xb,28,xb,40,o({stroke:C.pencil,strokeWidth:1.3})));T(s,(xa+xb)/2,24,v,{size:24,fill:C.pencil,w:400,anchor:'middle'})});
   arrow(r,s,[[x0,72],[x0+3*cw,74],[W-14,72]],C.ink,2.2);
   stages.forEach((st,i)=>{const cx=x0+i*cw+cw/2;s.appendChild(r.circle(cx,72,12,o({fill:C.paper,fillStyle:'solid',strokeWidth:1.8})));T(s,cx,104,st,{size:18,anchor:'middle',font:'r',w:600})});
   s.appendChild(r.ellipse(x0+4*cw+cw/2,72,cw-10,44,o({stroke:C.live,strokeWidth:2.6})));
   lanes.forEach(([n,c],j)=>{const y=y0+30+j*lh;s.appendChild(r.line(16,y+lh-6,W-10,y+lh-4,o({stroke:'#CFC8B8',strokeWidth:1.2,roughness:.6})));T(s,16,y+lh/2+6,n,{size:19,fill:j?C.ink:C.work})});
   const card=(lane,a,b,txt,kind,note)=>{const x=x0+a*cw+8,w=(b-a)*cw-16,y=y0+30+lane*lh+10,h=lh-26;if(kind==='mine'){s.appendChild(r.rectangle(x,y,w,h,o({stroke:'none',fill:'rgba(14,107,102,.40)',fillStyle:'hachure',hachureGap:8,hachureAngle:-41})));s.appendChild(r.rectangle(x,y,w,h,o({stroke:C.work,strokeWidth:2.6})))}else if(kind==='span'){s.appendChild(r.rectangle(x,y,w,h,o({stroke:C.pencil,strokeWidth:1.5,strokeLineDash:[8,7],disableMultiStroke:true})))}else s.appendChild(r.rectangle(x,y,w,h,o({stroke:C.pencil,strokeWidth:1.6})));T(s,x+w/2,y+h/2+7,txt,{size:18,anchor:'middle',fill:C.ink,font:'r',w:kind==='mine'?700:500});if(note)T(s,x+w/2,y+h+18,note,{size:16,anchor:'middle',fill:C.need,font:'r',w:700})};
   card(0,2,3,'Workflow base','mine');card(0,3,4,'Data migration plan','mine');if(MODE!=='ships')card(1,2,3,'Other backend workflows','',MODE==='staging'?'CONFIRM':'');card(2,0,6,'Questions all the way through','span');card(3,4,5,'Take it live');card(4,4,5,'Take it live');card(5,3,4,'Data migration');card(6,4,5,'Take it live');
   el.prepend(s)}
  else{const W=360,s=svgEl(W,100),r=rough.svg(s);let y=40;const FS=18,LH=22,CH=28;
   const items={0:[['Stakeholders: questions all the way through','span']],1:[],2:[['Workflow base (my part)','mine']].concat(MODE==='ships'?[]:[['Other backend workflows (team)','',MODE==='staging'?'CONFIRM':'']]),3:[['Data migration plan (my part)','mine'],['Data engineering: data migration','']],4:[['Product: take it live',''],['QA: take it live',''],['Customer Success: take it live','']],5:[]};
   const verbs={0:'analyse',2:'build',4:'take it live'};const g=document.createElementNS(NS,'g');s.appendChild(g);const cs=[];
   stages.forEach((st,i)=>{cs.push(y);if(verbs[i]!==undefined)T(s,W-8,y-12,verbs[i],{size:18,fill:C.pencil,w:400,anchor:'end'});T(s,56,y+7,st,{size:22});let yy=y+28;(items[i]||[]).forEach(([t,k,note])=>{const words=t.split(' ');const lines=[];let ln='';for(const wd of words){if((ln+' '+wd).trim().length>CH){lines.push(ln.trim());ln=wd}else ln+=' '+wd}if(ln.trim())lines.push(ln.trim());const h=lines.length*LH+18+(note?20:0);
    if(k==='mine'){s.appendChild(r.rectangle(56,yy,W-62,h,o({stroke:'none',fill:'rgba(14,107,102,.40)',fillStyle:'hachure',hachureGap:8,hachureAngle:-41})));s.appendChild(r.rectangle(56,yy,W-62,h,o({stroke:C.work,strokeWidth:2.4})))}else s.appendChild(r.rectangle(56,yy,W-62,h,o({stroke:C.pencil,strokeWidth:1.5,strokeLineDash:k==='span'?[7,6]:undefined,disableMultiStroke:k==='span'})));
    lines.forEach((l2,q)=>{const tt=T(s,66,yy+26+q*LH,l2,{size:FS,font:'r',w:k==='mine'?700:500});if(k==='mine'){tt.setAttribute('paint-order','stroke');tt.setAttribute('stroke',C.paper);tt.setAttribute('stroke-width','4')}});if(note)T(s,66,yy+26+lines.length*LH,note,{size:18,font:'r',fill:C.need,w:700});yy+=h+10});y=Math.max(yy+30,y+80)});
   const H=y-10;s.setAttribute('viewBox',`0 0 ${W} ${H}`);g.appendChild(r.line(30,30,31,H-10,o({strokeWidth:2.2})));cs.forEach((cy,i)=>s.appendChild(r.circle(30,cy,16,o({fill:i===4?'rgba(37,107,53,.15)':C.paper,fillStyle:'solid',stroke:i===4?C.live:C.ink,strokeWidth:2}))));
   el.prepend(s)}},
 road(el){const m=M();seed=200;const stops=[['Research Intern','Feb to May 2020'],['Engineer, Safe Power','Dec 2020 to Mar 2022'],['entomo','Apr 2022 to May 2025'],['Accutive FinTech','Jun 2025 to now']];
  if(!m){const W=1160,H=330,s=svgEl(W,H),r=rough.svg(s),y=210;s.appendChild(r.curve([[20,y+10],[300,y-8],[600,y+12],[900,y-6],[1060,y+4]],o({strokeWidth:2.6,stroke:C.career,strokeLineDash:[14,12],disableMultiStroke:true,roughness:.7})));
   stops.forEach(([a,b],i)=>{const x=110+i*296;s.appendChild(r.circle(x,y+2,22,o({fill:i>=2?'rgba(28,85,146,.25)':C.paper,fillStyle:i>=2?'hachure':'solid',hachureGap:5,stroke:C.career,strokeWidth:2.2})));T(s,x,y+52,a,{size:21,anchor:'middle'});T(s,x,y+78,b,{size:17,anchor:'middle',font:'r',fill:b.startsWith('[')?C.need:C.pencil,w:b.startsWith('[')?700:500})});
   s.appendChild(r.circle(1120,y+2,22,o({stroke:C.pencil,strokeWidth:1.6,strokeLineDash:[5,5],disableMultiStroke:true})));T(s,1120,y+52,'next',{size:21,anchor:'middle',fill:C.pencil,w:400});
   s.appendChild(r.curve([[998,y-14],[1015,120],[1040,86]],o({stroke:C.career,strokeWidth:1.8})));s.appendChild(r.rectangle(900,22,250,62,o({stroke:C.career,strokeWidth:1.6})));T(s,1025,50,'Founder, Java Talent Network',{size:17,anchor:'middle'});T(s,1025,74,'Dec 2025 to now',{size:16,anchor:'middle',font:'r',fill:C.pencil});T(s,960,150,'side branch',{size:17,fill:C.pencil,w:400});
   el.prepend(s)}
  else{const W=360,H=640,s=svgEl(W,H),r=rough.svg(s);s.appendChild(r.line(40,20,42,H-30,o({strokeWidth:2,stroke:C.career,strokeLineDash:[12,10],disableMultiStroke:true})));stops.forEach(([a,b],i)=>{const y=40+i*110;s.appendChild(r.circle(41,y,22,o({fill:i>=2?'rgba(28,85,146,.25)':C.paper,fillStyle:i>=2?'hachure':'solid',hachureGap:5,stroke:C.career,strokeWidth:2})));T(s,72,y+2,a,{size:21});T(s,72,y+27,b,{size:18,font:'r',fill:b.startsWith('[')?C.need:C.pencil,w:b.startsWith('[')?700:500})});
   s.appendChild(r.line(42,470,130,500,o({stroke:C.career,strokeWidth:1.6})));s.appendChild(r.rectangle(130,478,224,82,o({stroke:C.career,strokeWidth:1.5})));T(s,140,502,'Founder, Java Talent',{size:18});T(s,140,524,'Network',{size:18});T(s,140,548,'Dec 2025 to now',{size:18,font:'r',fill:C.pencil});T(s,60,456,'side branch',{size:18,fill:C.pencil,w:400});
   s.appendChild(r.circle(41,600,22,o({stroke:C.pencil,strokeWidth:1.5,strokeLineDash:[5,5],disableMultiStroke:true})));T(s,72,607,'next',{size:20,fill:C.pencil,w:400});el.prepend(s)}},
roadmini(el){const m=M();seed=210;const L=[['Safe Power Consultants','Engineer · 2020 to 2022'],['entomo','Product Engineer to Senior Software Engineer · 2022 to 2025'],['Accutive FinTech','Software Engineer · 2025 to now']];const W=m?360:1000,H=m?400:190,s=svgEl(W,H),r=rough.svg(s);
  if(!m){L.forEach(([t,d],i)=>{const x=150+i*350;s.appendChild(r.circle(x,50,18,o({fill:i>=1?'rgba(28,85,146,.25)':C.paper,fillStyle:i>=1?'hachure':'solid',hachureGap:5,stroke:C.career,strokeWidth:2})));T(s,x,96,t,{size:20,anchor:'middle'});if(d){const out=[];d.split(' · ').forEach(seg=>{let ln='';for(const wd of seg.split(' ')){if((ln+' '+wd).trim().length>24){out.push(ln.trim());ln=wd}else ln+=' '+wd}out.push(ln.trim())});out.forEach((q,k)=>T(s,x,122+k*21,q,{size:16,anchor:'middle',font:'r',fill:C.pencil,w:500}))}if(i<L.length-1)arrow(r,s,[[x+30,50],[x+318,52]],C.career,1.4)})}
  else{let y=26;L.forEach(([t,d],i)=>{s.appendChild(r.circle(30,y,16,o({fill:i>=1?'rgba(28,85,146,.25)':C.paper,fillStyle:i>=1?'hachure':'solid',hachureGap:5,stroke:C.career,strokeWidth:2})));T(s,58,y+7,t,{size:21});let yy=y+7;if(d){const words=d.split(' ');let ln='';const out=[];for(const wd of words){if((ln+' '+wd).trim().length>30){out.push(ln.trim());ln=wd}else ln+=' '+wd}out.push(ln.trim());out.forEach(q=>{yy+=22;T(s,58,yy,q,{size:18,font:'r',fill:C.pencil,w:500})})}const ny=yy+44;if(i<L.length-1)arrow(r,s,[[30,y+20],[31,ny-20]],C.career,1.4);y=ny});s.setAttribute('viewBox',`0 0 ${W} ${y-10}`)}
  el.prepend(s)},
 poc(el){const m=M();seed=400;const N=['Risk + impact assessment','Compatibility fixes','Input to architecture','Go-live'];
  if(!m){const W=1160,H=220,s=svgEl(W,H),r=rough.svg(s);N.forEach((t,i)=>{const x=20+i*290,w=240,y=50,h=80;const last=i===3;s.appendChild(r.rectangle(x,y,w,h,o({stroke:last?C.pencil:C.work,strokeWidth:last?1.6:2.4,strokeLineDash:last?[8,7]:undefined,disableMultiStroke:last})));if(!last){s.appendChild(r.rectangle(x,y,w,h,o({stroke:'none',fill:'rgba(14,107,102,.30)',fillStyle:'hachure',hachureGap:9,hachureAngle:-41})))}T(s,x+w/2,y+h/2+7,t,{size:20,anchor:'middle',fill:last?C.pencil:C.ink});if(last){s.appendChild(r.line(x+30,y+h/2,x+w-30,y+h/2+2,o({stroke:C.ink,strokeWidth:3})));T(s,x+w/2,y+h+36,'proof of concept, so no go-live',{size:19,anchor:'middle',fill:C.pencil,w:400})}if(i<3)arrow(r,s,[[x+w+6,y+h/2],[x+w+44,y+h/2+2]],C.ink,2)});el.prepend(s)}
  else{const W=360,H=470,s=svgEl(W,H),r=rough.svg(s);N.forEach((t,i)=>{const x=20,w=320,y=10+i*110,h=70,last=i===3;s.appendChild(r.rectangle(x,y,w,h,o({stroke:last?C.pencil:C.work,strokeWidth:last?1.6:2.4,strokeLineDash:last?[8,7]:undefined,disableMultiStroke:last})));if(!last)s.appendChild(r.rectangle(x,y,w,h,o({stroke:'none',fill:'rgba(14,107,102,.30)',fillStyle:'hachure',hachureGap:9,hachureAngle:-41})));T(s,x+w/2,y+h/2+7,t,{size:20,anchor:'middle',fill:last?C.pencil:C.ink});if(last){s.appendChild(r.line(x+90,y+h/2,x+w-90,y+h/2+2,o({stroke:C.ink,strokeWidth:3})));T(s,W/2,y+h+30,'proof of concept, so no go-live',{size:18,anchor:'middle',fill:C.pencil,w:400})}if(i<3)arrow(r,s,[[W/2,y+h+4],[W/2+1,y+h+36]],C.ink,2)});el.prepend(s)}},
 map(el){const m=M();seed=600;const here=el.dataset.here||'Start';const visited=(el.dataset.visited||'').split(',');
  const R=[['Start',0,0,C.ink,'/'],['Career',0,1,C.career,'/career'],['Case studies',1,0,C.work,'/work'],['Beyond the day job',2,1,C.work,'/beyond'],['Services',2,2,C.services,'/services'],['Contact',0,2,C.ink,'/contact']];
  if(!m){const W=1100,H=560,s=svgEl(W,H),r=rough.svg(s),cw=360,rh=180,pos=(c,rw)=>[30+c*cw,30+rw*rh];
   const ctr=n=>{const q=R.find(z=>z[0]===n);const [x,y]=pos(q[1],q[2]);return [x+150,y+60]};
   const sp=['Start','Career','Case studies','Beyond the day job','Services','Contact'];for(let i=0;i<sp.length-1;i++){const [a,b]=ctr(sp[i]),[c,d]=ctr(sp[i+1]);arrow(r,s,[[a+(c>a?150:c<a?-150:0),b+(d>b?60:d<b?-60:0)],[(a+c)/2+8,(b+d)/2-8],[c+(c>a?-150:c<a?150:0),d+(d>b?-60:d<b?60:0)]],C.pencil,1.5)}
   R.forEach(([n,c,rw,col0])=>{const col=n===here?col0:C.ink;const [x,y]=pos(c,rw),w=n==='Beyond the day job'?260:300,h=n==='Beyond the day job'?100:120,xx=n==='Beyond the day job'?x+20:x,yy=n==='Beyond the day job'?y+10:y;s.appendChild(r.rectangle(xx,yy,w,h,o({stroke:col,strokeWidth:n==='Beyond the day job'?1.6:2.4})));T(s,xx+w/2,yy+h/2+8,n,{size:n==='Beyond the day job'?22:26,anchor:'middle'});if(visited.includes(n)){T(s,xx+w-22,yy+30,'✓',{size:24,fill:C.pencil,font:'r'})}if(n===here){s.appendChild(r.ellipse(xx+w-10,yy-8,140,40,o({stroke:C.ink,strokeWidth:1.8})));T(s,xx+w-10,yy-1,'You are here',{size:18,anchor:'middle',fill:C.ink})}});
   const [cx,cy]=pos(1,1);s.appendChild(r.rectangle(cx+20,cy+10,120,90,o({stroke:C.ink,strokeWidth:1.5})));s.appendChild(r.rectangle(cx+160,cy+10,120,90,o({stroke:C.ink,strokeWidth:1.5})));T(s,cx+80,cy+62,'People 2.0',{size:16,anchor:'middle'});T(s,cx+220,cy+55,'Spring Boot',{size:16,anchor:'middle'});T(s,cx+220,cy+75,'2.x to 3.x',{size:16,anchor:'middle'});
   el.prepend(s)}
  else{const W=360,H=520,s=svgEl(W,H),r=rough.svg(s);R.slice().sort((a,b)=>['Start','Career','Case studies','Beyond the day job','Services','Contact'].indexOf(a[0])-['Start','Career','Case studies','Beyond the day job','Services','Contact'].indexOf(b[0])).forEach(([n,c,rw,col0],i)=>{const col=n===here?col0:C.ink;const y=14+i*84;s.appendChild(r.rectangle(14,y,300,62,o({stroke:col,strokeWidth:2.2})));T(s,30,y+40,(i+1)+'. '+n,{size:22});if(visited.includes(n))T(s,290,y+40,'✓',{size:22,fill:C.pencil,font:'r'});if(n===here)T(s,300,y+10,'You are here',{size:18,anchor:'end',fill:C.ink});if(i<5)arrow(r,s,[[164,y+64],[165,y+82]],C.pencil,1.3)});el.prepend(s)}},
 snapped(el){seed=700;const W=520,H=150,s=svgEl(W,H),r=rough.svg(s);s.appendChild(r.curve([[20,90],[140,60],[250,82]],o({strokeWidth:2.6})));s.appendChild(r.curve([[285,70],[360,58],[420,74]],o({strokeWidth:2.6})));s.appendChild(r.line(420,74,402,60,o({strokeWidth:2.6})));s.appendChild(r.line(420,74,404,90,o({strokeWidth:2.6})));s.appendChild(r.line(255,62,248,100,o({stroke:C.pencil,strokeWidth:1.3})));s.appendChild(r.line(282,56,276,96,o({stroke:C.pencil,strokeWidth:1.3})));el.prepend(s)},
 heroarrows(el){if(M())return;seed=800;const W=1160,H=90,s=svgEl(W,H),r=rough.svg(s);arrow(r,s,[[330,4],[300,46],[250,84]],C.career,2.2);arrow(r,s,[[830,4],[870,46],[920,84]],C.ink,2.2);el.prepend(s)},
};
function figs(){document.querySelectorAll('[data-fig]').forEach(el=>{el.querySelectorAll(':scope>svg').forEach(s=>s.remove());FIG[el.dataset.fig]&&FIG[el.dataset.fig](el)})}
function I1(){const R=matchMedia('(prefers-reduced-motion: reduce)'),F=matchMedia('(pointer: fine)');const c=[...document.querySelectorAll('.card[data-i1]')];let x=-1e4,y=-1e4,q=0,r=[],a=null;function m(){r=c.map(e=>{const b=e.getBoundingClientRect();return[b.left,b.top,b.right,b.bottom]})}function f(){q=0;let bi=-1,bd=150;r.forEach(([l,t,R2,B],i)=>{const d=Math.hypot(Math.max(l-x,0,x-R2),Math.max(t-y,0,y-B));if(d<bd){bd=d;bi=i}});const e=c[bi];if(a&&a!==e)a.style.setProperty('--near',0);a=e||null;if(!e)return;const[l,t,R2,B]=r[bi],dx=x-(l+R2)/2,dy=y-(t+B)/2,h=Math.hypot(dx,dy)||1,n=(1-bd/150)*.6;e.style.setProperty('--near',n.toFixed(3));e.style.setProperty('--dx',(dx/h*n/.6*6).toFixed(2)+'px');e.style.setProperty('--dy',(dy/h*n/.6*6).toFixed(2)+'px')}m();addEventListener('resize',m,{passive:true});addEventListener('scroll',()=>{m();q||(q=requestAnimationFrame(f))},{passive:true});addEventListener('pointermove',e=>{if(R.matches||!F.matches)return;x=e.clientX;y=e.clientY;q||(q=requestAnimationFrame(f))},{passive:true})}
function copyBtn(){document.querySelectorAll('[data-copy]').forEach(b=>{b.hidden=false;b.addEventListener('click',()=>{navigator.clipboard&&navigator.clipboard.writeText(b.dataset.copy);b.textContent='Copied';setTimeout(()=>b.textContent='Copy email',2000)})})}
function all(){figs();overlay()}
document.fonts.ready.then(()=>{all();I1();copyBtn();document.documentElement.dataset.ready='1'});
let t;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(all,150)});
})();
