/* الرابع العلمي · الفصل الأول · الدوال الحقيقية والمتباينات — مشاهد الرسم */
const sq=Math.sqrt, abs=Math.abs, INF=Infinity;
const fr=(v,d=2)=>{ if(!isFinite(v)) return v>0?'∞':'−∞'; let r=Math.round(v*10**d)/10**d; if(Math.abs(r)<1e-9) r=0; return (r<0?'−':'')+String(Math.abs(r)); };
const T=(A,x,y,s,col='ink2',o={})=>A.lab(x,y,s,{fill:A.col[col]||col,w:o.w??700,size:o.size||13,anchor:o.anchor,halo:1});
const S={};
const L=s=>'\u2066'+s+'\u2069'; /* LTR isolate for math inside Arabic HTML (titles, buttons, hints) */

/* ---------- helpers: number line (no axes) ---------- */
/* interval [a,b,ia,ib] (ia/ib: endpoint included); text form */
const ivTxt=([a,b,ia,ib])=>(isFinite(a)&&ia?'[':'(')+fr(a)+' , '+fr(b)+(isFinite(b)&&ib?']':')');
const inIv=(x,[a,b,ia,ib])=>(x>a||(ia&&x===a))&&(x<b||(ib&&x===b));
const setTxt=I=>I.length?I.map(ivTxt).join(' ∪ '):'∅';
/* rows: [{I:[[a,b,ia,ib]],col,lab}] ; returns X and row y's */
function NL(A,w,rows,o={}){ const c=A.col, W=A.W, H=A.H, [x0,x1]=w, X=v=>32+(Math.max(x0-.6,Math.min(x1+.6,v))-x0)/(x1-x0)*(W-64);
  const st=o.step||Math.max(1,Math.round((x1-x0)/Math.max(4,Math.floor(W/46))));
  const ys=rows.map((R,i)=>H*(rows.length===1?(o.y??.5):(o.top??.2)+((o.bot??.8)-(o.top??.2))*i/(rows.length-1)));
  rows.forEach((R,i)=>{ const y=ys[i], col=c[R.col]||R.col||c.f;
    A.el('path',{d:`M14 ${y}H${W-14}M${W-14} ${y}l-9 -5M${W-14} ${y}l-9 5M14 ${y}l9 -5M14 ${y}l9 5`,stroke:c.axis,'stroke-width':1.6,fill:'none'});
    for(let t=Math.ceil(x0/st)*st;t<=x1+1e-9;t+=st){ A.el('path',{d:`M${X(t)} ${y-5}V${y+5}`,stroke:c.axis,'stroke-width':1.2}); A.lab(X(t),y+19,fr(t),{fill:c.muted,size:11}); }
    (o.marks||[]).forEach(m=>{ A.el('path',{d:`M${X(m)} ${y-6}V${y+6}`,stroke:c.ink2,'stroke-width':1.6}); A.lab(X(m),y+19,fr(m),{fill:c.ink2,size:11.5,w:700}); });
    R.I.forEach(([a,b,ia,ib])=>{ const xa=isFinite(a)?X(a):12, xb=isFinite(b)?X(b):W-12;
      A.el('path',{d:`M${xa} ${y}H${xb}`,stroke:col,'stroke-width':6,'stroke-linecap':'round',opacity:.85});
      if(!isFinite(a)) A.el('path',{d:`M${xa+9} ${y-8}L${xa-1} ${y}L${xa+9} ${y+8}`,stroke:col,'stroke-width':2.6,fill:'none'}); else A.el('circle',{cx:xa,cy:y,r:6.5,fill:ia?col:c.surf,stroke:col,'stroke-width':2.6});
      if(!isFinite(b)) A.el('path',{d:`M${xb-9} ${y-8}L${xb+1} ${y}L${xb-9} ${y+8}`,stroke:col,'stroke-width':2.6,fill:'none'}); else A.el('circle',{cx:xb,cy:y,r:6.5,fill:ib?col:c.surf,stroke:col,'stroke-width':2.6}); });
    if(R.lab) T(A,W-18,y-18,R.lab,R.col||'f',{anchor:'end',size:13}); });
  return {X,ys}; }
/* a movable x marker above a row */
function marker(A,X,y,x,ok,lab){ const c=A.col, col=ok?c.ok:c.bad;
  A.el('path',{d:`M${X(x)} ${y-30}V${y-9}`,stroke:col,'stroke-width':2.2});
  A.el('path',{d:`M${X(x)-6} ${y-15}L${X(x)} ${y-7}L${X(x)+6} ${y-15}Z`,fill:col});
  T(A,X(x),y-38,(lab||'x = '+fr(x,1))+(ok?'  ✓':'  ✗'),col,{size:12.5}); }

/* ---------- helpers: graphs (axes scenes) ---------- */
const dot=(A,x,y,col='c',r=6,hollow)=>A.el('circle',{cx:A.X(x),cy:A.Y(y),r,fill:hollow?A.col.surf:(A.col[col]||col),stroke:hollow?(A.col[col]||col):A.col.surf,'stroke-width':hollow?2.4:2},A.G);
const seg=(A,x0,y0,x1,y1,col='muted',w=2,dash)=>A.el('path',{d:`M${A.X(x0)} ${A.Y(y0)}L${A.X(x1)} ${A.Y(y1)}`,stroke:A.col[col]||col,'stroke-width':w,'stroke-dasharray':dash,fill:'none'},A.G);
const crv=(A,fn,x0,x1,col='f',w=3,dash,n)=>A.el('path',{d:A.path(fn,Math.max(A.V.x0,x0),Math.min(A.V.x1,x1),n||420),stroke:A.col[col]||col,'stroke-width':w,'stroke-dasharray':dash,fill:'none','stroke-linejoin':'round'},A.G);
const vl=(A,x,col='muted',lab)=>{ seg(A,x,A.V.y0,x,A.V.y1,col,1.6,'7 6'); if(lab) T(A,A.X(x)+5,A.Y(A.V.y1)+14,lab,col,{anchor:'start',size:11.5}); };
const hl=(A,y,col='muted',lab)=>{ seg(A,A.V.x0,y,A.V.x1,y,col,1.6,'7 6'); if(lab) T(A,A.X(A.V.x1)-5,A.Y(y)-8,lab,col,{anchor:'end',size:11.5}); };
const ptl=(A,x,y,lab,col='c',dx=8,dy=-10,anchor='start')=>{ dot(A,x,y,col,5.5); T(A,A.X(x)+dx,A.Y(y)+dy,lab,col,{anchor,size:12.5}); };
const P2=(x,y)=>`(${fr(x)} , ${fr(y)})`;

/* =============== 1−1 الفترات =============== */
const IVT=[['(−2 , 3)','مفتوحة',[-2,3,0,0],'{x ∈ R : −2 < x < 3}'],['[−2 , 3]','مغلقة',[-2,3,1,1],'{x ∈ R : −2 ≤ x ≤ 3}'],
 ['[−2 , 3)','نصف مغلقة',[-2,3,1,0],'{x ∈ R : −2 ≤ x < 3}'],['(−2 , 3]','نصف مغلقة',[-2,3,0,1],'{x ∈ R : −2 < x ≤ 3}'],
 ['(−2 , ∞)','غير محددة',[-2,INF,0,0],'{x ∈ R : x > −2}'],['[−2 , ∞)','غير محددة',[-2,INF,1,0],'{x ∈ R : x ≥ −2}'],
 ['(−∞ , 3)','غير محددة',[-INF,3,0,0],'{x ∈ R : x < 3}'],['(−∞ , 3]','غير محددة',[-INF,3,0,1],'{x ∈ R : x ≤ 3}']];
