// Dolphin Preparation: prototype question generators, carried over UNCHANGED from the
// "ATDH Perceptual Ability Practice Bank" artifact (generator version "proto1").
// Do not edit: saved attempts reference these items by id (generator + version + seed),
// and tests/prototype-parity.test.ts checks this file still matches the prototype.
// New or rebuilt generators go in new files with a new version tag (Phase 3 onward).
// ===== DAT PAT question generators =====
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function RNG(seed){const r=mulberry32(seed);return{f:r,int:(a,b)=>a+Math.floor(r()*(b-a+1)),pick:a=>a[Math.floor(r()*a.length)],
  shuffle:arr=>{const a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}};}
function hashStr(s){let h=2166136261;for(const ch of s){h^=ch.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;}

const INK='#1d2733';
function S(w,h,b){return `<svg viewBox="0 0 ${w.toFixed(1)} ${h.toFixed(1)}" style="width:${Math.round(w)}px;max-width:100%;height:auto" xmlns="http://www.w3.org/2000/svg">${b}</svg>`;}
function pg(pts,fill,stroke=INK,sw=1.2,extra=''){return `<polygon points="${pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" ${extra}/>`;}
function ln(a,b,sw=1.6,col=INK,extra=''){return `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${col}" stroke-width="${sw}" stroke-linecap="round" ${extra}/>`;}

// ---------- isometric voxel renderer (viewer at +x,+y,+z; +x face left-front, +y face right-front) ----------
const ISO_C=0.8660254;
function isoSVG(vox,s,col,floor){
  col=col||{top:'#f1f3f6',xf:'#8b9bb0',yf:'#c1cbd7'};
  const set=new Set(vox.map(v=>v.join(',')));const has=(x,y,z)=>set.has(x+','+y+','+z);
  const P=(x,y,z)=>[(y-x)*s*ISO_C,(x+y)*s*0.5-z*s];
  const vs=vox.slice().sort((a,b)=>(a[0]+a[1]+a[2])-(b[0]+b[1]+b[2]));
  const fs=[];
  for(const [x,y,z] of vs){
    if(!has(x,y,z+1))fs.push([[P(x,y,z+1),P(x+1,y,z+1),P(x+1,y+1,z+1),P(x,y+1,z+1)],col.top]);
    if(!has(x+1,y,z))fs.push([[P(x+1,y,z),P(x+1,y+1,z),P(x+1,y+1,z+1),P(x+1,y,z+1)],col.xf]);
    if(!has(x,y+1,z))fs.push([[P(x,y+1,z),P(x+1,y+1,z),P(x+1,y+1,z+1),P(x,y+1,z+1)],col.yf]);
  }
  if(floor)fs.unshift([[P(0,0,0),P(floor[0],0,0),P(floor[0],floor[1],0),P(0,floor[1],0)],'#e6ebf1','#c3ccd7']);
  let mnx=1e9,mny=1e9,mxx=-1e9,mxy=-1e9;
  for(const [pts] of fs)for(const [px,py] of pts){mnx=Math.min(mnx,px);mny=Math.min(mny,py);mxx=Math.max(mxx,px);mxy=Math.max(mxy,py);}
  const pad=6;
  return S(mxx-mnx+2*pad,mxy-mny+2*pad,fs.map(([pts,c,st])=>pg(pts.map(([a,b])=>[a-mnx+pad,b-mny+pad]),c,st||INK,1.1)).join(''));
}
function hfVox(h){const v=[];for(let a=0;a<h.length;a++)for(let b=0;b<h[0].length;b++)for(let z=0;z<h[a][b];z++)v.push([a,b,z]);return v;}
function hAt(h,a,b){return (a>=0&&b>=0&&a<h.length&&b<h[0].length)?h[a][b]:0;}
function allTopsVisible(h){
  for(let a=0;a<h.length;a++)for(let b=0;b<h[0].length;b++){const hh=h[a][b];
    for(let k=0;k<=4;k++)for(const [i,j] of [[k,k],[k+1,k],[k,k+1],[k+1,k+1]]){if(i===0&&j===0)continue;if(hAt(h,a+i,b+j)>hh+k)return false;}}
  return true;
}
function repairVisible(h){let changed=true;while(changed){changed=false;
  for(let a=0;a<h.length;a++)for(let b=0;b<h[0].length;b++){const hh=h[a][b];
    for(let k=0;k<=4;k++)for(const [i,j] of [[k,k],[k+1,k],[k,k+1],[k+1,k+1]]){if(i===0&&j===0)continue;const X=a+i,Y=b+j;
      if(X<h.length&&Y<h[0].length&&h[X][Y]>hh+k){h[X][Y]=hh+k;changed=true;}}}}return h;}
function footprintConnected(h){
  const cells=[];for(let a=0;a<h.length;a++)for(let b=0;b<h[0].length;b++)if(h[a][b]>0)cells.push(a+','+b);
  if(!cells.length)return false;const set=new Set(cells),seen=new Set([cells[0]]),st=[cells[0]];
  while(st.length){const [a,b]=st.pop().split(',').map(Number);for(const [da,db] of [[1,0],[-1,0],[0,1],[0,-1]]){const k=(a+da)+','+(b+db);if(set.has(k)&&!seen.has(k)){seen.add(k);st.push(k);}}}
  return seen.size===cells.length;
}

// ---------- 2D shape utilities (cells [i,j]) ----------
function norm(cells){const mi=Math.min(...cells.map(c=>c[0])),mj=Math.min(...cells.map(c=>c[1]));return cells.map(([i,j])=>[i-mi,j-mj]).sort((p,q)=>p[0]-q[0]||p[1]-q[1]);}
function keyOf(cells){return norm(cells).map(c=>c.join(',')).join(';');}
const D8=[(i,j)=>[i,j],(i,j)=>[j,-i],(i,j)=>[-i,-j],(i,j)=>[-j,i],(i,j)=>[-i,j],(i,j)=>[j,i],(i,j)=>[i,-j],(i,j)=>[-j,-i]];
function canon(cells){return D8.map(t=>keyOf(cells.map(([i,j])=>t(i,j)))).sort()[0];}
function fitsIn(P,D){const dset=new Set(norm(D).map(c=>c.join(',')));const dn=norm(D);const dw=Math.max(...dn.map(c=>c[0])),dh=Math.max(...dn.map(c=>c[1]));
  for(const t of D8){const p=norm(P.map(([i,j])=>t(i,j)));const pw=Math.max(...p.map(c=>c[0])),ph=Math.max(...p.map(c=>c[1]));
    for(let ox=0;ox<=dw-pw;ox++)for(let oy=0;oy<=dh-ph;oy++){if(p.every(([i,j])=>dset.has((i+ox)+','+(j+oy))))return true;}}
  return false;}
function connected(cells){const set=new Set(cells.map(c=>c.join(',')));const seen=new Set([cells[0].join(',')]);const st=[cells[0]];
  while(st.length){const [i,j]=st.pop();for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const k=(i+a)+','+(j+b);if(set.has(k)&&!seen.has(k)){seen.add(k);st.push([i+a,j+b]);}}}
  return seen.size===cells.length;}
