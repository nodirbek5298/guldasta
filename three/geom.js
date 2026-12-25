/* Guldasta geometriyasi. Yorug‘lik va soya oldindan hisoblangan (light.bin), telefon faqat chizadi. */
const TAU=Math.PI*2,W=-2.35,Z=.42;
const mix=(a,b,k)=>a+(b-a)*k,ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)},fr=x=>x-Math.floor(x);
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len=a=>Math.sqrt(a[0]*a[0]+a[1]*a[1]+a[2]*a[2]),norm=a=>{const l=len(a)||1;return[a[0]/l,a[1]/l,a[2]/l]};
const h1=n=>fr(Math.sin(n*12.9898)*43758.5453);
const PC=new Map();const pconst=(t,b,j)=>{let m=PC.get(b);if(!m)PC.set(b,m=new Map());let n=m.get(t);if(!n)m.set(t,n=new Map());let c=n.get(j);if(!c){const s=ss(.1,1,t),i=1-ss(0,.4,t),R=mix(.05,1.24,t**.88)*mix(.42,1,b)*(1+j*.11*s);
 n.set(j,c={t,b,j,k:mix(.1,.24,ss(.1,.6,t)),s,i,R,Y:mix(.95-.25*t,mix(.55,-.2,s**.9)+j*.12*s-.17*i*i,b),bx:R*mix(1.08,.8,s),by:mix(-.36,-.24,s*b),m:.1*b*ss(.03,.3,t)})}return c};
let pc0={};
const petal=(a0,u,v,t,w,b,j)=>{const c=pc0.t===t&&pc0.b===b&&pc0.j===j?pc0:(pc0=pconst(t,b,j)),{s,i,R,Y,bx,by}=c,au=Math.abs(u),q=v*(1-c.k*au**3+.03*(1-au)*t),p=1-q;
 let x=p*p*.03+2*p*q*bx+q*q*R,y=-p*p*.38+2*p*q*by+q*q*Y;const e=q*q*q,e2=e*q*q,ro=ss(.45,1,au);
 x*=1+u*i*.3;y-=u*i*.05*e;x+=(c.m+.05*ro*s)*e*q;y-=(.1*s*b+.13*ro*s*b)*e2;
 y+=.045*(.12+s)*Math.sin(u*3.1+a0*5+j*9)*e;x+=(.05*u+.02*Math.sin(u*4.6+a0*3+j*20))*e*(.3+s);y+=.05*s*(1-au)*(1-au)*e;
 const a=a0+j*.16*s+u*w;return[Math.sin(a)*x,y,Math.cos(a)*x]};
/* joyi, o‘lchami, burilishi, ochilishi, boshlanish vaqti, davomiyligi, ranglari */
const RED=[[.74,.03,.2],[.91,.34,.5]],ROSES=[
 [[0,.8,.55],1.12,.2,1,.2,4.2,RED],[[-1.55,.2,.85],.88,1.1,.95,6.4,3,RED],[[1.55,.15,.85],.88,2.3,.95,6.8,3,[[.78,.06,.24],[.94,.44,.57]]],
 [[-1.25,1.12,-.7],.92,.7,.92,7.2,3,[[.68,.02,.16],[.86,.25,.42]]],[[1.25,1.12,-.7],.92,3.9,.92,7.6,3,RED],[[0,1.55,-1.35],.9,2.9,.92,8,3,RED],
 [[0,-.42,1.45],.62,1.7,.42,8.3,2.6,[[.82,.1,.28],[.95,.5,.61]]],
 [[-1.15,.42,-1.95],.84,1.9,.92,7.4,3,[[.78,.06,.24],[.94,.44,.57]]],[[1.15,.4,-1.95],.84,.4,.92,7.8,3,[[.68,.02,.16],[.86,.25,.42]]]];