S.ivl={title:'الفترة على مستقيم الأعداد',hint:'النقطة المظللة: الطرف ينتمي ، والمفرغة: لا ينتمي',
 modes:{lab:'الفترة',opts:IVT.map(t=>L(t[0])),v:2},
 sl:{min:-6,max:6,v:-2,step:.5,play:1,speed:.35,lab:'العدد x',fmt:v=>fr(v,1)},
 draw(A){ const t=IVT[A.m], I=t[2], x=A.p, {X,ys}=NL(A,[-6,6],[{I:[I],col:'f',lab:t[0]}],{y:.6});
  const ok=inIv(x,I); marker(A,X,ys[0],x,ok,'x = '+fr(x,1)+(ok?' ∈ ':' ∉ ')+t[0]);
  if((x===I[0]||x===I[1])) A.hint=ok?'الطرف منتمٍ: القوس مربع والنقطة مظللة':'الطرف غير منتمٍ: القوس مدوّر والنقطة مفرغة';
  A.chips.push(['f','النوع',t[1]],['ink2','الصفة المميزة',t[3]]); }};
/* operations: (−1,4) and [−4,1] (example 4, p.8) */
S.ivops={title:'التقاطع والاتحاد: '+L('(−1 , 4)')+' و '+L('[−4 , 1]'),hint:'التقاطع: المشترك فقط ، الاتحاد: كل ما في الفترتين',
 modes:{lab:'العملية',opts:['تقاطع','اتحاد'],v:0},
 draw(A){ const P=[-1,4,0,0], Q=[-4,1,1,1], R=A.m?[[-4,4,1,0]]:[[-1,1,0,1]];
  NL(A,[-6,6],[{I:[P],col:'c',lab:'(−1 , 4)'},{I:[Q],col:'tan',lab:'[−4 , 1]'},{I:R,col:'f',lab:A.m?'الاتحاد':'التقاطع'}],{top:.2,bot:.78});
  A.chips.push(['f',A.m?'(−1,4) ∪ [−4,1]':'(−1,4) ∩ [−4,1]',setTxt(R)],['ink2','مجموعة',A.m?'{x ∈ R : −4 ≤ x < 4}':'{x ∈ R : −1 < x ≤ 1}']); }};
/* difference and complement: A=[0,5], B=[−3,2] (example 5, p.9) */
S.ivdiff={title:'الفرق والمتممة: '+L('A = [0 , 5]')+' ، '+L('B = [−3 , 2]'),hint:'A − B : ما في A وليس في B',
 modes:{lab:'العملية',opts:['A − B','Aᶜ','B − A'].map(L),v:0},
 draw(A){ const R=[[[2,5,0,1]],[[-INF,0,0,0],[5,INF,0,0]],[[-3,0,1,0]]][A.m], L=['A − B','Aᶜ = R − A','B − A'][A.m];
  NL(A,[-6,7],[{I:[[0,5,1,1]],col:'c',lab:'A'},{I:[[-3,2,1,1]],col:'tan',lab:'B'},{I:R,col:'f',lab:L}],{top:.2,bot:.78});
  A.chips.push(['f',L,setTxt(R)]); if(A.m===1) A.hint='0 و 5 ينتميان إلى A فلا ينتميان إلى متممتها'; }};

/* =============== 1−2 المتباينات =============== */
S.lin={title:'x + 85 ≥ 120',hint:'حرّك عدد اللفافات x',
 sl:{min:20,max:50,v:28,step:1,play:1,speed:.4,lab:'لفافات الأسبوع الأخير x',fmt:v=>fr(v,0)},
 draw(A){ const x=A.p, ok=x+85>=120, {X,ys}=NL(A,[20,50],[{I:[[35,INF,1,0]],col:'f',lab:'S = [35 , ∞)'}],{y:.62,step:5});
  marker(A,X,ys[0],x,ok,'x = '+x); T(A,A.W/2,A.H*.2,`${x} + 85 = ${x+85} ${ok?'≥':'<'} 120`,ok?'ok':'bad',{size:17});
  A.chips.push(['f','المجموع',String(x+85)],['ink2','الحل','x ≥ 35']); }};
S.iv2={title:'بدلالة الفترات',hint:L('≤')+' نقطة مظللة ، '+L('<')+' نقطة مفرغة',
 modes:{lab:'الحالة',opts:['x ≤ 1','−2 ≤ x ≤ 3','6 < x < 9'].map(L),v:0},
 draw(A){ const I=[[-INF,1,0,1],[-2,3,1,1],[6,9,0,0]][A.m]; NL(A,[-4,10],[{I:[I],col:'f',lab:ivTxt(I)}],{y:.55});
  A.chips.push(['f','x ∈',ivTxt(I)]); }};
S.lin3={title:'x − 8 < −2',hint:'حرّك x : متى يكون '+L('x − 8')+' أصغر من '+L('−2')+' ؟',
 sl:{min:0,max:10,v:3,step:.5,play:1,speed:.35,lab:'العدد x',fmt:v=>fr(v,1)},
 draw(A){ const x=A.p, ok=x-8<-2, {X,ys}=NL(A,[0,10],[{I:[[-INF,6,0,0]],col:'f',lab:'(−∞ , 6)'}],{y:.62});
  marker(A,X,ys[0],x,ok); T(A,A.W/2,A.H*.2,`${fr(x,1)} − 8 = ${fr(x-8,1)} ${ok?'<':'≥'} −2`,ok?'ok':'bad',{size:17});
  A.chips.push(['f','الحل','x ∈ (−∞ , 6)']); }};
/* quadratic inequality: graph + sign line; relation chosen by mode */
const REL=['< 0','≤ 0','> 0','≥ 0'];
function quadScene(o){ return {v:o.v,title:o.t,hint:'الجزء الأخضر من المنحني يحقق المتباينة',
 modes:{lab:'العلاقة',opts:REL.map(L),v:o.m},
 sign:{z:o.z,s:'+−+'.replace('−','-'),lab:o.lab,zl:o.zl},
 draw(A){ const f=o.f, [r1,r2]=o.z, m=A.m, neg=m<2, inc=m%2===1, c=A.col;
  crv(A,f,A.V.x0,A.V.x1,'muted',2.2);
  const runs=neg?[[r1,r2]]:[[A.V.x0,r1],[r2,A.V.x1]];
  runs.forEach(([a,b])=>{ crv(A,f,a,b,'ok',3.6); seg(A,a,0,b,0,'f',6); });
  [r1,r2].forEach(r=>dot(A,r,0,'f',6.5,!inc));
  const S1=neg?`(${o.zl[0]} , ${o.zl[1]})`:`(−∞ , ${o.zl[0]}) ∪ (${o.zl[1]} , ∞)`;
  const S2=neg?`[${o.zl[0]} , ${o.zl[1]}]`:`(−∞ , ${o.zl[0]}] ∪ [${o.zl[1]} , ∞)`;
  A.chips.push(['f',o.e+' '+REL[m],'s = '+(inc?S2:S1)],['ink2','الجذران',o.zl.join(' ، ')]); }}; }
