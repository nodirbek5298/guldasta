/* Gullarni hisoblash: alohida oqimda (worker) ishlaydi, sahifa qotmaydi. */
const prepareGuldasta=lines=>{const g=buildGuldasta(lines),M=g.M,nv=M.p.length/3;const q=a=>{const o=new Int16Array(st*4);for(let i=0;i<st;i++)for(let j=0;j<3;j++)o[i*4+j]=Math.max(-32767,Math.min(32767,Math.round(a[i*3+j]/6*32767)));return o};
 const st=g.nStatic,n8=new Int8Array(nv*4),k8=new Uint8Array(nv*4),c8=new Uint8Array(nv*4),t=new Float32Array(M.t);
 for(let i=0;i<nv;i++){for(let j=0;j<3;j++){n8[i*4+j]=Math.round(M.n[i*3+j]*127);c8[i*4+j]=Math.round(Math.min(1,M.col[i*4+j])*255);k8[i*4+j]=M.k[i*4+j]}c8[i*4+3]=M.col[i*4+3]*200;k8[i*4+3]=Math.round((M.k[i*4+3]*.5+.5)*255)}
 /* bir xil turdagi uchburchaklar guruhlanadi */
 const by=new Map(),I=M.i;for(let i=0;i<I.length;i+=3){const a=I[i],kk=M.k[a*4+2],lm=Math.round(M.col[a*4+3]*100),key=kk*1000+lm;let g=by.get(key);if(!g)by.set(key,g={k:kk,l:lm/100,x:[]});g.x.push(I[i],I[i+1],I[i+2])}
 const idx=new Uint32Array(I.length+M.veil.length),groups=[];let io=0;for(const g of by.values()){groups.push({k:g.k,l:g.l,o:io,n:g.x.length});idx.set(g.x,io);io+=g.x.length}
 const veil={o:io,n:M.veil.length};idx.set(M.veil,io);
 /* uchuvchi gulbarg va kapalaklar alohida, kichik buferda */
 const free={pos:new Float32Array(M.p.slice(st*3)),n8:n8.slice(st*4),k8:k8.slice(st*4),c8:c8.slice(st*4),t:t.slice(st*2),idx:{}};for(const k in M.free)free.idx[k]=Uint16Array.from(M.free[k],x=>x-st);
 const N=g.pts.length,pp=new Int16Array(N*4),pc=new Int16Array(N*4),pn=new Int8Array(N*4),pk=new Uint8Array(N*4),pg=new Float32Array(N*3);
 g.pts.forEach((a,i)=>{for(let j=0;j<3;j++){pp[i*4+j]=a[0][j]/6*32767;pc[i*4+j]=a[1][j]/6*32767;pn[i*4+j]=a[2][j]*127;pk[i*4+j]=a[3][j]*255}pg[i*3]=a[4];pg[i*3+1]=a[5];pg[i*3+2]=a[6]});
 const mt=new Int16Array(150*4),mg=new Float32Array(150*3);for(let i=0;i<150;i++){const a=Math.random()*TAU,r=1.2+Math.random()*3.4;mt.set([Math.sin(a)*r/6*32767,(-3.6+Math.random()*6.6)/6*32767,Math.cos(a)*r/6*32767,0],i*4);mg.set([4096,0,.17],i*3)}
 const tm=new Float32Array(32);g.T0.forEach((x,i)=>{tm[i*2]=x;tm[i*2+1]=g.DUR[i]});tm[30]=0;tm[31]=1;
 return{st,q6:q(M.p),c6:q(M.c),n8:n8.slice(0,st*4),k8:k8.slice(0,st*4),c8:c8.slice(0,st*4),t:t.slice(0,st*2),idx,groups,veil,free,N,pp,pc,pn,pk,pg,mt,mg,tm,nWrap:g.nWrap,nIdle:g.nIdle}};

if(typeof WorkerGlobalScope!=='undefined'){importScripts('geom.js');onmessage=e=>{const D=prepareGuldasta(e.data),b=[],w=o=>{for(const k in o){const v=o[k];if(ArrayBuffer.isView(v))b.push(v.buffer);else if(v&&typeof v==='object')w(v)}};w(D);postMessage(D,b)}}