function isRect(cells){const n=norm(cells);const w=Math.max(...n.map(c=>c[0]))+1,h=Math.max(...n.map(c=>c[1]))+1;return w*h===n.length;}
function shapeSVG(cells,cs,box){const n=norm(cells);const w=(Math.max(...n.map(c=>c[0]))+1)*cs,h=(Math.max(...n.map(c=>c[1]))+1)*cs;
  const ox=(box-w)/2,oy=(box-h)/2;let b=`<rect x="1" y="1" width="${box-2}" height="${box-2}" rx="6" fill="#fff" stroke="#c9d1db"/>`;
  for(const [i,j] of n)b+=`<rect x="${(ox+i*cs).toFixed(1)}" y="${(oy+h-(j+1)*cs).toFixed(1)}" width="${cs+0.6}" height="${cs+0.6}" fill="${INK}"/>`;
  return S(box,box,b);}

// ================= 1. APERTURES =================
function genAper(r){
  for(let tries=0;tries<500;tries++){
    const A=r.int(3,4),B=3;const h=[];
    for(let a=0;a<A;a++){h.push([]);for(let b=0;b<B;b++)h[a].push(r.f()<0.22?0:r.int(1,3));}
    repairVisible(h);
    if(!footprintConnected(h))continue;
    if(hfVox(h).length<6||!allTopsVisible(h))continue;
    const top=[],front=[],side=[];
    for(let a=0;a<A;a++)for(let b=0;b<B;b++)if(h[a][b]>0)top.push([a,b]);
    for(let a=0;a<A;a++){const m=Math.max(...h[a]);for(let c=0;c<m;c++)front.push([a,c]);}
    for(let b=0;b<B;b++){let m=0;for(let a=0;a<A;a++)m=Math.max(m,h[a][b]);for(let c=0;c<m;c++)side.push([b,c]);}
    if(!front.length||!side.length)continue;
    const projs=[top,front,side];
    if(projs.filter(p=>!isRect(p)).length<2)continue;
    const which=r.int(0,2);const t=r.pick(D8);const correct=projs[which].map(([i,j])=>t(i,j));
    const opts=[correct];const keys=new Set([canon(correct)]);
    for(let k=0;k<400&&opts.length<5;k++){
      let D=r.pick(projs).map(c=>c.slice());const moves=r.int(1,2);
      for(let m=0;m<moves;m++){
        if(D.length<3)break;const ri=r.int(0,D.length-1);const removed=D.splice(ri,1)[0];
        const set=new Set(D.map(c=>c.join(',')));const cand=[];
        for(const [i,j] of D)for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const kk=(i+a)+','+(j+b);if(!set.has(kk)&&kk!==removed.join(','))cand.push([i+a,j+b]);}
        D.push(r.pick(cand));
      }
      if(!connected(D))continue;
      const n=norm(D);if(Math.max(...n.map(c=>c[0]))>3||Math.max(...n.map(c=>c[1]))>3)continue;
      if(projs.some(P=>fitsIn(P,D)))continue;
      const ck=canon(D);if(keys.has(ck))continue;keys.add(ck);opts.push(D.map(([i,j])=>t(i,j)));
    }
    if(opts.length<5)continue;
    const order=r.shuffle([0,1,2,3,4]);const ans=order.indexOf(0);
    const cs=19;
    const names=['top (looking straight down)','front','side'];
    return{prompt:'Which opening would the object pass through exactly?',
      figure:`<div class="obj">${isoSVG(hfVox(h),31,null,[A,B])}</div>`,
      options:order.map(i=>shapeSVG(opts[i],cs,96)),layout:'row',answer:ans,
      explain:`The correct opening is the object's <b>${names[which]}</b> outline, turned to match. The object's three outlines are shown below. Every other choice either is the wrong shape or is too small for any outline. <div class="minirow">${projs.map((p,i)=>`<div><div class="cap">${['Top','Front','Side'][i]}</div>${shapeSVG(p,13,64)}</div>`).join('')}</div>`};
  }
  throw new Error('aper gen failed');
}