S.quad=quadScene({t:'x² − x − 6 = (x − 3)(x + 2)',v:[-4.5,5.5,-8,8],f:x=>x*x-x-6,z:[-2,3],zl:['−2','3'],lab:'(x−3)(x+2)',e:'x² − x − 6',m:0});
S.quad6=quadScene({t:'3x² − 2x − 8 = 3(x − 2)(x + 4/3)',v:[-3.5,4,-10,12],f:x=>3*x*x-2*x-8,z:[-4/3,2],zl:['−4/3','2'],lab:'3(x−2)(x+4/3)',e:'3x² − 2x − 8',m:3});
/* |x − c| compared with r */
S.absq={title:L('|x − c|')+' مع '+L('r = 3'),hint:'المركز c في منتصف الطرفين ، ونصف القطر r نصف طول الفترة',
 modes:{lab:'العلاقة',opts:['< r','≤ r','> r','≥ r'].map(L),v:0},
 sl:{min:-4,max:4,v:0,step:.5,play:0,lab:'المركز c',fmt:v=>fr(v,1)},
 draw(A){ const c0=A.p, r=3, a=c0-r, b=c0+r, m=A.m, inc=m%2===1, I=m<2?[[a,b,inc,inc]]:[[-INF,a,0,inc],[b,INF,inc,0]];
  const {X,ys}=NL(A,[-8,8],[{I,col:'f'}],{y:.62}), y=ys[0], cc=A.col;
  A.el('circle',{cx:X(c0),cy:y,r:4.5,fill:cc.int});
  A.el('path',{d:`M${X(c0)} ${y-30}H${X(b)}`,stroke:cc.int,'stroke-width':1.6,'stroke-dasharray':'5 4'}); T(A,(X(c0)+X(b))/2,y-40,'r = 3','int',{size:12});
  T(A,X(c0),y-58,'c = '+fr(c0,1),'int',{size:12});
  const cs=c0===0?'|x|':c0>0?`|x − ${fr(c0,1)}|`:`|x + ${fr(-c0,1)}|`;
  A.chips.push(['f',cs+' '+['<','≤','>','≥'][m]+' 3','s = '+setTxt(I)],['int','a ، b',fr(a,1)+' ، '+fr(b,1)]); }};

/* =============== 1−3 الدوال الأم =============== */
const PAR=[
 {n:'ثابتة',e:'f(x) = 3',f:x=>3,dom:'R',ran:'{3}'},
 {n:'محايدة',e:'f(x) = x',f:x=>x,dom:'R',ran:'R'},
 {n:'خطية',e:'f(x) = 2x',f:x=>2*x,dom:'R',ran:'R'},
 {n:'جذر',e:'f(x) = √x',f:x=>x<0?NaN:sq(x),d:[0,99],dom:'x ≥ 0',ran:'y ≥ 0'},
 {n:'مقلوب',e:'f(x) = 1/x',f:x=>abs(x)<1e-9?NaN:1/x,brk:0,dom:'R − {0}',ran:'R − {0}'},
 {n:'تربيعية',e:'f(x) = x²',f:x=>x*x,dom:'R',ran:'[0 , ∞)'},
 {n:'تكعيبية',e:'f(x) = x³',f:x=>x*x*x,dom:'R',ran:'R'},
 {n:'مطلق',e:'f(x) = |x|',f:x=>abs(x),dom:'R',ran:'[0 , ∞)'}];
S.par={v:[-5,5,-5,5],eq:1,title:'الدوال الرئيسة (الأم)',hint:'حرّك x على المنحني',
 modes:{lab:'الدالة',opts:PAR.map(p=>p.n),v:3},
 sl:{min:-4.5,max:4.5,v:2,step:.1,play:1,speed:.3,lab:'x',fmt:v=>fr(v,1)},
 draw(A){ const p=PAR[A.m], x=A.p, y=p.f(x);
  if(p.brk!==undefined){ crv(A,p.f,A.V.x0,-.02,'f',3); crv(A,p.f,.02,A.V.x1,'f',3); vl(A,0,'muted'); }
  else crv(A,p.f,p.d?p.d[0]:A.V.x0,p.d?p.d[1]:A.V.x1,'f',3);
  if(p.d) dot(A,0,0,'f',5);
  if(isFinite(y)&&abs(y)<5){ seg(A,x,0,x,y,'c',1.4,'4 4'); ptl(A,x,y,P2(x,y),'c'); } else A.hint='x = '+fr(x,1)+' خارج المجال أو خارج الرسم';
  A.chips.push(['f','الدالة',p.e],['ink2','المجال',p.dom],['int','المدى',p.ran]); }};
/* arrow diagrams of example 1 (p.15) */
const RELS=[{e:[[0,0],[1,1]],ok:0,w:'العنصر 3 لم يرتبط بأي عنصر من B'},{e:[[0,0],[1,0],[2,1],[2,2]],ok:0,w:'العنصر 3 مرتبط بعنصرين 5 ، 6'},{e:[[0,0],[1,1],[2,2]],ok:1,w:'كل عنصر من A مرتبط بعنصر واحد من B'}];
S.rel={title:'هل العلاقة دالة؟ f : A → B',hint:'الدالة: سهم واحد بالضبط من كل عنصر في A',
 modes:{lab:'المخطط',opts:['الأول','الثاني','الثالث'],v:0},
 draw(A){ const c=A.col, W=A.W, H=A.H, R=RELS[A.m], gx=W*.3, gy=W*.7, yy=i=>H*(.28+.22*i), bw=Math.min(70,W*.14);
  [[gx,'A',['1','2','3']],[gy,'B',['4','5','6']]].forEach(([x,n,L])=>{ A.el('rect',{x:x-bw/2,y:H*.16,width:bw,height:H*.68,rx:14,fill:'none',stroke:c.bad,'stroke-width':2.4});
    T(A,x,H*.1,n,'ink',{size:16}); L.forEach((t,i)=>T(A,x,yy(i)+5,t,'ink',{size:17})); });
  const deg=[0,0,0]; R.e.forEach(([i])=>deg[i]++);
  R.e.forEach(([i,j])=>{ const x0=gx+bw/2-6, y0=yy(i), x1=gy-bw/2+6, y1=yy(j), col=deg[i]===1?c.f:c.bad, L=Math.hypot(x1-x0,y1-y0), ux=(x1-x0)/L, uy=(y1-y0)/L;
    A.el('path',{d:`M${x0} ${y0}L${x1-ux*8} ${y1-uy*8}`,stroke:col,'stroke-width':2.4});
    A.el('path',{d:`M${x1} ${y1}L${x1-ux*12-uy*6} ${y1-uy*12+ux*6}L${x1-ux*12+uy*6} ${y1-uy*12-ux*6}Z`,fill:col}); });
  deg.forEach((d,i)=>{ if(d!==1) A.el('circle',{cx:gx,cy:yy(i),r:16,fill:'none',stroke:c.bad,'stroke-width':2.2,'stroke-dasharray':'4 3'}); });
  A.chips.push([R.ok?'ok':'bad',R.ok?'تمثل دالة':'لا تمثل دالة',R.w]); }};
/* k√x (example 4, p.17) */
S.sqr={v:[-1,10,-1,10],eq:1,title:'f(x) = k√x',hint:L('k = 3')+' : مثال 4 ، والمتقطع الدالة الأم '+L('√x'),
 sl:{min:.5,max:3,v:3,step:.5,play:0,lab:'المعامل k',fmt:v=>fr(v,1)},
 draw(A){ const k=A.p; crv(A,x=>sq(x),0,10,'muted',2,'6 5'); crv(A,x=>k*sq(x),0,10,'f',3);
  [0,1,4,9].forEach(x=>{ const y=k*sq(x); if(y<=10) ptl(A,x,y,P2(x,y),'c',6,-9); });
  A.chips.push(['f','f(x)',fr(k,1)+'√x'],['ink2','المجال','{x ∈ R : x ≥ 0}']); }};