const buildGuldasta=lines=>{
 let seed=7;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;let lang=0;
 const M={p:[],c:[],n:[],t:[],k:[],col:[],i:[],veil:[],free:{}},P={p:[],c:[],n:[],col:[],g:[],o:[],s:[]},parts={wrap:null},T0=[],DUR=[];
 const vert=(p,c,n,tx,row,lg,ob,kind,u,col,lum)=>{M.p.push(p[0],p[1],p[2]);M.c.push(c[0],c[1],c[2]);M.n.push(n[0],n[1],n[2]);M.t.push(tx,row);M.k.push(lg,ob,kind,u);M.col.push(col[0],col[1],col[2],lum)};
 const lit=(n)=>{const nn=n[1]<0?[-n[0],-n[1],-n[2]]:n,d=nn[0]*-.424+nn[1]*.707+nn[2]*.566;return .45+.95*Math.max(0,(d+.3)/1.3)};
 const PT=[];const pt=(q,p,c,n,col,g,o,s)=>q.push([p,c,n,col,g,o,s]);const qW=[],qD=[],qR=[];
 /* --- atirgullar --- */
 const petals=[];[[0,3,1.2],[.07,3,1.15],[.14,4,1],[.21,4,.98],[.29,5,.85],[.4,5,.82],[.53,5,.78],[.67,5,.76],[.82,5,.73],[1,6,.6]].forEach(([t,n,w],l)=>{for(let i=0;i<n;i++){const a=i/n*TAU+l*.83;petals.push([a,t,w,h1(Math.floor(a*37)+t*91)-.5])}});
 ROSES.forEach(([o,s,spin,bloom,t0,dur,tint],ri)=>{T0.push(t0);DUR.push(dur);
  const y=norm([o[0]*.36,1,o[2]*.3]),z=norm(cross([1,0,0],y)),x=cross(y,z),cs=Math.cos(spin),sn=Math.sin(spin),
   rot=q=>{const X=q[0]*cs+q[2]*sn,ZZ=-q[0]*sn+q[2]*cs;return[X*x[0]+q[1]*y[0]+ZZ*z[0],X*x[1]+q[1]*y[1]+ZZ*z[1],X*x[2]+q[1]*y[2]+ZZ*z[2]]},
   wd=q=>{const r=rot(q);return[r[0]*s+o[0],r[1]*s+o[1],r[2]*s+o[2]]},cb=.08*bloom,C2=[1,.62,.81];
  const color=(t,v,rim)=>{const k=ss(.2,1,t),e=v**2.4,m=ss(mix(.9,.84,t),1,v)*mix(.85,.62,t)*rim;return[0,1,2].map(i=>{const h=mix(tint[0][i],tint[1][i],k);return mix(mix(h*[.62,.35,.55][i],h,e),C2[i],m)})};
  const NU=ri?16:24,NV=ri?14:20;
  petals.forEach(([a0,t,w,j],pi)=>{const Rr=.05+1.19*t**.88,rows=Math.round(9+15*t),L=.42+Rr*.85,b=M.p.length/3,co=Math.max(.12,w*Rr/L);
   const f=(u,v)=>petal(a0,u,v,t,w,bloom,j);
   for(let jv=0;jv<=NV;jv++)for(let iu=0;iu<=NU;iu++){const u=-1+2*iu/NU,v=(jv/NV)**.8,p=f(u,v),n=norm(cross(sub(f(u,v+.03),p),sub(f(u+.03,v),p)));
    vert(wd(p),wd(petal(a0,u,v,t,w,cb,j)),rot(n),u*co,v*rows,(lang+pi)%lines.length,ri,t<.45?0:1,u,color(t,v,.3),1);
    if(iu<NU&&jv<NV){const k=b+jv*(NU+1)+iu;M.i.push(k,k+1,k+NU+1,k+1,k+NU+2,k+NU+1)}}
   const st=ri?.078:.05,rr=.09+1.13*t**.92,rw=Math.max(4,Math.round((ri?.55:.85)*(11+19*t)));let c=0;const Ln=lines[(lang+pi)%lines.length];
   for(let q=0;q<rw;q++){const v=.3+.7*(q+1)/rw,rd=rr*(t<.4?1-(1-v)**2*.4:v),n=Math.max(3,Math.round(2*w*rd/st));
    for(let i=0;i<n;i++){const u=-1+2*(i+.5)/n,p=f(u,v),nn=rot(norm(cross(sub(f(u,v+.03),p),sub(f(u+.03,v),p)))),g=Ln[c++%Ln.length];if(g<0)continue;const l=lit(nn)*mix(.35,1,ss(.3,1,v)),cc=color(t,v,1);
     pt(qR,wd(p),wd(petal(a0,u,v,t,w,cb,j)),nn,cc.map(x=>Math.min(1,x*l*1.15)),g,ri,(ri?.082:.07)*s)}}});
  for(let i=0;i<(ri?34:80);i++){const[a0,t,w,j]=petals[14+(R()*(petals.length-14)|0)],u=(R()-.5)*1.5,v=.72+R()*.25,p=petal(a0,u,v,t,w,bloom,j),n=rot(norm(cross(sub(petal(a0,u,v+.03,t,w,bloom,j),p),sub(petal(a0,u+.03,v,t,w,bloom,j),p))));const q=wd(p),m=n[1]<0?-1:1;for(let k=0;k<3;k++)q[k]+=n[k]*m*.012;pt(qD,q,q,n,[1,1,1],2048,ri,(.03+.05*R())*s)}
  lang+=petals.length});
 /* --- boshqa sirtlar --- */
 const obj=(t0,dur)=>{T0.push(t0);DUR.push(dur);return T0.length-1};
 const add=(G,f,{sp=.055,nu=16,nv=8,rows,cols,mesh=1,sh=(u,v)=>v,step=1}={})=>{
  const nr=(u,v)=>{const p=f(u,v),e=.01;return norm(cross(sub(f(u+e,v),p),sub(f(u,v+e),p)))},cl=k=>[0,1,2].map(i=>mix(G.c[0][i],G.c[1][i],k)),rn=rows||Math.max(2,Math.round(len(sub(f(.5,1),f(.5,0)))/sp));
  if(!G.free)for(let j=0;j<rn;j+=1){const v=(j+.5)/rn;let l=0,q=f(0,v);for(let i=1;i<=16;i++){const p=f(i/16,v);l+=len(sub(p,q));q=p}
   const n=cols||Math.max(3,Math.round(l/sp)),Ln=lines[(lang+j)%lines.length];
   for(let i=j%step;i<n;i+=step){const u=(i+.5)/n,g=Ln[i%Ln.length];if(g<0)continue;const p=f(u,v),nn=nr(u,v),m=lit(nn);pt(G.wrap?qW:qR,p,p,nn,cl(sh(u,v)).map(x=>Math.min(1,x*m)),g,G.o,G.s)}}
  lang+=rn;if(!mesh)return;const b=M.p.length/3,lg=lang%lines.length;
  for(let j=0;j<=nv;j++){let ar=0,pv=f(0,j/nv);for(let i=0;i<=nu;i++){const u=i/nu,v=j/nv,p=f(u,v);ar+=len(sub(p,pv));pv=p;vert(p,p,nr(u,v),ar/sp,v*rn,lg,G.o,G.k,0,cl(sh(u,v)),G.l);
   if(i<nu&&j<nv){const k=b+j*(nu+1)+i;(G.free||(G.wrap?M.veil:M.i)).push(k,k+1,k+nu+1,k+1,k+nu+2,k+nu+1)}}}};
 const wrap=(u,v)=>{const a=u*TAU+Math.PI,f=.5+.5*Math.cos(a),H=3.5-1.75*f**.8,r=(.3+1.9*Math.max(0,v)**(.62+.33*f))*(1+.045*Math.sin(a*16)*v);return[Math.sin(a)*r,W+H*v,Math.cos(a)*r]};
 let G={o:obj(5,3.4),k:5,l:1,s:.062,wrap:1,c:[[.62,.5,.56],[1,.93,.96]]};
 add(G,wrap,{rows:44,cols:120,nu:112,nv:14});add(G,(u,v)=>wrap(u,.97+v*.05),{rows:3,sp:.055,mesh:0,sh:()=>1});
 G={o:obj(6.6,2.6),k:3,l:.55,s:.06,c:[[.85,.72,.78],[.62,.5,.56]]};
 add(G,(u,v)=>{const a=u*TAU+Math.PI,r=(.3+.36*Math.max(0,v)**.8)*(1+.07*Math.sin(a*13)*v);return[Math.sin(a)*r,W-1.75*v,Math.cos(a)*r]},{rows:42,sp:.046,nu:104,nv:12,step:2});
 G={o:obj(7.8,2.6),k:3,l:.85,s:.055,c:[[.86,.74,.8],[1,.93,.96]]};const edge=(u,v)=>Math.abs(v-.5)*2;
 for(const s of[-1,1]){for(const[m,dy,dz]of[[1,0,0],[.72,.1,.1]])add(G,(u,v)=>{const th=u*TAU,q=Math.max(0,Math.sin(th/2)),x=1.5*m*q,wd=.1+.42*q**.8;return[s*(x+(v-.5)*.1*q),W-.34*m*Math.sin(th)*(.3+.7*q)+(v-.5)*wd+(.14+dy)*x+.025*Math.sin(v*9+u*4)*(1-q),Z+.05+dz*q+(v-.5)*.3*q+(th>Math.PI?-.06:.1)*q+.03*Math.sin(v*12)*(1-q)]},{sp:.05,nu:56,nv:10,rows:10,sh:edge,step:2});
  add(G,(u,v)=>[s*(.05+.8*Math.max(0,u)**1.35)+(v-.5)*(.16+.2*u),W-.05-2*u+.05*Math.sin(u*7)-(v-.5)*.2*s*u*(u>.9?1.4:1),Z+.12+.4*u+.05*Math.sin(u*9+s)+.04*Math.cos(v*6)],{sp:.043,rows:7,nu:30,nv:6,sh:edge})}
 add(G,(u,v)=>{const a=u*TAU,b=(v-.5)*Math.PI;return[Math.sin(a)*Math.cos(b)*.2,W+Math.sin(b)*.21*(1+.06*Math.sin(a*9)),Z+.14+Math.cos(a)*Math.cos(b)*.17]},{sp:.05,sh:()=>1,nu:18,nv:12});
 G={o:obj(5.4,3.6),k:2,l:1,s:.058,c:[[.07,.19,.09],[.24,.38,.2]]};
 const tube=(a,b,r)=>add(G,(u,v)=>{const q=u*TAU,k=v*v*.4+v*.6;return[a[0]+(b[0]-a[0])*k+Math.sin(q)*r,a[1]+(b[1]-a[1])*v,a[2]+(b[2]-a[2])*k+Math.cos(q)*r]},{sp:.07,nu:7,nv:8,sh:(u,v)=>.2+.4*v,step:2});
 for(const[o,s]of ROSES)tube([o[0]*.06,W,o[2]*.06],[o[0]*.92,o[1]-.36*s,o[2]*.92],.05);
 const leafy=(p,d,l,w)=>{d=norm(d);const sd=norm(cross(d,[R()-.5,1.2,R()-.5])),n=cross(sd,d),cu=.25+R()*.35,ph=R()*6;
  add(G,(u,v)=>{const x=(u-.5)*2,h=w*Math.max(0,Math.sin(Math.PI*Math.min(.999,Math.max(0,v)*.985+.01)**.72))**.85*x,k=Math.abs(x)*.64*w-cu*l*v*v+.018*Math.sin(v*16+ph)*Math.abs(x);return[p[0]+d[0]*l*v+sd[0]*h+n[0]*k,p[1]+d[1]*l*v+sd[1]*h+n[1]*k,p[2]+d[2]*l*v+sd[2]*h+n[2]*k]},{sp:.05,nu:8,nv:9,step:3,sh:(u,v)=>{const x=Math.abs(u-.5)*2;return x<.1?1:.18+.5*x+.16*Math.sin((v*9-x*2)*4)}})};
 for(let i=0;i<18;i++){const a=(i+.5)/18*TAU,f=.5+.5*Math.cos(a),top=1.45-1.95*f,rr=2.15,e=[Math.sin(a)*rr,top,Math.cos(a)*rr*.95],o=[Math.sin(a),0,Math.cos(a)],tg=[Math.cos(a),0,-Math.sin(a)];
  tube([e[0]*.08,W,e[2]*.08],[e[0]*.94,e[1]-.1,e[2]*.94],.026);
  for(let j=0;j<5;j++){const v=.5+j*.122,k=v*v*.4+v*.6,sd=j===4?0:j%2?1:-1;leafy([e[0]*k,W+(e[1]-W)*v,e[2]*k],[0,1,2].map(q=>o[q]*.75+tg[q]*sd*.8+(q===1?.55:0)),.42+R()*.2,.13+R()*.05)}}
 G={o:obj(8.2,2.6),k:3,l:1.05,s:.042,c:[[.86,.72,.2],[.95,.93,.9]]};
 for(let i=0;i<30;i++){const a=i/30*TAU+R()*.15,f=.5+.5*Math.cos(a),r=1.95+R()*.6,x=Math.sin(a)*r,z=Math.cos(a)*r*.95,y=1.55-1.7*f+R()*.45;if(f>.66)continue;
  for(let j=0;j<5;j++){const c=[x+(R()-.5)*.42,y+(R()-.3)*.34,z+(R()-.5)*.42],q=.075+R()*.04,n=norm([Math.sin(a)*.7+(R()-.5)*.8,.5+R()*.6,Math.cos(a)*.35+.4+(R()-.5)*.5]),e=norm(cross(n,[.3,1,.2])),k=cross(n,e),ph=R()*6;
   add(G,(u,v)=>{const A=u*TAU,l=Math.abs(Math.cos(A*2.5+ph)),rr=q*v*(.5+.5*l**.55),h=q*(.35*v*v+.12*l*v);return[0,1,2].map(i=>c[i]+e[i]*Math.cos(A)*rr+k[i]*Math.sin(A)*rr+n[i]*h)},{sp:.05,nu:25,nv:3,sh:(u,v)=>Math.min(1,v*1.6)})}}
 const nStatic=M.p.length/3;
 /* --- uchuvchilar: gulbarg, kapalak --- */
 const free=(name,G)=>{G.free=M.free[name]=[];G.o=15;return G};
 G=free('petal',{k:1,l:.9,c:[[.72,.05,.2],[.92,.38,.52]]});add(G,(u,v)=>{const x=(u-.5)*2,w=Math.max(0,Math.sin(Math.max(0,v)**.75*Math.PI))*.2+.015;return[x*w,(v-.5)*.5,.12*x*x+.32*(v-.5)*(v-.5)]},{sp:.046,nu:12,nv:12});
 G=free('wing',{k:4,l:1,c:[[.34,.05,.36],[.93,.5,.78]]});for(const[a0,a1,q,z]of[[-.15,1.25,.62,.02],[-1.25,-.05,.44,-.03]])add(G,(u,v)=>{const a=a0+(a1-a0)*u,l=q*v*(.62+.38*Math.sin(Math.PI*Math.min(1,u*.9+.12)))*(1+.04*Math.sin(u*22));return[Math.cos(a)*l+.02,.05*v*v+z*.4,-Math.sin(a)*l]},{sp:.05,nu:18,nv:8,sh:(u,v)=>v>.88?.05:.25+.75*v});
 G=free('body',{k:4,l:.8,c:[[.16,.05,.1],[.3,.1,.18]]});add(G,(u,v)=>{const a=u*TAU,q=.03*Math.max(0,Math.sin(Math.PI*Math.min(.98,Math.max(0,v)+.02)))**.6;return[Math.cos(a)*q,Math.sin(a)*q,(v-.5)*.46]},{sp:.05,nu:8,nv:8});
 for(const k of[-1,1])add(G,(u,v)=>[k*(.01+.13*v)+u*.008,.1*v,-.2-.17*v],{sp:.06,nu:1,nv:4});
 return{M,T0,DUR,nStatic,nWrap:qW.length,nIdle:qW.length+qD.length,pts:[...qW,...qD,...qR]}};
if(typeof module!=='undefined')module.exports={buildGuldasta,ROSES};
