/* Guldastaning three.js dvigateli. Yig‘ish: three/README.md */
import {WebGLRenderer,Scene,PerspectiveCamera,BufferGeometry,InstancedBufferGeometry,BufferAttribute,InstancedBufferAttribute,Mesh,InstancedMesh,Points,RawShaderMaterial,CanvasTexture,Matrix4,GLSL3,DoubleSide,CustomBlending,OneFactor,OneMinusSrcAlphaFactor,RedFormat,NoColorSpace,LinearMipmapLinearFilter,RepeatWrapping,ClampToEdgeWrapping,DynamicDrawUsage} from 'three';
const VM=`precision highp float;precision highp int;
in vec3 aP;in vec3 aC;in vec3 aN;in vec2 aT;in vec4 aK;in vec4 aCol;in vec3 aL;
uniform mat4 modelMatrix,viewMatrix,projectionMatrix;uniform float uT,uMo;uniform vec2 uTm[16];
#ifdef FREE
in mat4 instanceMatrix;in float aDim;
#endif
out vec3 vC;out vec3 vN;out vec3 vW;out vec3 vL;out vec4 vT;out float vA;
void main(){
#ifdef FREE
 vA=1.;mat4 m=modelMatrix*instanceMatrix;vec4 w=m*vec4(aP,1);vN=mat3(m)*aN;vC=aCol.rgb*aDim;vL=vec3(.85,.8,.8);
#else
 vec2 tm=uTm[int(aK.y+.5)];float k=clamp((uT-tm.x)/tm.y,0.,1.),bl=smoothstep(tm.x+tm.y*.35,tm.x+tm.y*1.35,uT);
 vA=smoothstep(.55,1.,k)*(1.-smoothstep(0.,.25,uMo));vec4 w=modelMatrix*vec4(mix(aC,aP,bl)*6.,1);vN=mat3(modelMatrix)*aN;vC=aCol.rgb;vL=aL;
#endif
 vW=w.xyz;vT=vec4(aT.x,aT.y,aK.x,aK.w);gl_Position=vA<=0.?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*w;}`;
const FMsrc=veil=>`precision highp float;precision highp int;
in vec3 vC;in vec3 vN;in vec3 vW;in vec3 vL;in vec4 vT;in float vA;uniform vec3 cameraPosition;uniform sampler2D uTx;uniform float uNL,uLum;uniform int uKind;out vec4 o;
const vec3 L=vec3(-.424,.707,.566);
void main(){vec3 N=normalize(vN),E=normalize(cameraPosition-vW);bool bk=dot(N,E)<0.;if(bk)N=-N;float nv=max(0.,dot(N,E));
${veil?`float fo=abs(dot(N,L));float a=(.09+.36*pow(1.-nv,2.)+.12*fo)*vA;o=vec4(vec3(1.,.87,.92)*(.35+.6*fo)*a,a);}`:`
 if(vA<.999&&fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))))>=vA)discard;
 int kd=uKind;bool rose=kd<2;bool leaf=kd==2;bool white=kd==3;
 float row=floor(vT.y),fy=vT.y-row;bool fl=kd==0;if(fl)fy=1.-fy;float x=rose?vT.x*(row+.5):vT.x;
 vec2 g=vec2((rose?vT.x*vT.y:vT.x)/32.,vT.y/uNL);
 float w=textureGrad(uTx,vec2(x/32.,(mod(floor(vT.z+.5),uNL)+fy)/uNL),dFdx(g)*.75,dFdy(g)*.75).r;
 vec3 alb=vC*vC*(vC*.3+.7);
 if(rose){float ve=.5+.5*sin(vT.w*40.+sin(vT.y*.7)*1.2);alb*=.9+.14*ve;if(bk)alb=mix(alb,vec3(dot(alb,vec3(.4)))+alb*.6,.22);}
 float sh=vL.x,ao=bk?vL.z:vL.y;ao=ao*.85+.15*sqrt(ao);float nl=dot(N,L),d=max(0.,nl);
 vec3 tx=rose?mix(alb*2.2+.04,vec3(1.,.62,.72),.3):leaf?alb*2.6+.02:alb*vec3(.42,.2,.28);
 alb=mix(alb,tx,clamp(w*1.25,0.,1.)*(rose?.46:.4));
 vec3 key=vec3(3.1,2.9,2.75),amb=mix(vec3(.30,.13,.22),vec3(.95,.72,.88),N.y*.5+.5);
 float wr=max(0.,(nl+.5)/1.5),fr=pow(1.-nv,4.),ho=max(0.,dot(N,normalize(L+E)));
 vec3 q=alb*(key*d*sh+amb*ao);
 if(rose||kd==4){q+=alb*vec3(1.35,.55,.75)*(wr*wr*.62*mix(.35,1.,sh)+max(0.,-nl)*.85*mix(.2,1.,sh))*mix(.4,1.,ao);q+=(alb*.9+vec3(.06,.03,.045))*fr*1.1*ao+vec3(1.,.8,.88)*pow(ho,18.)*.08*sh;}
 else if(leaf){q+=alb*vec3(1.5,1.6,.4)*max(0.,-nl)*.8*sh+vec3(.9,1.,.95)*(pow(ho,38.)*.22*sh+fr*.10*ao);}
 else{q+=alb*wr*.3*mix(.3,1.,sh)+vec3(1.,.95,.97)*(pow(ho,30.)*.3*sh+fr*.12*ao);}
 vec3 bl=normalize(vec3(-L.x*.6+E.x*-.5,.25,-.5*E.z+-.3));q+=alb*vec3(1.6,.35,1.)*pow(max(0.,dot(N,bl)),2.)*.7*ao;
 q*=uLum;q=clamp(q*(2.51*q+.03)/(q*(2.43*q+.59)+.14),0.,1.);o=vec4(pow(q,vec3(.4545)),1.);}`}`;