// ================= 2. VIEW RECOGNITION (Top / Front / End) =================
function viewSegs(v,I,J){ // v(i,j) -> value or -1 ; j is upward
  const g=(i,j)=>(i<0||j<0||i>=I||j>=J)?-1:v(i,j);const segs=[];
  for(let i=0;i<=I;i++)for(let j=0;j<J;j++){const a=g(i-1,j),b=g(i,j);if(a!==b&&(a>=0||b>=0))segs.push(`${i},${j},${i},${j+1}`);}
  for(let j=0;j<=J;j++)for(let i=0;i<I;i++){const a=g(i,j-1),b=g(i,j);if(a!==b&&(a>=0||b>=0))segs.push(`${i},${j},${i+1},${j}`);}
  return segs.sort().join('|');
}
const HMAX=3;
function topSig(h){const A=h.length,B=h[0].length;return viewSegs((a,b)=>h[a][b]>0?h[a][b]:-1,A,B);}
function frontSig(h){const A=h.length,B=h[0].length;return viewSegs((a,c)=>{for(let b=0;b<B;b++)if(h[a][b]>c)return b;return -1;},A,HMAX);}
function endSig(h){const A=h.length,B=h[0].length;return viewSegs((b,c)=>{for(let a=A-1;a>=0;a--)if(h[a][b]>c)return a;return -1;},B,HMAX);}
function flipSig(sig,I){if(!sig)return sig;return sig.split('|').map(s=>{const [x1,y1,x2,y2]=s.split(',').map(Number);const a=[I-x1,y1],b=[I-x2,y2];
  const [p,q]=(a[0]<b[0]||(a[0]===b[0]&&a[1]<b[1]))?[a,b]:[b,a];return `${p[0]},${p[1]},${q[0]},${q[1]}`;}).sort().join('|');}
function sigSVG(sig,I,J,cs,label){const pad=8,W=I*cs+2*pad,H=J*cs+2*pad;let b='';
  if(sig)for(const s of sig.split('|')){const [x1,y1,x2,y2]=s.split(',').map(Number);b+=ln([pad+x1*cs,pad+(J-y1)*cs],[pad+x2*cs,pad+(J-y2)*cs],2.2);}
  return `<div class="view">${S(W,H,b)}${label?`<div class="cap">${label}</div>`:''}</div>`;}
function qBox(I,J,cs,label){const pad=8,W=I*cs+2*pad,H=J*cs+2*pad;
  return `<div class="view">${S(W,H,`<rect x="3" y="3" width="${W-6}" height="${H-6}" rx="6" fill="#f3f6f9" stroke="#b7c2cf" stroke-dasharray="4 4"/><text x="${W/2}" y="${H/2+9}" text-anchor="middle" font-size="26" font-weight="700" fill="#6b7a8c" font-family="system-ui,sans-serif">?</text>`)}<div class="cap">${label}</div></div>`;}
