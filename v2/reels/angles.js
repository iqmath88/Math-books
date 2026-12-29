/* ريلز: الزاوية المنتسبة والزاوية السالبة — الخامس العلمي، الفصل الرابع [4−7] و [4−8] ص 71–77 — مسجّل في REELS.angles */
window.REELS.angles=function(){
const SOFT='#cfd8d2', CREAM='#f3e6c8', GREEN='#a8e6a1';
const SC=[[0,6],[6,21],[21,36],[36,50],[50,63],[63,74],[74,88]];
const D=SC[SC.length-1][1];
const IN=(t,i)=>t>=SC[i][0]-.5&&t<SC[i][1]+.5;
const deg=d=>d*PI/180;
function wrap(text,sz,max){ const font=`500 ${sz}px Body, ${LT}`, out=[]; let cur=''; for(const w of text.split(' ')){ const nx=cur?cur+' '+w:w; if(textW(nx,font)>max&&cur){ out.push(cur); cur=w; } else cur=nx; } if(cur) out.push(cur); return out; }
function para(t,lines,y0,gap,sz,t0,per,a,col){ lines.forEach((ln,i)=>{ const s=t0+i*per; write(ln,540,y0+i*gap,sz,{p:prog(t,s,s+per*1.05),a,col,f:'b',w:500}); }); }
function title(s,t,i,col=WHITE,sz=72){ const [a,b]=SC[i]; write(s,540,300,sz,{p:prog(t,a+.1,a+1.1),a:vis(t,a,b),col}); }
function frameBox(x0,y0,x1,y1,p,a,col=WHITE,w=4){ stroke([[x0+10,y0+3],[x1-6,y0],[x1+2,y1-10],[x0+5,y1+2],[x0-2,y0+12],[x0+10,y0+3]],p,col,w,{a}); }
function panel(x0,y0,x1,y1,a){ L.save(); L.globalAlpha=.9*a; L.fillStyle='#1d2827'; L.beginPath(); L.roundRect(x0,y0,x1-x0,y1-y0,24); L.fill(); L.restore(); frameBox(x0,y0,x1,y1,1,.75*a); }
function dot(x,y,r,col,a){ L.save(); L.globalAlpha=a; L.fillStyle=col; L.shadowColor=col; L.shadowBlur=16; L.beginPath(); L.arc(x,y,r,0,2*PI); L.fill(); L.restore(); }
function steps(t,list,y1,y2,sz,a=1){ let k=-1; list.forEach((st,i)=>{ if(t>=st.at) k=i; }); if(k<0) return {k};
  const pk=ease((t-list[k].at)/.45);
  for(let i=Math.max(0,k-2);i<=k;i++){ const age=k-i, st=list[i]; let y,al,p=1;
    if(age===0){ y=y2; al=1; p=prog(t,st.at+(k?.4:0),st.at+(k?.4:0)+(st.d||1)); }
    else if(age===1){ y=y2+(y1-y2)*pk; al=1-.45*pk; }
    else { y=y1-80*pk; al=.55*(1-pk); }
    if(al>0) math(st.e,540,y,sz*(age?.88:1),{p,a:a*al,col:st.col,glow:st.col?8:0}); }
  return {k}; }
function note(t,list,y,a=1){ for(const [a0,a1,txt] of list){ const lv=vis(t,a0,a1,.25,.3); if(lv>0) write(txt,540,y,48,{a:a*lv,col:SOFT,f:'b',w:500}); } }

/* ---------- the unit circle (book figures 4−13 … 4−16): centre, radius, points from the angle alone ---------- */
let C={x:540,y:800,R:270};
const at=a=>[C.x+C.R*Math.cos(deg(a)), C.y-C.R*Math.sin(deg(a))];
function circle(a,p=1){ stroke([[C.x-C.R-60,C.y],[C.x+C.R+60,C.y]],p,WHITE,4,{a:a*.9}); stroke([[C.x,C.y+C.R+60],[C.x,C.y-C.R-60]],p,WHITE,4,{a:a*.9});
  math('x',C.x+C.R+84,C.y+14,40,{a:a*p,col:DIM}); math('y',C.x,C.y-C.R-80,40,{a:a*p,col:DIM});
  stroke(ellipseP(C.x,C.y,C.R,C.R,0,2*PI,120),p,WHITE,4,{a:a*.8}); }
function radius(ang,col,a,o={}){ const [x,y]=at(ang); stroke([[C.x,C.y],[x,y]],1,col,6,{a,glow:o.glow||10}); dot(x,y,12,col,a); return [x,y]; }
/* an angle arc from a0 to a1 degrees, counter-clockwise if a1 > a0 */
function arc(a0,a1,r,col,a,lab){ const n=Math.max(6,Math.round(Math.abs(a1-a0)/4)), P=[];
  for(let i=0;i<=n;i++){ const d=a0+(a1-a0)*i/n; P.push([C.x+r*Math.cos(deg(d)), C.y-r*Math.sin(deg(d))]); }
  stroke(P,1,col,4,{a}); if(lab){ const m=(a0+a1)/2; math(lab,C.x+(r+52)*Math.cos(deg(m)), C.y-(r+52)*Math.sin(deg(m))+14,40,{a,col}); } }
const quad=a=>{ const d=((a%360)+360)%360; return d<90?'الأول':d<180?'الثاني':d<270?'الثالث':'الرابع'; };

/* the book's definition (p.71), word for word; the formula is drawn as mathematics on its own line so its order never flips */
const DEF1='اذا كان ⁦θ⁩ قياس لزاوية حادة فأي زاوية قياسها على الصورة', DEF2='، حيث ⁦n⁩ عدد صحيح (غير سالب) تسمى زاوية منتسبة للزاوية الحادة التي قياسها ⁦θ⁩';
let LD=null;

function frame(t){
  g.clearRect(0,0,W,H); g.drawImage(board,0,0); L.clearRect(0,0,W,H); TIPS=[];
  write('الأستاذ فائز الحمداني',540,128,48,{p:1,a:.95*vis(t,-1,D,.4,.6),col:CREAM});
  write('الخامس العلمي · الفصل الرابع · ص ⁦71–77⁩',540,190,38,{p:1,a:.8*vis(t,-1,D,.4,.6),col:DIM,w:400});

  /* ---- 1: the question (full from the first frame) — a radius sweeps; where is 120°? ---- */
  if(IN(t,0)){ const v=vis(t,-1,SC[0][1],.3,.5); C={x:540,y:900,R:280};
    math(['cos 120° = ?'],540,380,100,{a:v,col:ORANGE,glow:10+8*Math.sin(t*3)**2});
    write('بلا آلة حاسبة… كيف؟',540,500,64,{a:v,f:'b'});
    circle(v); const ang=60+60*ease(clamp((t-.6)/2.2))+8*Math.sin(t*2.2)*clamp((t-2.8)/1);
    radius(60,BLUE,v*.75,{glow:6}); radius(ang,ORANGE,v); arc(0,ang,70,ORANGE,v*.8);
    write('نردّها إلى زاوية حادة',540,1420,62,{p:prog(t,3,4.2),a:v,col:ORANGE,f:'b',glow:8}); }

  /* ---- 2: the definition, verbatim (p.71), with the book's first examples ---- */
  if(IN(t,1)){ const [s,e]=SC[1], v=vis(t,s,e);
    title('الزاوية المنتسبة',t,1,ORANGE,80);
    if(!LD) LD=[...wrap(DEF1,46,880),null,...wrap(DEF2,46,880)]; panel(60,400,1020,460+LD.length*74+50,v);
    write('تعريف · ص 71',540,470,40,{p:prog(t,s+.4,s+1.1),a:v,col:ORANGE,f:'b'});
    LD.forEach((ln,i)=>{ const a0=s+.8+i*.9, y=560+i*74; if(ln===null) math(['(n × 90° ± θ)'],540,y+6,56,{p:prog(t,a0,a0+.9),a:v,col:ORANGE}); else write(ln,540,y,46,{p:prog(t,a0,a0+.95),a:v,f:'b',w:500}); });
    const y0=520+LD.length*74+170;
    [[['150° = 2 × 90° − 30°'],'منتسبة لـ ⁦30°⁩'],[['240° = 2 × 90° + 60°'],'منتسبة لـ ⁦60°⁩'],[['−30° = 0 × 90° − 30°'],'منتسبة لـ ⁦30°⁩']].forEach(([e2,lab],i)=>{
      const a0=s+8+i*1.8, a=v*clamp((t-a0)/.4); math(e2,560,y0+i*130,64,{p:prog(t,a0,a0+1),a}); write(lab,540,y0+i*130+52,38,{p:prog(t,a0+.6,a0+1.3),a:a*.9,col:SOFT,f:'b',w:500}); }); }

  /* ---- 3: example 10 p.72 — 120° is the mirror image of 60° in the y-axis ---- */
  if(IN(t,2)){ const [s,e]=SC[2], v=vis(t,s,e+.45); C={x:540,y:760,R:260};   /* crossfades into the rule */
    title('مثال 10 · ص 72',t,2,WHITE,66);
    circle(v,prog(t,s+.3,s+1.2));
    const pB=v*clamp((t-(s+1.4))/.5); if(pB>0){ const [bx,by]=radius(60,BLUE,pB); arc(0,60,64,BLUE,pB,['60°']); math(['B′(x′ , y′)'],bx+60,by-30,38,{a:pB,col:BLUE}); }
    const m=ease((t-(s+3.4))/2); if(m>0){ const [bx,by]=at(60), mx=bx+(at(120)[0]-bx)*m;
      stroke([[bx,by],[mx,by]],1,ORANGE,3,{a:v*.7,dash:[10,10]}); dot(mx,by,12,ORANGE,v);
      if(m>=1){ radius(120,ORANGE,v); arc(0,120,104,ORANGE,v*.9); math(['120°'],C.x+40,C.y-150,40,{a:v,col:ORANGE}); math(['B(x , y)'],at(120)[0]-70,at(120)[1]-30,38,{a:v,col:ORANGE}); } }
    if(t>s+5.6){ const a=v*clamp((t-(s+5.6))/.5); const [bx,by]=at(60),[cx2]=at(120);
      stroke([[bx,by],[bx,C.y]],1,BLUE,3,{a:a*.8,dash:[8,8]}); stroke([[cx2,by],[cx2,C.y]],1,ORANGE,3,{a:a*.8,dash:[8,8]}); }
    note(t,[[s+3.4,s+7,'انعكاس في المحور ⁦y⁩: يتغير ⁦x⁩ إلى ⁦−x⁩ ويبقى ⁦y⁩']],1150,v);
    steps(t,[{e:['120° = 2 × 90° − 60°'],at:s+7},{e:['cos 120° = − cos 60° = −',{f:['1','2']}],at:s+9.2,col:ORANGE},{e:['sin 120° = sin 60° = ',{f:[{r:'3'},'2']}],at:s+11.6,col:GREEN}],1330,1500,64,v);
    note(t,[[s+7.2,s+9,'⁦120°⁩ منتسبة للزاوية ⁦60°⁩'],[s+9.4,s+11.4,'الربع الثاني: جيب التمام سالب'],[s+11.8,e,'والجيب موجب']],1640,v); }

  /* ---- 4: the rule (p.73–74): n odd → the function changes; n even → it stays; the sign from the quadrant ---- */
  if(IN(t,3)){ const [s,e]=SC[3], v=vis(t,s,e);
    title('القاعدة',t,3,ORANGE,80);
    math(['(n × 90° ± θ)'],540,450,80,{p:prog(t,s+.1,s+1.1),a:v,glow:6});
    const r1=v*clamp((t-(s+2))/.4); if(r1>0){ panel(90,520,990,760,r1); write('⁦n⁩ فردي ⇐ تتغير الدالة',540,600,54,{p:prog(t,s+2.2,s+3),a:r1,col:ORANGE});
      math(['sin ↔ cos ,  tan ↔ cot ,  sec ↔ csc'],540,700,52,{p:prog(t,s+3.2,s+4.4),a:r1}); }
    const r2=v*clamp((t-(s+5))/.4); if(r2>0){ panel(90,800,990,930,r2); write('⁦n⁩ زوجي ⇐ لا تتغير الدالة',540,885,54,{p:prog(t,s+5.2,s+6),a:r2,col:BLUE}); }
    const r3=v*clamp((t-(s+7))/.4);
    if(r3>0){ write('ودائماً: نراعي إشارة الدالة في ربع الزاوية',540,1020,50,{p:prog(t,s+7.2,s+8.4),a:r3,f:'b'});
      C={x:540,y:1360,R:220}; circle(r3*.9);
      [['الأول','الكل +',45,WHITE],['الثاني','sin +',135,GREEN],['الثالث','tan +',225,BLUE],['الرابع','cos +',315,ORANGE]].forEach(([q,lab,a0,col],i)=>{ const a=r3*clamp((t-(s+8.6+i*.8))/.4), x=C.x+150*Math.cos(deg(a0)), y=C.y-150*Math.sin(deg(a0));
        write(q,x,y-14,34,{a:a*.8,col:DIM,f:'b',w:500}); if(/[؀-ۿ]/.test(lab)) write(lab,x,y+34,38,{a,col,f:'b'}); else math(lab,x,y+40,40,{a,col}); }); } }

  /* ---- 5: example 11 p.74–76 — sin 150° two ways, then 210°, 330°, 420° ---- */
  if(IN(t,4)){ const [s,e]=SC[4], v=vis(t,s,e); C={x:540,y:740,R:240};
    title('مثال 11 · ص 74',t,4,WHITE,66);
    circle(v,prog(t,s+.2,s+.9));
    const tgt=t<s+6.8?150:t<s+8.8?210:t<s+10.8?330:420, prev=t<s+6.8?0:t<s+8.8?150:t<s+10.8?210:330, t0=t<s+6.8?s+.6:t<s+8.8?s+6.8:t<s+10.8?s+8.8:s+10.8;
    const ang=prev+(tgt-prev)*ease((t-t0)/1.1);
    radius(ang,ORANGE,v); arc(0,ang,60+(ang>360?18:0),ORANGE,v*.7);
    const ref={150:[150,180,'30°'],210:[180,210,'30°'],330:[330,360,'30°'],420:[360,420,'60°']}[tgt];
    if(t>t0+1.1){ const a=v*clamp((t-t0-1.1)/.4); arc(ref[0],ref[1],120,GREEN,a,[ref[2]]); }
    const bx=v*clamp((t-(s+2))/.4);
    if(t<s+6.8&&bx>0){ const a=bx*(1-ease((t-(s+6.4))/.4));
      panel(60,1080,525,1330,a); panel(555,1080,1020,1330,a);
      math(['sin(180° − 30°)'],292,1160,44,{p:prog(t,s+2.2,s+3),a}); math(['= sin 30° = ',{f:['1','2']}],292,1265,48,{p:prog(t,s+3,s+3.8),a,col:GREEN});
      math(['sin(90° + 60°)'],788,1160,44,{p:prog(t,s+3.8,s+4.6),a}); math(['= cos 60° = ',{f:['1','2']}],788,1265,48,{p:prog(t,s+4.6,s+5.4),a,col:ORANGE});
      write('⁦n = 2⁩ زوجي: لا تتغير',292,1400,38,{p:prog(t,s+3.2,s+4),a,col:GREEN,f:'b'}); write('⁦n = 1⁩ فردي: تتغير',788,1400,38,{p:prog(t,s+5,s+5.8),a,col:ORANGE,f:'b'});
      write('الطريقتان تعطيان ⁦sin 150° = ½⁩',540,1540,50,{p:prog(t,s+5.6,s+6.4),a,f:'b'}); }
    const L2=[[s+6.8,['sin 210° = sin(180° + 30°) = − sin 30° = −',{f:['1','2']}]],[s+8.8,['sin 330° = sin(360° − 30°) = − sin 30° = −',{f:['1','2']}]],[s+10.8,['sin 420° = sin(360° + 60°) = sin 60° = ',{f:[{r:'3'},'2']}]]];
    L2.forEach(([a0,e2],i)=>{ const a=v*clamp((t-a0)/.4); if(a<=0) return; math(e2,540,1150+i*150,48,{p:prog(t,a0+1,a0+2),a,col:i===2?GREEN:WHITE}); });
    if(t>s+6.8) write('الربع '+quad(ang),540,1610,46,{a:v,col:SOFT,f:'b',w:500}); }

  /* ---- 6: the negative angle (p.76) — −θ is the mirror image of θ in the x-axis ---- */
  if(IN(t,5)){ const [s,e]=SC[5], v=vis(t,s,e+.4); C={x:540,y:760,R:260};
    title('الزاوية السالبة · ص 76',t,5,ORANGE,70);
    circle(v,prog(t,s+.2,s+1));
    const th=40, pa=v*clamp((t-(s+1))/.5); if(pa>0){ const [x,y]=radius(th,BLUE,pa); arc(0,th,80,BLUE,pa,['θ']); math(['(cos θ , sin θ)'],x+40,y-40,36,{a:pa,col:BLUE}); }
    const m=ease((t-(s+2.6))/1.6); if(m>0){ const [x,y]=at(th), my=y+(at(-th)[1]-y)*m; stroke([[x,y],[x,my]],1,ORANGE,3,{a:v*.7,dash:[10,10]}); dot(x,my,12,ORANGE,v);
      if(m>=1){ radius(-th,ORANGE,v); arc(0,-th,80,ORANGE,v,['−θ']); math(['(cos(−θ) , sin(−θ))'],x+20,at(-th)[1]+64,36,{a:v,col:ORANGE}); } }
    note(t,[[s+2.6,s+5.2,'انعكاس في المحور ⁦x⁩: يبقى ⁦x⁩ ويتغير ⁦y⁩ إلى ⁦−y⁩']],1150,v);
    const r=v*clamp((t-(s+5))/.4); if(r>0){ panel(140,1210,940,1620,r);
      math(['cos(−θ) = cos θ'],540,1310,62,{p:prog(t,s+5.2,s+6.2),a:r,col:GREEN});
      math(['sin(−θ) = − sin θ'],540,1430,62,{p:prog(t,s+6.6,s+7.6),a:r,col:ORANGE});
      math(['tan(−θ) = − tan θ'],540,1550,62,{p:prog(t,s+8,s+9),a:r,col:ORANGE}); } }

  /* ---- 7: example 12 p.77 — cos(−240°), sin(−240°); then a try-it question ---- */
  if(IN(t,6)){ const [s,e]=SC[6], v=vis(t,s,e,.45,.01); C={x:540,y:700,R:220};
    title('مثال 12 · ص 77',t,6,WHITE,66);
    const fa=clamp((t-(s+10))/.5), ka=v*(1-fa);
    if(ka>0){ circle(ka,prog(t,s+.2,s+.9)); const ang=-240*ease((t-(s+.8))/2); radius(ang,ORANGE,ka); arc(0,ang,64,ORANGE,ka*.8,t>s+2.8?['−240°']:null);
      if(t>s+3) arc(120,180,110,GREEN,ka*clamp((t-s-3)/.4),['60°']); }
    if(ka>0){ const r=steps(t,[{e:['cos(−240°) = cos 240°'],at:s+3},{e:['= cos(180° + 60°) = − cos 60° = −',{f:['1','2']}],at:s+4.8,col:ORANGE},
      {e:['sin(−240°) = − sin 240° = − sin(180° + 60°)'],at:s+6.6},{e:['= −(− sin 60°) = sin 60° = ',{f:[{r:'3'},'2']}],at:s+8.2,col:GREEN}],1110,1280,50,ka);
      note(t,[[s+3,s+6.4,'⁦cos(−θ) = cos θ⁩ ، و ⁦240°⁩ في الربع الثالث'],[s+6.6,s+10,'⁦sin(−θ) = − sin θ⁩ ، والجيب سالب في الربع الثالث']],1440,ka); }
    if(fa>0){ const a=v*fa;
      write('الخلاصة',540,520,64,{p:prog(t,s+10.2,s+11),a,col:ORANGE});
      write('نردّ الزاوية إلى حادة: ⁦n⁩ فردي تتغير الدالة،',540,640,48,{p:prog(t,s+10.6,s+11.6),a,f:'b'}); write('⁦n⁩ زوجي لا تتغير، والإشارة من الربع',540,720,48,{p:prog(t,s+11,s+12),a,f:'b'});
      panel(90,860,990,1200,a); write('جرّب بنفسك',540,950,62,{p:prog(t,s+11.6,s+12.4),a,col:ORANGE,glow:10});
      math(['tan(−300°) = ?'],540,1070,76,{p:prog(t,s+12,s+12.8),a});
      write('مثال 13 ص 77 · اكتب جوابك في التعليقات',540,1160,40,{p:prog(t,s+12.4,s+13.2),a,col:DIM,f:'b',w:500}); } }

  write('NIBOR  /  MOTION',540,1760,40,{a:.85*vis(t,.8,D,.6,.01),col:'#9fd8e0'});
  const r=rng(Math.floor(t*30)+3);
  for(const [x,y,col] of TIPS){ L.save(); L.fillStyle=col; for(let i=0;i<9;i++){ L.globalAlpha=.25+r()*.5; L.beginPath(); L.arc(x+(r()-.5)*26,y+(r()-.5)*26,1+r()*2.6,0,2*PI); L.fill(); } L.globalAlpha=.9; L.shadowColor=col; L.shadowBlur=16; L.beginPath(); L.arc(x,y,4,0,2*PI); L.fill(); L.restore(); }
  L.save(); L.globalCompositeOperation='destination-in'; L.drawImage(grain,0,0); L.restore();
  g.save(); g.filter='blur(7px)'; g.globalAlpha=.35; g.drawImage(layer,0,0); g.restore();
  g.drawImage(layer,0,0);
  const fb=(t-(D-.5))/.5; if(fb>0){ g.fillStyle=`rgba(0,0,0,${clamp(fb)})`; g.fillRect(0,0,W,H); }
}
const NAMES=['السؤال','التعريف','مثال 10','القاعدة','مثال 11','الزاوية السالبة','مثال 12 والخلاصة'];
return {render:frame,D,cues:SC.map((s,i)=>({t:s[0],l:NAMES[i]}))};
};