const VPt=`precision highp float;precision highp int;
in vec3 aP;in vec3 aC;in vec3 aN;in vec4 aCol;in vec3 aG;in vec4 aH;
uniform mat4 viewMatrix,projectionMatrix;uniform float uT,uMo,uCl,uKick,uPx,uBeat,uMote;uniform vec2 uTm[16];
out vec4 vC;flat out vec2 vG;out float vS;
float h(float n){return fract(sin(n*12.9898)*43758.5453);}
void main(){float id=float(gl_VertexID),r=h(id*.0137+.3),r2=h(id*.0291+1.7),r3=h(id*.0173+5.1);int ob=int(aG.y+.5);vec2 tm=uTm[ob];
 float k0=clamp((uT-tm.x)/tm.y,0.,1.),k=clamp(k0*1.7-r*.7,0.,1.),ke=1.-pow(1.-k,3.);vec3 wp=mix(aC,aP,smoothstep(tm.x+tm.y*.35,tm.x+tm.y*1.35,uT))*6.;
 float an=r2*6.2832+(1.-ke)*2.6+uCl*.1,ra=1.6+5.*r3;wp=mix(wp+vec3(cos(an)*ra,(r-.5)*8.,sin(an)*ra),wp,ke);
 float al=smoothstep(0.,.35,k),sz=aG.z,gl=aG.x;bool drop=gl>2000.;bool wrap=ob==9;
 float pr=smoothstep(tm.x+tm.y*.95,tm.x+tm.y*1.55,uT)*(1.-min(1.,uMo*6.))*(1.-min(1.,uKick*2.4));
 if(!drop)al*=1.-pr*(wrap?.45:1.);else{al*=1.-uMo;}
 vec3 nn=aN;wp+=nn*uKick*(.15+r2*.6);vec3 c=aCol.rgb;
 if(uMote>.5){wp=aP*6.+.45*vec3(sin(uCl*.5+r*40.),sin(uCl*.37+r2*40.),cos(uCl*.43+r3*40.));al=pow(.5+.5*sin(uCl*(1.+r2*1.6)+r*50.),3.)*uMote*(1.-uMo);al*=smoothstep(9.5,12.5,uT);}
 vec4 vp=viewMatrix*vec4(wp,1);
 if(uMo>0.&&uMote<.5&&!drop){float m=clamp(uMo*1.6-r2*.6,0.,1.);m=m*m*(3.-2.*m);float ar=sin(m*3.1416);vec3 tp=aH.xyz;if(aH.w>.5)tp.xy*=uBeat;else tp.xy+=vec2(sin(uCl*.3+r*9.),cos(uCl*.25+r3*9.))*.25;
  vp.xyz=mix(vp.xyz,tp,m)+vec3(cos(r*6.28+m*3.),sin(r*6.28+m*3.),r3)*ar*1.3;
  c=mix(c,aH.w>1.5?mix(vec3(.95,.1,.5),vec3(1.,.62,.82),r):aH.w>.5?vec3(1.,.95,.98):vec3(.75,.2,.5),m);al=mix(al,aH.w>.5?1.:.16,m);sz=mix(sz,aH.w>1.5?.1:aH.w>.5?.07:.06,m);}
 gl_Position=projectionMatrix*vp;gl_Position.z-=.02*gl_Position.w/max(1.,-vp.z);float ps=sz*uPx/max(.1,-vp.z);if(drop)ps*=k;gl_PointSize=clamp(ps,1.5,120.);
 if(al<.01)gl_Position=vec4(2.,2.,2.,1.);vS=mix(1.45,1.05,smoothstep(5.,18.,ps));vC=vec4(c,al);vG=vec2(mod(gl,32.),floor(gl/32.));}`;