/* rational functions: undefined where the denominator is zero */
const RAT=[{n:'1/x',f:x=>1/x,z:[0],dom:'R − {0}'},{n:'2/(3x+7)',f:x=>2/(3*x+7),z:[-7/3],dom:'R − {−7/3}'},
 {n:'(x−3)/(x²−9)',f:x=>abs(x-3)<1e-9?NaN:(x-3)/(x*x-9),z:[-3],hole:3,dom:'R − {3 , −3}'},{n:'1/(x+2)',f:x=>1/(x+2),z:[-2],dom:'R − {−2}'}];
S.recip={v:[-6,6,-5,5],eq:1,title:'الدالة النسبية: المقام لا يساوي صفراً',hint:'الخط المتقطع: قيمة x التي تجعل المقام صفراً',
 modes:{lab:'الدالة',opts:RAT.map(r=>L(r.n)),v:0},
 draw(A){ const r=RAT[A.m], z=r.z[0];
  crv(A,r.f,A.V.x0,z-.01,'f',3); crv(A,r.f,z+.01,A.V.x1,'f',3);
  r.z.forEach(x=>vl(A,x,'bad','x = '+fr(x,2)));
  if(r.hole!==undefined){ dot(A,3,1/6,'f',5.5,true); T(A,A.X(3)+8,A.Y(1/6)-12,'x = 3 غير معرّفة (0/0)','bad',{anchor:'start',size:11.5}); }
  A.chips.push(['f','f(x)',r.n],['ink2','المجال',r.dom]); }};
/* step function [[x]] (examples 7, 8 p.19) */
S.step={v:[-3.5,4.5,-3.5,4],eq:1,title:'الدالة الدرجية '+L('f(x) = [[x]]'),hint:'أكبر عدد صحيح أصغر من أو يساوي x',
 sl:{min:-3,max:3.9,v:-2.1,step:.1,play:1,speed:.25,lab:'x',fmt:v=>fr(v,2)},
 draw(A){ const x=Math.round(A.p*100)/100, n=Math.floor(x+1e-9);
  for(let k=-4;k<=4;k++){ seg(A,k,k,k+1,k,k===n?'c':'f',k===n?4.5:3); dot(A,k,k,k===n?'c':'f',5.5); dot(A,k+1,k,k===n?'c':'f',5.5,true); }
  seg(A,x,0,x,n,'c',1.4,'4 4'); dot(A,x,n,'bad',6);
  A.chips.push(['c','[['+fr(x,2)+']]',String(n).replace('-','−')],['ink2','الفترة',`${fr(n)} ≤ x < ${fr(n+1)}`]); }};

/* =============== 1−4 التربيعية والتكعيبية =============== */
const sgn=v=>v<0?' − ':' + ';
const inner=(h,p)=>h===0?'x'+p:'(x'+sgn(-h)+fr(abs(h))+')'+p;
function eqTxt(base,neg,h,k){ const core=base==='|x|'?(h===0?'|x|':'|x'+sgn(-h)+fr(abs(h))+'|'):inner(h,base==='x²'?'²':'³');
  return 'y = '+(neg?'−':'')+core+(k===0?'':sgn(k)+fr(abs(k))); }
function transScene(o){ return {v:[-7,7,-7,7],eq:1,title:o.t,hint:'اسحب '+o.pt+' بإصبعك',
 modes:{lab:'الدالة',opts:o.opts.map(L),v:0},
 drag2:{x:0,y:0,snap:1,box:[-5,5,-5,5]},
 draw(A){ const h=A.q.x, k=A.q.y, m=A.m, base=o.base[m], neg=o.neg[m], s=neg?-1:1, g=o.g[m];
  crv(A,g,A.V.x0,A.V.x1,'muted',2,'6 5');
  crv(A,x=>s*g(x-h)+k,A.V.x0,A.V.x1,'f',3.2);
  if(h||k){ seg(A,0,0,h,0,'chord',1.6,'4 4'); seg(A,h,0,h,k,'chord',1.6,'4 4'); }
  A.el('circle',{cx:A.X(h),cy:A.Y(k),r:16,fill:A.col.f,opacity:.15},A.G); dot(A,h,k,'f',7.5);
  T(A,A.X(h)+10,A.Y(k)+(neg?20:-12),P2(h,k),'f',{anchor:'start',size:12.5});
  const moves=[]; if(neg) moves.push('انعكاس على محور X'); if(h) moves.push((h>0?'يمين ':'يسار ')+fr(abs(h))); if(k) moves.push((k>0?'أعلى ':'أسفل ')+fr(abs(k)));
  A.chips.push(['f','المعادلة',eqTxt(base,neg,h,k)],['ink2',o.pt,P2(h,k)],['int','التحويل',moves.join(' ، ')||'الدالة الأم']);
  if(o.range){ const r=base==='x³'?'R':(neg?'y ≤ ':'y ≥ ')+fr(k); A.chips.push(['c','المدى',r]); } }}; }
S.qtr=transScene({t:'التحويلات الهندسية: انسحاب وانعكاس',pt:'الرأس / نقطة الانعطاف',opts:['x²','−x²','x³','−x³'],base:['x²','x²','x³','x³'],neg:[0,1,0,1],g:[x=>x*x,x=>x*x,x=>x*x*x,x=>x*x*x],range:1});
function fixed(o){ return {v:o.v,eq:o.eq,title:o.t,hint:o.hint||'المتقطع: الدالة الأم',
 draw(A){ (o.parent||[]).forEach(g=>crv(A,g,A.V.x0,A.V.x1,'muted',2,'6 5'));
  o.fs.forEach(([g,col,lab])=>{ crv(A,g,A.V.x0,A.V.x1,col,3.2); });
  (o.pts||[]).forEach(([x,y,l,col])=>ptl(A,x,y,l,col||'c'));
  (o.chips||[]).forEach(c=>A.chips.push(c)); }}; }
S.qex1=fixed({v:[-6,6,-2,12],t:'f(x) = x² + 5',parent:[x=>x*x],fs:[[x=>x*x+5,'f']],pts:[[0,5,'(0 , 5)']],chips:[['f','المدى','{y ∈ R : y ≥ 5}'],['int','التحويل','انسحاب للأعلى 5']]});
S.qex2=fixed({v:[-6,6,-7,7],t:'f(x) = x² − 5',parent:[x=>x*x],fs:[[x=>x*x-5,'f']],pts:[[0,-5,'(0 , −5)']],chips:[['f','المدى','{y ∈ R : y ≥ −5}'],['int','التحويل','انسحاب للأسفل 5']]});
S.qex3=fixed({v:[-2,9,-6,6],t:'y = (x − 5)³',parent:[x=>x*x*x],fs:[[x=>(x-5)**3,'f']],pts:[[5,0,'(5 , 0)']],chips:[['f','المدى','R'],['int','التحويل','انسحاب لليمين 5']]});
S.qex4=fixed({v:[-9,2,-6,6],t:'y = (x + 5)³',parent:[x=>x*x*x],fs:[[x=>(x+5)**3,'f']],pts:[[-5,0,'(−5 , 0)']],chips:[['f','المدى','R'],['int','التحويل','انسحاب لليسار 5']]});

/* =============== 1−5 القيمة المطلقة =============== */
S.abt={v:[35,39,-.4,2.2],title:'y = |x − 37.0|',hint:'الحرارة طبيعية عندما '+L('y ≤ 0.5'),
 sl:{min:35.5,max:38.5,v:36.6,step:.1,play:1,speed:.3,lab:'درجة الحرارة x',fmt:v=>fr(v,1)+'°'},
 draw(A){ const x=Math.round(A.p*10)/10, y=abs(x-37), ok=y<=.5+1e-9;
  A.el('rect',{x:A.X(36.5),y:A.Y(.5),width:A.X(37.5)-A.X(36.5),height:A.Y(0)-A.Y(.5),fill:A.col.ok,opacity:.12},A.G);
  hl(A,.5,'ok','y = 0.5'); crv(A,x=>abs(x-37),35,39,'f',3); seg(A,x,0,x,y,ok?'ok':'bad',1.6,'4 4'); dot(A,x,y,ok?'ok':'bad',6.5);
  A.chips.push([ok?'ok':'bad','|'+fr(x,1)+' − 37|',fr(y,1)+(ok?' طبيعية':' غير طبيعية')],['ink2','الطبيعي','36.5 ≤ x ≤ 37.5']); }};