function genView(r){
  const A=3,B=3;
  for(let tries=0;tries<2000;tries++){
    const h=[];for(let a=0;a<A;a++){h.push([]);for(let b=0;b<B;b++)h[a].push(r.f()<0.12?0:r.int(1,3));}
    if(!footprintConnected(h)||hfVox(h).length<8)continue;
    const flat=h.flat().filter(x=>x>0);if(new Set(flat).size<2)continue;
    // regions of equal height (from top view)
    const reg=h.map(row=>row.map(()=>-1));let nr=0;
    for(let a=0;a<A;a++)for(let b=0;b<B;b++)if(h[a][b]>0&&reg[a][b]<0){const st=[[a,b]];reg[a][b]=nr;
      while(st.length){const [x,y]=st.pop();for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy;if(X>=0&&Y>=0&&X<A&&Y<B&&reg[X][Y]<0&&h[X][Y]===h[x][y]){reg[X][Y]=nr;st.push([X,Y]);}}}nr++;}
    const adj=new Set();for(let a=0;a<A;a++)for(let b=0;b<B;b++)for(const [dx,dy] of [[1,0],[0,1]]){const X=a+dx,Y=b+dy;if(X<A&&Y<B&&reg[a][b]>=0&&reg[X][Y]>=0&&reg[a][b]!==reg[X][Y])adj.add(Math.min(reg[a][b],reg[X][Y])+','+Math.max(reg[a][b],reg[X][Y]));}
    const adjL=[...adj].map(s=>s.split(',').map(Number));
    const missing=r.f()<0.5?'end':'front';
    const givenSig=missing==='end'?frontSig(h):endSig(h);
    const missSig=missing==='end'?endSig(h):frontSig(h);
    const possible=new Set();const asg=new Array(nr).fill(1);
    const total=Math.pow(3,nr);
    for(let m=0;m<total;m++){let x=m;for(let k=0;k<nr;k++){asg[k]=1+(x%3);x=Math.floor(x/3);}
      if(adjL.some(([p,q])=>asg[p]===asg[q]))continue;
      const h2=h.map((row,a)=>row.map((v,b)=>v>0?asg[reg[a][b]]:0));
      const g=missing==='end'?frontSig(h2):endSig(h2);if(g!==givenSig)continue;
      possible.add(missing==='end'?endSig(h2):frontSig(h2));if(possible.size>1)break;}
    if(possible.size!==1)continue;
    const I=missing==='end'?B:A;
    const opts=[missSig];const seen=new Set([missSig]);
    const fl=flipSig(missSig,I);if(fl&&!seen.has(fl)&&r.f()<0.8){opts.push(fl);seen.add(fl);}
    for(let k=0;k<600&&opts.length<4;k++){const h3=h.map(row=>row.slice());const nm=r.int(1,2);
      for(let m=0;m<nm;m++){const a=r.int(0,A-1),b=r.int(0,B-1);h3[a][b]=r.int(0,3);}
      if(!footprintConnected(h3))continue;const s=missing==='end'?endSig(h3):frontSig(h3);
      if(!s||seen.has(s))continue;seen.add(s);opts.push(s);}
    if(opts.length<4)continue;
    const cs=24;const order=r.shuffle([0,1,2,3]);
    const tv=sigSVG(topSig(h),A,B,cs,'TOP');
    const fv=missing==='front'?qBox(A,HMAX,cs,'FRONT'):sigSVG(frontSig(h),A,HMAX,cs,'FRONT');
    const ev=missing==='end'?qBox(B,HMAX,cs,'END'):sigSVG(endSig(h),B,HMAX,cs,'END');
    const fig=`<div class="tfe"><div>${tv}</div><div></div><div>${fv}</div><div>${ev}</div></div>`;
    return{prompt:`Two views of an object are shown. Choose the correct <b>${missing.toUpperCase()}</b> view.`,figure:fig,
      options:order.map(i=>sigSVG(opts[i],I,HMAX,cs,'')),layout:'row',answer:order.indexOf(0),
      explain:`Only one ${missing} view fits both given views. Here is the object the views describe:<div class="minirow"><div>${isoSVG(hfVox(h),18)}</div></div>Reading tip: in the Front view the bottom edge lines up under the Top view's columns; in the End view the left side is the object's front.`};
  }
  throw new Error('view gen failed');
}