const FPt=`precision highp float;in vec4 vC;flat in vec2 vG;in float vS;uniform sampler2D uTx;out vec4 o;
void main(){vec2 pc=gl_PointCoord;
 if(vG.y>90.){float l=length(pc*2.-1.),g=pow(max(0.,1.-l),3.)*.8+smoothstep(.2,.06,l);o=vec4(vec3(1.,.8,.5)*g*vC.a,g*vC.a*.4);return;}
 if(vG.y>40.){vec2 d=pc*2.-1.;float r=dot(d,d);if(r>1.)discard;float ed=smoothstep(1.,.8,r),hi=smoothstep(.22,.08,length(d-vec2(-.36,-.42))),lo=smoothstep(.15,.9,r)*max(0.,d.y*.8+d.x*.5),dk=smoothstep(.45,.95,r)*max(0.,-d.y*.6-d.x*.4);
  o=vec4((vec3(1.)*hi+vec3(1.,.72,.84)*lo*.45)*ed*vC.a,clamp(hi+lo*.45+dk*.5,0.,1.)*ed*vC.a);return;}
 float a=min(1.,texture(uTx,(vG+pc)/32.).r*vS)*vC.a;if(a<.02)discard;o=vec4(min(vC.rgb*1.1,1.)*a,a);}`;
const VF=`precision highp float;in vec3 d;in vec2 q;uniform float t,as,px;uniform mat4 projectionMatrix;out vec4 c;
float h(float n){return fract(sin(n*91.7)*43758.5);}
void main(){float x=t/3.4+q.x/7.,l=fract(x),n=floor(x)*7.+q.x,hh=4.4;vec3 o=vec3((h(n)-.5)*2.*hh*min(as,1.5)*.85,hh*(.1+.8*h(n+.5)),-14.);
 float e=1.-exp(-5.*l);o+=d*(.75+.6*h(n+.2))*min(1.,as*1.5)*e;o.y-=1.1*l*l;gl_Position=projectionMatrix*vec4(o,1);float a=pow(1.-l,1.6)*smoothstep(0.,.03,l)*(.6+.4*sin(t*22.+q.y*60.));gl_PointSize=px*(.7+.8*q.y)*(1.-.5*l);
 float k=h(n+.7);c=vec4(mix(k<.4?vec3(1.,.35,.62):k<.7?vec3(1.,.78,.42):vec3(.95,.6,1.),vec3(1),q.y*.4),a);}`;
const FF=`precision highp float;in vec4 c;out vec4 o;void main(){float g=smoothstep(1.,.1,length(gl_PointCoord*2.-1.))*c.a;o=vec4(c.rgb*g,g*.5);}`;