S.abp={title:L('|x|')+' المسافة بين x والصفر',hint:'المسافة لا تكون سالبة: '+L('|x| = |−x|'),
 sl:{min:-6,max:6,v:-4,step:.5,play:1,speed:.3,lab:'x',fmt:v=>fr(v,1)},
 draw(A){ const x=A.p, {X,ys}=NL(A,[-7,7],[{I:[]}],{y:.62}), y=ys[0], c=A.col;
  A.el('path',{d:`M${X(0)} ${y-24}H${X(x)}`,stroke:c.f,'stroke-width':4,'stroke-linecap':'round'});
  A.el('path',{d:`M${X(0)} ${y+34}H${X(-x)}`,stroke:c.tan,'stroke-width':3,'stroke-dasharray':'5 4'});
  A.el('circle',{cx:X(x),cy:y,r:7,fill:c.f}); A.el('circle',{cx:X(-x),cy:y,r:6,fill:c.surf,stroke:c.tan,'stroke-width':2.4});
  T(A,(X(0)+X(x))/2,y-36,'|x| = '+fr(abs(x),1),'f',{size:14}); T(A,(X(0)+X(-x))/2,y+52,'|−x| = '+fr(abs(x),1),'tan',{size:13});
  A.chips.push(['f','x',fr(x,1)],['ink2','x² = |x|²',fr(x*x,2)],['int','−|x| ≤ x ≤ |x|',`${fr(-abs(x),1)} ≤ ${fr(x,1)} ≤ ${fr(abs(x),1)}`]); }};
S.abs0={v:[-6,6,-2,6.5],eq:1,title:'f(x) = |x|',hint:'يمين الصفر '+L('|x| = x')+' ، ويساره '+L('|x| = −x'),
 sl:{min:-5,max:5,v:-2,step:.5,play:1,speed:.3,lab:'x',fmt:v=>fr(v,1)},
 draw(A){ const x=A.p; crv(A,x=>-x,A.V.x0,0,'tan',3.4); crv(A,x=>x,0,A.V.x1,'f',3.4);
  T(A,A.X(-4),A.Y(4)-14,'y = −x','tan',{size:12.5}); T(A,A.X(4),A.Y(4)-14,'y = x','f',{size:12.5});
  seg(A,x,0,x,abs(x),'c',1.4,'4 4'); ptl(A,x,abs(x),P2(x,abs(x)),'c'); dot(A,0,0,'ink2',5);
  A.chips.push(['ink2','المجال','R'],['int','المدى','[0 , ∞)'],['c','الرأس','(0 , 0)']); }};
S.abtr=transScene({t:'تحويلات دالة المطلق',pt:'الرأس',opts:['|x|','−|x|'],base:['|x|','|x|'],neg:[0,1],g:[x=>abs(x),x=>abs(x)],range:1});
S.tri={title:L('|x + y| ≤ |x| + |y|')+' ، '+L('x = 2'),hint:'المساواة عندما يكون للعددين الإشارة نفسها',
 sl:{min:-8,max:8,v:-6,step:1,play:0,lab:'y',fmt:v=>fr(v,0)},
 draw(A){ const x=2, y=A.p, s=x+y, {X,ys}=NL(A,[-8,10],[{I:[]}],{y:.66}), Y0=ys[0], c=A.col;
  const arr=(a,b,yy,col,l)=>{ if(a===b) return; const dir=b>a?1:-1; A.el('path',{d:`M${X(a)} ${yy}H${X(b)-dir*6}`,stroke:col,'stroke-width':3.4}); A.el('path',{d:`M${X(b)} ${yy}l${-dir*10} -6v12Z`,fill:col}); T(A,(X(a)+X(b))/2,yy-10,l,col===c.f?'f':col===c.tan?'tan':'c',{size:12.5}); };
  arr(0,x,Y0-118,c.f,'x = 2'); A.el('path',{d:`M${X(x)} ${Y0-118}V${Y0-76}`,stroke:c.muted,'stroke-width':1.2,'stroke-dasharray':'3 4'}); arr(x,s,Y0-76,c.tan,'y = '+fr(y,0)); arr(0,s,Y0-34,c.c,'x + y = '+fr(s,0));
  const L=abs(s), R=abs(x)+abs(y);
  A.chips.push(['c','|x + y|',fr(L,0)],['ink2','|x| + |y|',fr(R,0)],[L<R?'int':'ok','العلاقة',L<R?'|x+y| < |x|+|y|':'|x+y| = |x|+|y|']); }};
S.abex2=fixed({v:[-6,6,-2,9],eq:1,t:'g(x) = |x| + 3',parent:[x=>abs(x)],fs:[[x=>abs(x)+3,'f']],pts:[[0,3,'(0 , 3)'],[2,5,'(2 , 5)'],[-2,5,'(−2 , 5)']],chips:[['ink2','المجال','R'],['f','المدى','{y : y ≥ 3}'],['int','التحويل','انسحاب للأعلى 3']]});
S.abex3=fixed({v:[-7,5,-4,6],eq:1,t:'g(x) = |x + 2| − 3',parent:[x=>abs(x)],fs:[[x=>abs(x+2)-3,'f']],pts:[[-2,-3,'(−2 , −3)']],chips:[['ink2','المجال','R'],['f','المدى','{y : y ≥ −3}'],['int','التحويل','يسار 2 ، أسفل 3']]});
S.abex4=fixed({v:[-7,7,-3,8],eq:1,t:L('f₁ = |x| + 2')+' ، '+L('f₂ = |x| − 2'),hint:'الأخضر f₁ والأحمر f₂ والمتقطع '+L('|x|'),parent:[x=>abs(x)],fs:[[x=>abs(x)+2,'ok'],[x=>abs(x)-2,'c']],pts:[[0,2,'(0 , 2)','ok'],[0,-2,'(0 , −2)','c']],chips:[['ok','مدى f₁','{y : y ≥ 2}'],['c','مدى f₂','{y : y ≥ −2}']]});
/* titles that are pure math: isolate them so trailing brackets/bars keep their place in the RTL header */
for(const k in S){ const t=S[k].title; if(t&&!/[\u0600-\u06FF]/.test(t)) S[k].title=L(t); }

/* =============== chapter map (lesson 1−0) =============== */
S.rdy={title:'خريطة الفصل: من الفترة إلى الدالة',hint:'كل درس يبني على الذي قبله',
 draw(A){ const c=A.col, W=A.W, H=A.H, N=[['[1−1]','الفترات','مستقيم الأعداد','f'],['[1−2]','المتباينات','حلّها فترة','c'],['[1−3]','الدوال الأم','المجال فترة','int'],['[1−4]','x² و x³','انسحاب وانعكاس','tan'],['[1−5]','|x|','بُعد عن الصفر','chord']];
  const bw=Math.min(W*.62,300), bh=Math.min(H*.12,64), x0=(W-bw)/2;
  N.forEach(([n,t,s,col],i)=>{ const y=H*.08+i*(H*.84/5);
    A.el('rect',{x:x0,y,width:bw,height:bh,rx:14,fill:c[col],'fill-opacity':.1,stroke:c[col],'stroke-width':2});
    T(A,x0+bw-14,y+bh*.42,t,col,{anchor:'end',size:15}); T(A,x0+bw-14,y+bh*.78,s,'muted',{anchor:'end',size:12,w:500}); T(A,x0+14,y+bh*.6,L(n),col,{anchor:'start',size:13});
    if(i<4) A.el('path',{d:`M${W/2} ${y+bh+3}V${y+H*.84/5-5}m-6 -8l6 8l6 -8`,stroke:c.muted,'stroke-width':1.6,fill:'none'}); }); }};