// ================= 3. ANGLE DISCRIMINATION =================
function genAngle(r){
  let vals;for(;;){const base=r.int(12,150);let acc=0;vals=[base];for(let i=1;i<4;i++){acc+=1.5+r.f()*2.5;vals.push(+(base+acc).toFixed(1));}if(vals[3]<172)break;}
  const assign=r.shuffle(vals);
  const order=[0,1,2,3].sort((i,j)=>assign[i]-assign[j]);
  const L=50;
  const fig=assign.map((v,i)=>{const phi=r.f()*Math.PI*2,th=v*Math.PI/180;
    // place vertex so both rays fit: compute bounds
    const p1=[L*Math.cos(phi),-L*Math.sin(phi)],p2=[L*Math.cos(phi+th),-L*Math.sin(phi+th)];
    const xs=[0,p1[0],p2[0]],ys=[0,p1[1],p2[1]];const mnx=Math.min(...xs),mxx=Math.max(...xs),mny=Math.min(...ys),mxy=Math.max(...ys);
    const W=120,H=110;const ox=(W-(mxx-mnx))/2-mnx,oy=(H-(mxy-mny))/2-mny;
    return `<div class="view">${S(W,H,ln([ox,oy],[ox+p1[0],oy+p1[1]],2)+ln([ox,oy],[ox+p2[0],oy+p2[1]],2))}<div class="cap">${i+1}</div></div>`;}).join('');
  const cand=[];const ok=order.join('');
  for(const [p,q] of [[0,1],[1,2],[2,3],[0,2],[1,3],[0,3]]){const o=order.slice();[o[p],o[q]]=[o[q],o[p]];cand.push(o);}
  const ds=r.shuffle(cand).filter((o,i,arr)=>arr.findIndex(x=>x.join('')===o.join(''))===i&&o.join('')!==ok).slice(0,3);
  const opts=[order,...ds];const ord=r.shuffle([0,1,2,3]);
  return{prompt:'Rank the four angles from <b>smallest to largest</b>.',figure:`<div class="row">${fig}</div>`,
    options:ord.map(i=>`<span class="seq">${opts[i].map(x=>x+1).join(' - ')}</span>`),layout:'list',answer:ord.indexOf(0),
    explain:`Measured angles: ${assign.map((v,i)=>`#${i+1} = ${v}°`).join(', ')}. Smallest to largest: ${order.map(x=>x+1).join(' - ')}. Tip: compare the gap between the rays at the same distance from the vertex.`};
}

// ================= 4. PAPER FOLDING (hole punching) =================
function genPaper(r){
  for(let tries=0;tries<500;tries++){
    let b={c0:0,c1:3,r0:0,r1:3};const folds=[];const n=r.int(1,3);let diag=null;
    for(let k=0;k<n;k++){const w=b.c1-b.c0+1,h=b.r1-b.r0+1;const opts=[];
      if(w>=2)opts.push('L','R');if(h>=2)opts.push('T','B');
      if(k===n-1&&w===h&&w>=2&&r.f()<0.45)opts.length=0,opts.push('D1','D2');
      if(!opts.length)break;const t=r.pick(opts);const pre={...b};folds.push({t,pre});
      if(t==='L')b.c0+=w/2;if(t==='R')b.c1-=w/2;if(t==='T')b.r0+=h/2;if(t==='B')b.r1-=h/2;if(t[0]==='D')diag=t;}
    if(!folds.length)continue;
    const nn=b.c1-b.c0+1;const vis=[];
    for(let rr=b.r0;rr<=b.r1;rr++)for(let cc=b.c0;cc<=b.c1;cc++){const i=rr-b.r0,j=cc-b.c0;
      if(diag==='D1'&&!(j<i))continue;if(diag==='D2'&&!(i+j>nn-1))continue;vis.push([rr,cc]);}
    if(!vis.length)continue;
    const np=(vis.length>=3&&r.f()<0.35)?2:1;const punches=r.shuffle(vis).slice(0,np);
    let holes=new Set(punches.map(p=>p.join(',')));
    for(let k=folds.length-1;k>=0;k--){const {t,pre}=folds[k];const add=[];
      for(const s of holes){let [rr,cc]=s.split(',').map(Number);
        if(t==='L'||t==='R')cc=pre.c0+pre.c1-cc;else if(t==='T'||t==='B')rr=pre.r0+pre.r1-rr;
        else{const m=pre.c1-pre.c0+1;const i=rr-pre.r0,j=cc-pre.c0;let i2,j2;if(t==='D1'){i2=j;j2=i;}else{i2=m-1-j;j2=m-1-i;}rr=pre.r0+i2;cc=pre.c0+j2;}
        add.push(rr+','+cc);}
      add.forEach(x=>holes.add(x));}
    const correct=[...holes].sort();
    const T={mh:s=>{const [a,c]=s.split(',');return a+','+(3-c);},mv:s=>{const [a,c]=s.split(',');return (3-a)+','+c;},
      rot:s=>{const [a,c]=s.split(',').map(Number);return c+','+(3-a);},tr:s=>{const [a,c]=s.split(',');return c+','+a;}};
    const cands=[];
    for(const f of Object.values(T))cands.push(correct.map(f));
    const all=[];for(let a=0;a<4;a++)for(let c=0;c<4;c++)all.push(a+','+c);
    for(let k=0;k<6;k++){const c=correct.slice();const op=r.int(0,2);
      if(op===0&&c.length>1)c.splice(r.int(0,c.length-1),1);
      else if(op===1){const e=all.filter(x=>!c.includes(x));c.push(r.pick(e));}
      else{const e=all.filter(x=>!c.includes(x));c.splice(r.int(0,c.length-1),1,r.pick(e));}
      cands.push(c);}
    const key=a=>a.slice().sort().join('|');const seen=new Set([key(correct)]);const ds=[];
    for(const c of r.shuffle(cands)){const k=key(c);if(!seen.has(k)){seen.add(k);ds.push(c);}if(ds.length===3)break;}
    if(ds.length<3)continue;
    const cs=17,pad=7,W=4*cs+2*pad;
    const rectPts=q=>[[q.c0,q.r0],[q.c1+1,q.r0],[q.c1+1,q.r1+1],[q.c0,q.r1+1]];
    const toPx=pts=>pts.map(([x,y])=>[pad+x*cs,pad+y*cs]);
    const steps=folds.map((f,k)=>{const pre=f.pre;let post;
      if(f.t[0]==='D'){post=f.t==='D1'?[[pre.c0,pre.r0],[pre.c0,pre.r1+1],[pre.c1+1,pre.r1+1]]:[[pre.c1+1,pre.r0],[pre.c1+1,pre.r1+1],[pre.c0,pre.r1+1]];}
      else{const nb={...pre};const w=pre.c1-pre.c0+1,h=pre.r1-pre.r0+1;if(f.t==='L')nb.c0+=w/2;if(f.t==='R')nb.c1-=w/2;if(f.t==='T')nb.r0+=h/2;if(f.t==='B')nb.r1-=h/2;post=rectPts(nb);}
      let body=pg(toPx(rectPts(pre)),'none','#8a97a8',1.2,'stroke-dasharray="3 3"')+pg(toPx(post),'#eef3f8',INK,1.6);
      if(k===folds.length-1)for(const [rr,cc] of punches)body+=`<circle cx="${pad+(cc+0.5)*cs}" cy="${pad+(rr+0.5)*cs}" r="4.2" fill="${INK}"/>`;
      return `<div class="view">${S(W,W,body)}<div class="cap">${k===folds.length-1?'Fold '+(k+1)+' + punch':'Fold '+(k+1)}</div></div>`;});
    const grid=set=>{let b=`<rect x="${pad}" y="${pad}" width="${4*cs}" height="${4*cs}" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`;
      for(let i=1;i<4;i++){b+=ln([pad+i*cs,pad],[pad+i*cs,pad+4*cs],0.6,'#cfd6df')+ln([pad,pad+i*cs],[pad+4*cs,pad+i*cs],0.6,'#cfd6df');}
      for(const s of set){const [rr,cc]=s.split(',').map(Number);b+=`<circle cx="${pad+(cc+0.5)*cs}" cy="${pad+(rr+0.5)*cs}" r="4.2" fill="${INK}"/>`;}return S(W,W,b);};
    const opts=[correct,...ds];const ord=r.shuffle([0,1,2,3]);
    return{prompt:'The square sheet is folded, then punched. Which shows the sheet <b>completely unfolded</b>?',
      figure:`<div class="row">${steps.join('<div class="arrow">→</div>')}</div>`,
      options:ord.map(i=>grid(opts[i])),layout:'row',answer:ord.indexOf(0),
      explain:`Unfold in reverse order. Each unfold mirrors every existing hole across that fold line, so the hole count doubles with each fold that the punch went through. Final pattern: ${correct.length} hole${correct.length>1?'s':''}.`};
  }
  throw new Error('paper gen failed');
}

// ================= 5. CUBE COUNTING =================
function genCubes(r){
  for(let tries=0;tries<500;tries++){
    const A=r.int(3,4),B=r.int(3,4);const h=[];
    for(let a=0;a<A;a++){h.push([]);for(let b=0;b<B;b++){let mx=4;if(a>0)mx=Math.min(mx,h[a-1][b]);if(b>0)mx=Math.min(mx,h[a][b-1]);
      h[a].push(a===0&&b===0?r.int(2,4):Math.max(0,mx-(r.f()<0.45?0:r.f()<0.7?1:2)));}}
    const vox=hfVox(h);if(vox.length<8||vox.length>26||!footprintConnected(h))continue;
    const cnt=[0,0,0,0,0,0];
    for(const [a,b,z] of vox){let p=0;if(z===h[a][b]-1)p++;for(const [da,db] of [[1,0],[-1,0],[0,1],[0,-1]])if(hAt(h,a+da,b+db)<=z)p++;cnt[p]++;}
    const ks=[0,1,2,3,4,5].filter(k=>cnt[k]>=1&&cnt[k]<=5);if(!ks.length)continue;
    const k=r.pick(ks);
    return{prompt:`How many cubes have <b>exactly ${['zero','one','two','three','four','five'][k]}</b> of their sides painted?`,
      figure:`<div class="obj">${isoSVG(vox,29)}</div>`,
      options:[1,2,3,4,5].map(n=>`<span class="seq">${n} cube${n>1?'s':''}</span>`),layout:'list',answer:cnt[k]-1,
      explain:`Full breakdown for this figure (${vox.length} cubes): ${cnt.map((c,i)=>`${i} sides: <b>${c}</b>`).join(' · ')}. Remember that back and hidden side faces are painted too; only faces touching another cube or the floor are unpainted.`};
  }
  throw new Error('cube gen failed');
}

// ================= 6. SPATIAL RELATIONS / 3D FORM DEVELOPMENT (cube nets) =================
const NETS=[];
for(const [a,b] of [[0,0],[0,1],[0,2],[0,3],[1,1],[1,2]])NETS.push([[1,0],[1,1],[1,2],[1,3],[0,a],[2,b]]);
for(const c of [1,2,3])NETS.push([[0,0],[0,1],[1,1],[1,2],[1,3],[2,c]]);
NETS.push([[0,0],[0,1],[1,1],[1,2],[2,2],[2,3]]);
NETS.push([[0,0],[0,1],[0,2],[1,2],[1,3],[1,4]]);
const VEC={'+x':[1,0,0],'-x':[-1,0,0],'+y':[0,1,0],'-y':[0,-1,0],'+z':[0,0,1],'-z':[0,0,-1]};
const NEG=d=>(d[0]==='+'?'-':'+')+d[1];
function foldNet(cells){
  const idx=new Map(cells.map((c,i)=>[c.join(','),i]));const out=new Array(cells.length);
  const roll=(s,d)=>{const n={...s};n['+z']=s[d];n[NEG(d)]=s['+z'];n['-z']=s[NEG(d)];n[d]=s['-z'];return n;};
  const st0={'+x':'+x','-x':'-x','+y':'+y','-y':'-y','+z':'+z','-z':'-z'};
  const q=[[0,st0]];out[0]='+z';
  while(q.length){const [i,s]=q.shift();const [rr,cc]=cells[i];
    for(const [dr,dc,d] of [[0,1,'+x'],[0,-1,'-x'],[-1,0,'+y'],[1,0,'-y']]){const j=idx.get((rr+dr)+','+(cc+dc));
      if(j!==undefined&&out[j]===undefined){const ns=roll(s,d);out[j]=ns['+z'];q.push([j,ns]);}}}
  return out;}
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
function validView(T,R,L){const t=VEC[T],r=VEC[R],l=VEC[L];if(dot(t,r)||dot(t,l)||dot(r,l))return false;const c=cross(r,t);return c[0]===l[0]&&c[1]===l[1]&&c[2]===l[2];}
function quadPat(q,pat){
  const M=(u,v)=>[q[0][0]+u*(q[1][0]-q[0][0])+v*(q[3][0]-q[0][0]),q[0][1]+u*(q[1][1]-q[0][1])+v*(q[3][1]-q[0][1])];
  const fill=pat==='solid'?'#3a4654':pat==='gray'?'#b9c3cf':'#ffffff';let o=pg(q,fill,INK,1.3);
  const circ=(rad)=>{const p=[];for(let k=0;k<28;k++){const a=k/28*Math.PI*2;p.push(M(0.5+rad*Math.cos(a),0.5+rad*Math.sin(a)));}return p;};
  if(pat==='dot')o+=pg(circ(0.17),INK,'none',0);
  if(pat==='ring')o+=pg(circ(0.3),'none',INK,1.6);
  if(pat==='cross')o+=ln(M(.22,.22),M(.78,.78),1.8)+ln(M(.78,.22),M(.22,.78),1.8);
  if(pat==='square')o+=pg([M(.3,.3),M(.7,.3),M(.7,.7),M(.3,.7)],INK,'none',0);
  return o;}
function cubeSVG(T,R,L,patOf,s){const P=(x,y,z)=>[(y-x)*s*ISO_C,(x+y)*s*0.5-z*s];const ox=s*ISO_C+6,oy=s+6;const sh=p=>[p[0]+ox,p[1]+oy];
  const top=[P(0,0,1),P(1,0,1),P(1,1,1),P(0,1,1)].map(sh);
  const xf=[P(1,0,0),P(1,1,0),P(1,1,1),P(1,0,1)].map(sh);
  const yf=[P(0,1,0),P(1,1,0),P(1,1,1),P(0,1,1)].map(sh);
  return S(2*s*ISO_C+12,2*s+12,quadPat(top,patOf[T])+quadPat(xf,patOf[L])+quadPat(yf,patOf[R]));}
function genSpatial(r){
  for(let tries=0;tries<200;tries++){
    let cells=r.pick(NETS).map(c=>c.slice());
    const tf=r.int(0,7);cells=cells.map(([a,b])=>{let [x,y]=[a,b];if(tf&4)y=-y;for(let k=0;k<(tf&3);k++)[x,y]=[y,-x];return [x,y];});
    const mr=Math.min(...cells.map(c=>c[0])),mc=Math.min(...cells.map(c=>c[1]));cells=cells.map(([a,b])=>[a-mr,b-mc]);
    const normals=foldNet(cells);if(new Set(normals).size!==6)throw new Error('bad net');
    const pats=r.shuffle(['blank','solid','gray','dot','ring','cross']);const patOf={};normals.forEach((n,i)=>patOf[n]=pats[i]);
    const dirs=Object.keys(VEC);const T=r.pick(dirs);const R=r.pick(dirs.filter(d=>!dot(VEC[d],VEC[T])));
    const c=cross(VEC[R],VEC[T]);const L=dirs.find(d=>VEC[d].join()===c.join());
    const cands=[[T,L,R],[T,R,NEG(L)],[NEG(T),R,L],[T,NEG(R),L],[L,R,T],[R,T,L],[T,R,NEG(R)],[NEG(T),L,R]];
    const pk=v=>v.map(d=>patOf[d]).join('/');const seen=new Set([pk([T,R,L])]);const ds=[];
    for(const v of r.shuffle(cands)){if(new Set(v).size<3&&!v.some(d=>v.includes(NEG(d))))continue;if(validView(...v))continue;
      // also reject if pattern triple equals any valid view
      const k=pk(v);if(seen.has(k))continue;seen.add(k);ds.push(v);if(ds.length===3)break;}
    if(ds.length<3)continue;
    const cs=36,pad=6;const W=(Math.max(...cells.map(c=>c[1]))+1)*cs+2*pad,H=(Math.max(...cells.map(c=>c[0]))+1)*cs+2*pad;
    let nb='';cells.forEach(([rr,cc],i)=>{const x=pad+cc*cs,y=pad+rr*cs;nb+=quadPat([[x,y],[x+cs,y],[x+cs,y+cs],[x,y+cs]],pats[i]);});
    const opts=[[T,R,L],...ds];const ord=r.shuffle([0,1,2,3]);
    const oppPairs=[['+x','-x'],['+y','-y'],['+z','-z']].map(([a,b])=>`${patOf[a]} / ${patOf[b]}`);
    return{prompt:'The flat pattern is folded into a cube with the printed side out. Which cube could it make?',
      figure:`<div class="obj">${S(W,H,nb)}</div>`,options:ord.map(i=>cubeSVG(...opts[i],patOf,40)),layout:'row',answer:ord.indexOf(0),
      explain:`Opposite faces on this cube: ${oppPairs.join(', ')}. Opposite faces can never be seen together, and the three faces around a corner must appear in the same clockwise order as on the folded pattern. The wrong choices break one of those rules.`};
  }
  throw new Error('spatial gen failed');
}

const SECTIONS=[
 {id:'aper',name:'Apertures',short:'Apertures',gen:genAper,
  rule:'A three-dimensional object is shown, followed by five outlines of openings. Choose the opening the object could pass through. Before it starts through, the object may be turned in any direction, but once it starts it must go straight through without twisting. The opening is the exact outline of the object, with no gaps. In these practice items each object is built from stacks of blocks resting on the base, and nothing is hidden behind or under what you see.'},
 {id:'view',name:'View Recognition (Top, Front, End)',short:'View Recognition',gen:genView,
  rule:'Two of three views of a block object are shown in standard layout: TOP above FRONT, and END (right side) to the right of FRONT. Choose the missing view. Lines mark edges where the surface steps to a different level. In the END view, the left side is the front of the object. Official items also show hidden edges as dashed lines; these practice items show visible edges only.'},
 {id:'angle',name:'Angle Discrimination',short:'Angle Ranking',gen:genAngle,
  rule:'Four interior angles are shown. Rank them from smallest to largest. Differences can be as small as 1.5 degrees, so compare the opening between the rays rather than the length or direction of the lines.'},
 {id:'paper',name:'Paper Folding (Hole Punching)',short:'Paper Folding',gen:genPaper,
  rule:'A square sheet is folded one to three times. In each figure the dotted outline shows the paper before that fold and the solid shape shows it after. A hole is punched in the last figure. Choose how the sheet looks when completely unfolded. Holes always land on the 4 x 4 grid of positions.'},
 {id:'cubes',name:'Cube Counting',short:'Cube Counting',gen:genCubes,
  rule:'Each figure is made of identical cubes glued together and painted on every exposed side except the bottom it rests on. Every stack rests on the base; the only hidden cubes are the ones needed to hold up cubes you can see. Count the cubes that have exactly the stated number of painted sides.'},
 {id:'spatial',name:'Spatial Relations (3D Form Development)',short:'Spatial Relations',gen:genSpatial,
  rule:'A flat pattern is shown. Imagine folding it into a cube with the printed side facing out. Choose the one cube that could be made from the pattern. Only one choice is possible; the others show faces that are really opposite each other, or faces in the wrong order around a corner.'}
];
function buildSet(sec,setNo,n){const r=RNG(hashStr(sec.id)^Math.imul(setNo+1,2654435761));const qs=[];for(let i=0;i<n;i++)qs.push(sec.gen(r));return qs;}
export {SECTIONS,buildSet,RNG,hashStr,NETS,foldNet,validView,genAper,genView,genAngle,genPaper,genCubes,genSpatial};