export const create=({stage,D,atlas,strip,FLY,BF,calm,low,nLang,onlost})=>{
 const canvas=document.createElement('canvas');stage.textContent='';stage.append(canvas);
 const R=new WebGLRenderer({canvas,alpha:true,antialias:!low,stencil:false,powerPreference:'high-performance'});R.setClearColor(0,0);R.info.autoReset=true;
 canvas.addEventListener('webglcontextlost',()=>onlost());
 const scene=new Scene(),cam=new PerspectiveCamera(34.95,1,.5,60);scene.matrixWorldAutoUpdate=cam.matrixWorldAutoUpdate=false;
 const tex=(c,w)=>{const t=new CanvasTexture(c);t.format=RedFormat;t.colorSpace=NoColorSpace;t.flipY=false;t.minFilter=LinearMipmapLinearFilter;t.wrapS=w?RepeatWrapping:ClampToEdgeWrapping;return t},tA=tex(atlas,0),tS=tex(strip,1);
 const u={uT:{value:0},uMo:{value:0},uTm:{value:D.tm},uCl:{value:0},uKick:{value:0},uPx:{value:1},uBeat:{value:1},t:{value:0},as:{value:1},px:{value:9}};
 const mat=(v,f,own,o={})=>new RawShaderMaterial({glslVersion:GLSL3,vertexShader:v,fragmentShader:f,uniforms:{...u,...own},side:DoubleSide,forceSinglePass:true,...o});
 const glass={transparent:true,depthWrite:false,blending:CustomBlending,blendSrc:OneFactor,blendDst:OneMinusSrcAlphaFactor};
 const A=(a,n,no)=>new BufferAttribute(a,n,no),put=(o,order)=>{o.frustumCulled=false;o.renderOrder=order||0;o.matrixAutoUpdate=false;scene.add(o);return o};
 const geo=(at,G=BufferGeometry)=>{const g=new G();for(const k in at)g.setAttribute(k,at[k]);return g};
 /* guldasta */
 const mesh=(k,l,defines={})=>mat(VM,FMsrc(0),{uTx:{value:tS},uNL:{value:nLang},uKind:{value:k},uLum:{value:l}},{defines});
 const at={aP:A(D.q6,4,true),aC:A(D.c6,4,true),aN:A(D.n8,4,true),aT:A(D.t,2),aK:A(D.k8,4),aCol:A(D.c8,4,true),aL:A(D.l8,4,true)},ix=A(D.idx,1);
 const gB=geo(at),gV=geo(at);gB.setIndex(ix);gV.setIndex(ix);D.groups.forEach((g,i)=>gB.addGroup(g.o,g.n,i));gV.setDrawRange(D.veil.o,D.veil.n);
 const bouquet=put(new Mesh(gB,D.groups.map(g=>mesh(g.k,g.l*.62)))),veil=put(new Mesh(gV,mat(VM,FMsrc(1),{},glass)),1);
 /* gulbarglar va kapalaklar: har turi bitta chizishda */
 const F=D.free,fa={aP:A(F.pos,3),aN:A(F.n8,4,true),aT:A(F.t,2),aK:A(F.k8,4),aCol:A(F.c8,4,true)};
 const many=(name,n,k,l,dim)=>{const g=geo(fa,InstancedBufferGeometry);g.setIndex(A(F.idx[name],1));g.instanceCount=n;g.setAttribute('aDim',new InstancedBufferAttribute(Float32Array.from({length:n},(_,i)=>dim?dim(i):1),1));const m=put(new InstancedMesh(g,mesh(k,l,{FREE:1}),n));m.instanceMatrix.setUsage(DynamicDrawUsage);return m};
 const petals=many('petal',FLY.length,1,.55,i=>.6+.4*Math.min(1,FLY[i].s)),bodies=many('body',BF.length,4,.7),wings=many('wing',BF.length*2,4,.7);
 /* harflar, uchqunlar, mushak */
 const letters=mat(VPt,FPt,{uTx:{value:tA},uMote:{value:0}},glass),aH=A(new Float32Array(D.N*4),4);aH.setUsage(DynamicDrawUsage);
 const gP=geo({aP:A(D.pp,4,true),aC:A(D.pc,4,true),aN:A(D.pn,4,true),aCol:A(D.pk,4,true),aG:A(D.pg,3),aH}),words=put(new Points(gP,letters),2);
 const m4=A(D.mt,4,true),gM=geo({aP:m4,aC:m4,aN:A(new Int8Array(600),4,true),aCol:A(new Uint8Array(600),4,true),aG:A(D.mg,3),aH:A(new Float32Array(600),4)});gM.setDrawRange(0,150);
 const motes=put(new Points(gM,mat(VPt,FPt,{uTx:{value:tA},uMote:{value:1}},glass)),3);
 const fd=[],fq=[];for(let b=0;b<7;b++)for(let i=0;i<120;i++){const a=Math.random()*Math.PI*2;if(b%2){const c=Math.sin(a),k=.9+Math.random()*.12;fd.push(c*c*c*k,(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/16*k,0)}else{const z=Math.random()*2-1,h=Math.sqrt(1-z*z)*(.75+Math.random()*.3);fd.push(Math.cos(a)*h,Math.sin(a)*h,z)}fq.push(b,Math.random())}
 const gF=geo({d:A(new Float32Array(fd),3),q:A(new Float32Array(fq),2)});gF.setDrawRange(0,840);const fire=put(new Points(gF,mat(VF,FF,{},{...glass,blendDst:OneFactor,depthTest:false})),4);
 let pr=1,W=1,H=1;const a=new Matrix4(),b=new Matrix4(),c=new Matrix4(),rot=(m,x,y,z)=>(x&&m.multiply(c.makeRotationX(x)),y&&m.multiply(c.makeRotationY(y)),z&&m.multiply(c.makeRotationZ(z)),m),ss=(p,q,x)=>{x=Math.min(1,Math.max(0,(x-p)/(q-p)));return x*x*(3-2*x)},mir=new Matrix4().makeScale(-1,1,1),sc=new Matrix4();
 return{lose:()=>R.forceContextLoss(),info:R.info,retex(){tA.needsUpdate=tS.needsUpdate=true},retarget(t){aH.array.set(t);aH.needsUpdate=true},
 size(w,h,d){W=w;H=h;pr=d;R.setPixelRatio(d);R.setSize(w,h,false)},
 draw({T,mo,clock,kick,fall,fwT,P,V}){
  cam.projectionMatrix.fromArray(P);cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();cam.matrixWorldInverse.fromArray(V);cam.matrixWorld.copy(cam.matrixWorldInverse).invert();
  u.uT.value=T;u.uMo.value=mo;u.uCl.value=clock;u.uKick.value=kick;u.uPx.value=3.1766*canvas.height/2;u.uBeat.value=1+(calm?0:.035*Math.max(0,Math.sin(clock*4.4))**6);u.t.value=fwT;u.as.value=W/H;u.px.value=9*pr;
  bouquet.visible=mo<.26&&T>2;veil.visible=mo<.26&&T>6;motes.visible=T>9.5&&mo<1;fire.visible=mo>.75&&!calm;gP.setDrawRange(0,T>13&&mo===0&&kick===0?D.nIdle:D.N);
  if(petals.visible=fall>0){FLY.forEach((p,i)=>{const z=p.s*Math.min(1,Math.max(0,fall*1.4-p.a*.06));a.makeTranslation(p.x+Math.sin(clock*.4+p.a)*.5,3.8-((p.y+clock*p.v)%10),p.z).multiply(sc.makeScale(z,z,z));rot(a,0,clock*p.b+p.a);rot(a,clock*p.b*.8+p.a);petals.setMatrixAt(i,a)});petals.instanceMatrix.needsUpdate=true}
  const k=ss(9.5,12.5,T)*(1-Math.min(1,mo*3));if(bodies.visible=wings.visible=k>0){BF.forEach(([q,y,w,ph,s],i)=>{const t=clock*w+ph,z=s*k;a.makeTranslation(Math.sin(t)*q,y+.5*Math.sin(clock*.7+ph*3)+(1-k)*3,Math.cos(t)*q*.8+.3).multiply(sc.makeScale(z,z,z));
    rot(a,0,Math.atan2(-Math.cos(t)*w,Math.sin(t)*.8*w)+.3*Math.sin(clock*.9+ph));rot(a,.42,0,.15*Math.sin(clock*1.3+ph));bodies.setMatrixAt(i,a);
    const f=calm?.5:.35+.85*Math.sin(clock*(11+i*1.7)+ph)*(.55+.45*Math.sin(clock*.8+ph*2));wings.setMatrixAt(i*2,rot(b.copy(a),0,0,f));wings.setMatrixAt(i*2+1,rot(b.copy(a).multiply(mir),0,0,f))});bodies.instanceMatrix.needsUpdate=wings.instanceMatrix.needsUpdate=true}
  R.render(scene,cam)}}};