/* =============== goals for «تحقّق من الرسم» tasks =============== */
S.ivl.goals={ big:{ ok:(p,A)=>A.m===2&&p===2, yes:'أكبر عدد صحيح في $[-2,3)$ هو $2$ ، لأن $3$ نفسه لا ينتمي (القوس مدوّر).',
  no:(p,A)=>A.m!==2?'اختر الفترة $[-2,3)$ أولاً.':p===3?'$3\\notin[-2,3)$ : القوس عند $3$ مدوّر.':'المطلوب أكبر عدد **صحيح** ينتمي للفترة.' } };
S.ivops.goals={ uni:{ ok:(p,A)=>A.m===1, yes:'$(-1,4)\\cup[-4,1]=[-4,4)$ ✓', no:'هذا التقاطع: الجزء المشترك فقط. الناتج المطلوب أطول.' } };
S.ivdiff.goals={ comp:{ ok:(p,A)=>A.m===1, yes:'$A^c=R-[0,5]=(-\\infty,0)\\cup(5,\\infty)$ ✓', no:'هذه ليست العملية المطلوبة: الناتج المطلوب يمتد إلى $\\pm\\infty$ .' } };
S.lin3.goals={ maxint:{ ok:p=>p===5, yes:'$5-8=-3<-2$ ✓ ، أما $6-8=-2$ فلا يحقق $<$ .', no:p=>p===6?'$6-8=-2$ و $-2<-2$ خطأ: $6$ لا ينتمي.':p<5?'يوجد عدد صحيح أكبر يحقق المتباينة.':'هذا العدد لا يحقق المتباينة.' } };
S.absq.goals={ t8:{ ok:(p,A)=>A.m===1&&p===2, yes:'$|x-2|\\le3\\iff-1\\le x\\le5$ : المركز $2$ والنقطتان مظللتان.',
  no:(p,A)=>p!==2?'المركز $c$ هو العدد الذي يُطرح من $x$ داخل المطلق.':'العلاقة $\\le$ : فترة واحدة بنقطتين مظللتين.' } };
S.step.goals={ m3:{ ok:p=>Math.floor(p+1e-9)===-3, yes:'كل $x$ في $[-3,-2)$ يعطي $[[x]]=-3$ ، ومنها $-2.3$ .', no:p=>`الآن $[[x]]=${Math.floor(p+1e-9)}$ . المطلوب $-3$ .` } };
S.par.goals={ c3:{ ok:(p,A)=>A.m===0, yes:'الدالة الثابتة $f(x)=3$ : مداها $\\{3\\}$ لأن كل صورة تساوي $3$ .', no:'راقب بطاقة «المدى»: المطلوب مجموعة فيها عنصر واحد.' } };
const atQ=(A,m,h,k)=>A&&A.m===m&&A.q&&A.q.x===h&&A.q.y===k;
S.qtr.goals={ r3:{ ok:(p,A)=>atQ(A,1,3,0), yes:'$y=-(x-3)^2$ : انعكاس ثم انسحاب 3 لليمين ، الرأس $(3,0)$ .', no:(p,A)=>A.m!==1?'اختر $-x^2$ أولاً (انعكاس).':'$(x-3)$ داخل القوس: الرأس عند $x=3$ ، ولا انسحاب رأسي.' },
  cub:{ ok:(p,A)=>atQ(A,2,-1,-2), yes:'$y=(x+1)^3-2$ : نقطة الانعطاف $(-1,-2)$ .', no:(p,A)=>A.m!==2?'اختر $x^3$ .':'$(x+1)$ تعني يسار 1 ، و $-2$ أسفل 2.' } };
S.abtr.goals={ inv:{ ok:(p,A)=>atQ(A,1,-2,3), yes:'$y=-|x+2|+3$ : مقلوب ، الرأس $(-2,3)$ وهو أعلى نقطة.', no:(p,A)=>A.m!==1?'الإشارة السالبة أمام المطلق: اختر $-|x|$ .':'داخل المطلق $x+2$ ⇐ يسار 2 ، وخارجه $+3$ ⇐ أعلى 3.' } };
S.tri.goals={ eq:{ ok:p=>p>0, yes:'عندما يكون للعددين الإشارة نفسها تتحقق المساواة $|x+y|=|x|+|y|$ .', no:p=>p===0?'اختر $y\\ne0$ .':'الإشارتان مختلفتان: $|x+y|<|x|+|y|$ .' } };

/* =============== «تمرين مشابه»: generators (enrichment, not from the book) =============== */
const GEN={};
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1)), pick=a=>a[Math.floor(Math.random()*a.length)];
const sx=v=>v<0?'-'+abs(v):String(v), sgnT=v=>v<0?'-'+abs(v):'+'+v;
GEN.gIv=()=>{ let a=ri(-6,1), b=a+ri(3,6), c=ri(a+1,b-1), d=c+ri(2,6); const inter=Math.random()<.5;
  const P=`[${sx(a)},${sx(b)}]`, Q=`(${sx(c)},${sx(d)})`;
  return {q:`جد ${inter?'تقاطع':'اتحاد'} الفترتين $${P}$ و $${Q}$ ، واكتب طرفي الناتج.`,ans:inter?`${c},${b}`:`${a},${d}`,ph:'الطرفان مثل: 1 , 4',
   sol:[`ارسم الفترتين على مستقيم واحد.`,inter?`المشترك من $${sx(c)}$ (غير منتمٍ) إلى $${sx(b)}$ (منتمٍ): $(${sx(c)},${sx(b)}]$`:`من $${sx(a)}$ (منتمٍ) إلى $${sx(d)}$ (غير منتمٍ): $[${sx(a)},${sx(d)})$`]}; };
GEN.gLin=()=>{ const a=pick([2,3,4,5,-2,-3]), x0=ri(-5,6), b=ri(-9,9), c=a*x0+b, rel=pick(['<','\\le','>','\\ge']);
  const flip=a<0, R={'<':'>','\\le':'\\ge','>':'<','\\ge':'\\le'}, r2=flip?R[rel]:rel;
  return {q:`حل المتباينة $${a}x${sgnT(b)}${rel}${c}$ ، واكتب العدد الذي يبدأ عنده الحل.`,ans:String(x0),ph:'حد الحل',
   sol:[`$${a}x${rel}${c-b}$`,`نقسم على $${a}$ ${flip?'(سالب ⇐ تنقلب العلامة)':''}: $x${r2}${sx(x0)}$`],
   miss:flip?[]:[]}; };
GEN.gQuad=()=>{ let p=ri(-5,4), q=p+ri(1,6); const b=-(p+q), c=p*q, rel=pick(['<','\\le','>','\\ge']), inside=rel==='<'||rel==='\\le', inc=rel.includes('le')||rel.includes('ge');
  const iv=inside?`${inc?'[':'('}${sx(p)},${sx(q)}${inc?']':')'}`:`(-\\infty,${sx(p)}${inc?']':')'}\\cup${inc?'[':'('}${sx(q)},\\infty)`;
  return {q:`جد جذري المعادلة المرافقة للمتباينة $x^2${b?sgnT(b)+'x':''}${c?sgnT(c):''}${rel}0$ .`,ans:`${p},${q}`,ph:'الجذران مثل: -2 , 3',
   sol:[`$x^2${b?sgnT(b)+'x':''}${c?sgnT(c):''}=(x${sgnT(-p)})(x${sgnT(-q)})=0\\Rightarrow x=${sx(p)}$ أو $x=${sx(q)}$`,`وبالإشارات: $s=${iv}$`]}; };
GEN.gAbs=()=>{ const c=ri(-5,5), r=ri(1,6), le=Math.random()<.5;
  const inside=c===0?'x':`x${sgnT(-c)}`;
  return {q:`جد طرفي فترة الحل للمتباينة $|${inside}|${le?'\\le':'<'}${r}$ .`,ans:`${c-r},${c+r}`,ph:'الطرفان',
   sol:[`$-${r}${le?'\\le':'<'}${inside}${le?'\\le':'<'}${r}$`,`$${sx(c-r)}${le?'\\le':'<'}x${le?'\\le':'<'}${sx(c+r)}$`],
   miss:[[`${-r},${r}`,'نسيت أن تضيف المركز $'+sx(c)+'$ إلى الطرفين.']]}; };
GEN.gStep=()=>{ const v=(ri(-49,49)+pick([.1,.25,.5,.75,.9]))/ (Math.random()<.5?1:10), n=Math.floor(v); const t=+v.toFixed(3);
  return {q:`جد $[[${sx(t)}]]$ .`,ans:String(n),ph:'العدد الصحيح',sol:[`$${sx(n)}\\le${sx(t)}<${sx(n+1)}$ ⇐ $[[${sx(t)}]]=${sx(n)}$`],
   miss:t<0?[[String(Math.trunc(t)),'أكبر عدد صحيح **أصغر من أو يساوي** العدد السالب هو الأبعد عن الصفر.']]:[]}; };
GEN.gRat=()=>{ const a=pick([1,2,3,4,5]), x0=ri(-6,6), b=-a*x0, k=ri(1,9);
  return {q:`جد قيمة $x$ التي تجعل الدالة $f(x)=\\dfrac{${k}}{${a===1?'':a}x${b?sgnT(b):''}}$ غير معرّفة.`,ans:String(x0),ph:'x',
   sol:[`$${a===1?'':a}x${b?sgnT(b):''}=0\\Rightarrow x=${sx(x0)}$`,`المجال $R-\\{${sx(x0)}\\}$`]}; };
GEN.gVert=()=>{ const h=ri(-5,5), k=ri(-6,6), neg=Math.random()<.4, cub=Math.random()<.35, base=cub?'^3':'^2';
  const core=h===0?`x${base}`:`(x${sgnT(-h)})${base}`;
  return {q:`ما ${cub?'نقطة انعطاف':'رأس'} منحني $y=${neg?'-':''}${core}${k?sgnT(k):''}$ ؟ اكتب الإحداثيين.`,ans:`${h},${k}`,ph:'مثل: 3 , -2',
   sol:[`${h===0?'لا انسحاب أفقي':`$x${sgnT(-h)}$ داخل القوس ⇐ ${h>0?'يمين':'يسار'} $${abs(h)}$`} ، ${k===0?'ولا انسحاب رأسي':`و $${sgnT(k)}$ خارجه ⇐ ${k>0?'أعلى':'أسفل'} $${abs(k)}$`}${neg?' ، والسالب انعكاس على محور X':''}`,`النقطة $(${sx(h)},${sx(k)})$`],
   miss:h?[[`${-h},${k}`,'الإشارة داخل القوس تُعكس: $x'+sgnT(-h)+'$ تعني $x='+sx(h)+'$ .']]:[]}; };
GEN.gAbsV=()=>{ const h=ri(-5,5), k=ri(-5,5), neg=Math.random()<.5, core=h===0?'|x|':`|x${sgnT(-h)}|`;
  return {q:`ما رأس منحني $y=${neg?'-':''}${core}${k?sgnT(k):''}$ ؟ وهل هو أصغر قيمة أم أكبر قيمة؟ اكتب إحداثيي الرأس.`,ans:`${h},${k}`,ph:'مثل: -2 , 3',
   sol:[`الرأس $(${sx(h)},${sx(k)})$`,neg?`مقلوب ⇐ الرأس **أكبر** قيمة ، والمدى $y\\le${sx(k)}$`:`مفتوح للأعلى ⇐ الرأس **أصغر** قيمة ، والمدى $y\\ge${sx(k)}$`]}; };

/* =============== step-by-step build scenes (the figure changes with each solution step) =============== */
/* seconds since this scene became the current one (a pause of >0.3 s between draws means it was just entered) */
function since(sc){ const now=performance.now()/1000; if(sc._last==null||now-sc._last>.3) sc._t0=now; sc._last=now; return now-sc._t0; }
const ease=u=>u<0?0:u>1?1:1-(1-u)**3;
/* rows: [{I,col,lab,isNew}] — new rows grow from left to right; guides: dashed vertical lines at x values */
function buildNL(o){ const sc={title:o.t,hint:o.hint||'',
  get anim(){ return this._t0==null||performance.now()/1000-this._t0<1.6; },
  draw(A){ const u=ease(since(sc)/1.1), rows=o.rows.map(r=>r.isNew?{...r,I:r.I.map(([a,b,ia,ib])=>{ const lo=isFinite(a)?a:o.w[0]-1, hi=isFinite(b)?b:o.w[1]+1, e=lo+(hi-lo)*u; return [a,u<1?e:b,ia,u<1?0:ib]; })}:r);
   const {X,ys}=NL(A,o.w,rows.map(r=>({I:r.I,col:r.col,lab:r.lab})),{top:.18,bot:.8,step:o.step}), c=A.col;
   (o.guides||[]).forEach(g=>A.el('path',{d:`M${X(g)} ${ys[0]-26}V${ys[ys.length-1]+8}`,stroke:c.bad,'stroke-width':1.3,'stroke-dasharray':'3 4',opacity:u}));
   o.rows.forEach((r,i)=>{ if(r.isNew&&u<1) return; if(r.isNew) T(A,24,ys[i]-18,'✓','ok',{anchor:'start',size:15}); });
   (o.chips||[]).forEach(ch=>A.chips.push(ch)); }};
 return sc; }
const R_=(I,col,lab,isNew)=>({I,col,lab,isNew});
/* example 2 (p.8) */
S.e2a=buildNL({t:'مثال 2: i) و ii)',w:[-12,16],step:2,rows:[R_([[4,7,1,1]],'f','[4 , 7]',1),R_([[-2,5,0,1]],'c','(−2 , 5]',1)],chips:[['f','[4 , 7]','4 ≤ x ≤ 7'],['c','(−2 , 5]','−2 < x ≤ 5']]});
S.e2b=buildNL({t:'مثال 2: الفترات الأربع',w:[-12,16],step:2,rows:[R_([[4,7,1,1]],'f','[4 , 7]'),R_([[-2,5,0,1]],'c','(−2 , 5]'),R_([[11,15,0,0]],'int','(11 , 15)',1),R_([[-10,2,1,0]],'tan','[−10 , 2)',1)]});
S.e2=buildNL({t:'مثال 2: أربع فترات',hint:'تابع الخطوات: تظهر كل فترة في خطوتها',w:[-12,16],step:2,rows:[R_([],'f',''),R_([],'c',''),R_([],'int',''),R_([],'tan','')]});
/* example 3 */
S.e3=buildNL({t:'مثال 3: فترات غير محددة',w:[-2,8],rows:[R_([],'f',''),R_([],'c',''),R_([],'int','')]});
S.e3a=buildNL({t:'مثال 3: i) و ii)',w:[-2,8],rows:[R_([[-INF,3,0,0]],'f','(−∞ , 3)',1),R_([[5,INF,1,0]],'c','[5 , ∞)',1),R_([],'int','')]});
S.e3b=buildNL({t:'مثال 3: '+L('R = (−∞ , ∞)'),w:[-2,8],rows:[R_([[-INF,3,0,0]],'f','(−∞ , 3)'),R_([[5,INF,1,0]],'c','[5 , ∞)'),R_([[-INF,INF,0,0]],'int','(−∞ , ∞)',1)]});
/* example 4 */
S.e4=buildNL({t:'مثال 4: الفترتان',hint:'التقاطع في الخطوة 1 والاتحاد في الخطوة 2',w:[-5,5],rows:[R_([[-1,4,0,0]],'c','(−1 , 4)'),R_([[-4,1,1,1]],'tan','[−4 , 1]'),R_([],'f','')]});
S.e4i=buildNL({t:'التقاطع: حيث يوجد اللونان معاً',w:[-5,5],guides:[-1,1],rows:[R_([[-1,4,0,0]],'c','(−1 , 4)'),R_([[-4,1,1,1]],'tan','[−4 , 1]'),R_([[-1,1,0,1]],'f','∩ = (−1 , 1]',1)],chips:[['f','التقاطع','(−1 , 1]']]});
S.e4u=buildNL({t:'الاتحاد: حيث يوجد أي لون',w:[-5,5],guides:[-4,4],rows:[R_([[-1,4,0,0]],'c','(−1 , 4)'),R_([[-4,1,1,1]],'tan','[−4 , 1]'),R_([[-4,4,1,0]],'int','∪ = [−4 , 4)',1)],chips:[['int','الاتحاد','[−4 , 4)']]});
/* example 5 */
S.e5=buildNL({t:'مثال 5: A و B',hint:'الفرق في الخطوة 1 والمتممة في الخطوة 2',w:[-4,7],rows:[R_([[0,5,1,1]],'c','A = [0 , 5]'),R_([[-3,2,1,1]],'tan','B = [−3 , 2]'),R_([],'f','')]});
S.e5d=buildNL({t:L('A − B')+' : في A وليس في B',w:[-4,7],guides:[2],rows:[R_([[0,5,1,1]],'c','A'),R_([[-3,2,1,1]],'tan','B'),R_([[2,5,0,1]],'f','A − B = (2 , 5]',1)],chips:[['f','A − B','(2 , 5]']]});
S.e5c=buildNL({t:L('Aᶜ')+' : كل R عدا A',w:[-4,7],guides:[0,5],rows:[R_([[0,5,1,1]],'c','A'),R_([[-3,2,1,1]],'tan','B'),R_([[-INF,0,0,0],[5,INF,0,0]],'int','Aᶜ',1)],chips:[['int','Aᶜ','(−∞ , 0) ∪ (5 , ∞)']]});

/* example 1 (p.6): algebra pictured — tiles for 5(3x − 4y), area model for (3x + 4)(x − 2), and a value check */
function boxes(A,cells,o){ const c=A.col; cells.forEach(([x,y,w,h,txt,col,neg])=>{ A.el('rect',{x,y,width:w,height:h,rx:6,fill:c[col],'fill-opacity':neg?.06:.16,stroke:c[col],'stroke-width':1.8,'stroke-dasharray':neg?'5 3':undefined}); if(txt) T(A,x+w/2,y+h/2+1,txt,col,{size:o&&o.size||13}); }); }
S.e1a={title:'التوزيع: '+L('5(3x − 4y) = 15x − 20y'),hint:'خمس نسخ من '+L('(3x − 4y)')+' ، والمتقطع سالب',
 get anim(){ return this._t0==null||performance.now()/1000-this._t0<1.6; },
 draw(A){ const u=ease(since(S.e1a)/1.2), W=A.W, H=A.H, bw=Math.min((W-90)/7.4,62), bh=Math.min(H*.09,40), x0=(W-7*bw-20)/2+18, y0=H*.18, n=Math.max(1,Math.ceil(u*5));
  for(let r=0;r<n;r++){ const y=y0+r*(bh+8), cells=[]; for(let k=0;k<3;k++) cells.push([x0+k*bw,y,bw-4,bh,'x','f']); for(let k=0;k<4;k++) cells.push([x0+3*bw+20+k*bw,y,bw-4,bh,'−y','c',1]); boxes(A,cells); }
  T(A,x0-12,y0+bh/2,'×5','ink2',{anchor:'end',size:15});
  if(u>=1){ T(A,W/2,y0+5*(bh+8)+26,L('15x')+'   و   '+L('−20y'),'ink',{size:18}); A.chips.push(['f','x','5 × 3 = 15'],['c','y','5 × (−4) = −20']); } }};
S.e1b={title:'نموذج المساحة: '+L('(3x + 4)(x − 2)'),hint:'كل حد في القوس الأول يضرب كل حد في الثاني',
 get anim(){ return this._t0==null||performance.now()/1000-this._t0<1.6; },
 draw(A){ const u=ease(since(S.e1b)/1.2), W=A.W, H=A.H, c=A.col, L=W*.22, T0=H*.2, cw=[W*.34,W*.22], rh=[H*.2,H*.14];
  T(A,L+cw[0]/2,T0-16,'x','f',{size:16}); T(A,L+cw[0]+cw[1]/2,T0-16,'−2','c',{size:16});
  T(A,L-14,T0+rh[0]/2,'3x','f',{anchor:'end',size:16}); T(A,L-14,T0+rh[0]+rh[1]/2,'+4','tan',{anchor:'end',size:16});
  const cells=[[0,0,'3x²','f'],[1,0,'−6x','c',1],[0,1,'4x','tan'],[1,1,'−8','c',1]];
  cells.forEach(([i,j,t,col,neg],k)=>{ if(u*4<k+.2) return; const x=L+(i?cw[0]:0), y=T0+(j?rh[0]:0); boxes(A,[[x+2,y+2,cw[i]-4,rh[j]-4,t,col,neg]],{size:17}); });
  if(u>=1){ T(A,W/2,T0+rh[0]+rh[1]+40,'3x² − 6x + 4x − 8 = 3x² − 2x − 8','ink',{size:16}); A.chips.push(['f','الحدود المتشابهة','−6x + 4x = −2x']); } }};
S.e1c={title:'الضرب في 1 لا يغيّر القيمة',hint:L('√2 / √2 = 1')+' : العنصر المحايد للضرب',
 draw(A){ const W=A.W, H=A.H, v=(3-Math.SQRT2)/Math.SQRT2, {X,ys}=NL(A,[0,2],[{I:[]},{I:[]}],{top:.35,bot:.65,step:.5}), c=A.col;
  [[0,'(3 − √2) / √2','f'],[1,'(3√2 − 2) / 2','c']].forEach(([i,t,col])=>{ A.el('circle',{cx:X(v),cy:ys[i],r:8,fill:c[col]}); T(A,X(v),ys[i]-22,t,col,{size:14}); });
  A.el('path',{d:`M${X(v)} ${ys[0]}V${ys[1]}`,stroke:c.ok,'stroke-width':1.6,'stroke-dasharray':'4 4'});
  T(A,W/2,H*.16,'≈ '+fr(v,3)+'  في الصورتين','ok',{size:17}); A.chips.push(['ok','القيمة',fr(v,4)]); }};
