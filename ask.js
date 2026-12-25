/* Yakuniy savol. Matnlarni shu yerda o‘zgartiring */
const ASK={
 savol:'Men bilan uchrashuvga chiqasanmi?',
 ha:'Ha',
 yoq:['Yo‘q','Rostdanmi?','Yana bir o‘ylab ko‘r','Gullar xafa bo‘ladi','Tutolmaysan','Mayli, ha'],
 rahmat:'Bilardim!',
 davomi:'Endi joy va vaqtni birga tanlaymiz.',
 /* Telegram username (@ belgisisiz). Yozilsa, “Ha”dan keyin sizga xabar yuborish tugmasi chiqadi */
 telegram:'',
 xabar:'Ha, uchrashuvga chiqaman ♥'
};
const Ask=(()=>{
 const st=document.createElement('style');st.textContent=`
#ask{position:fixed;left:50%;bottom:72px;width:min(90vw,410px);padding:20px 20px 18px;border-radius:6px;background:linear-gradient(170deg,#fffaf4,#fbe6e4);color:#8d1140;text-align:center;box-shadow:0 18px 44px #000b,0 0 44px #ff2d8f55;transform:translateX(-50%) rotate(-.8deg);transition:opacity .5s,transform .8s cubic-bezier(.2,1.2,.4,1)}
#ask.gone{transform:translateX(-50%) translateY(70px) rotate(4deg) scale(.9)}
#ask p{margin:0 0 16px;font:clamp(22px,6.3vw,28px)/1.35 Pacifico,"Snell Roundhand",cursive}
#ask small{display:block;margin:-8px 0 14px;font:15px/1.45 "JetBrains Mono",ui-monospace,monospace;color:#8f3f5e}
#ask div{display:flex;justify-content:center;align-items:center;gap:14px;min-height:52px}
#ask button,#ask a,#noB{min-height:48px;padding:0 26px;border-radius:26px;font:600 17px "JetBrains Mono",ui-monospace,monospace;display:inline-grid;place-items:center;text-decoration:none;white-space:nowrap}
#yesB,#ask a{background:#c9184f;color:#fff;box-shadow:0 6px 18px #c9184f66;transition:transform .35s cubic-bezier(.2,1.6,.4,1)}
#noB{background:#fff;color:#8d1140;border:1.5px solid #e3a9bb;touch-action:none}
#noB.run{position:fixed;left:0;top:0;z-index:9;box-shadow:0 8px 22px #0007;transition:transform .32s cubic-bezier(.2,1.3,.4,1)}
.hrt{position:fixed;bottom:-40px;pointer-events:none;color:#ff5c9d;text-shadow:0 0 14px #ff2d8f;animation:hrt 3.6s ease-out forwards}
@keyframes hrt{0%{transform:none;opacity:0}12%{opacity:1}100%{transform:translate(var(--x),-105vh) rotate(var(--r));opacity:0}}`;document.head.append(st);
 const box=document.createElement('div');box.id='ask';box.className='gone';box.setAttribute('role','dialog');box.setAttribute('aria-label',ASK.savol);document.body.append(box);
 let yes=0,n=0,tm=0,noB;const api={onyes:null};
 const el=(t,x,id)=>{const e=document.createElement(t);e.textContent=x;if(id)e.id=id;return e};
 const hearts=()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;for(let i=0;i<26;i++)setTimeout(()=>{const h=el('span','♥');h.className='hrt';h.style.cssText=`left:${Math.random()*96}%;font-size:${16+Math.random()*30}px;--x:${(Math.random()-.5)*120}px;--r:${(Math.random()-.5)*90}deg`;document.body.append(h);setTimeout(()=>h.remove(),3700)},i*70)};
 const say=()=>{if(yes)return;yes=1;noB&&noB.remove();draw();hearts();try{navigator.vibrate&&navigator.vibrate([20,60,20])}catch(e){}api.onyes&&api.onyes()};
 const dodge=e=>{e.preventDefault();e.stopPropagation();if(performance.now()-tm<220)return;tm=performance.now();if(++n>=ASK.yoq.length-1&&noB.dataset.last)return void setTimeout(say,120);
  noB.textContent=ASK.yoq[Math.min(n,ASK.yoq.length-1)];const y=document.getElementById('yesB');y.style.transform=`scale(${1+Math.min(n,5)*.07})`;
  const r0=noB.getBoundingClientRect();if(!noB.classList.contains('run')){noB.classList.add('run');document.body.append(noB);noB.style.transition='none';noB.style.transform=`translate(${r0.left}px,${r0.top}px)`;noB.offsetWidth;noB.style.transition=''}
  if(n>=ASK.yoq.length-1){/* oxirida yugurishdan charchab, “ha”ga aylanadi */noB.dataset.last=1;const b=box.getBoundingClientRect();noB.style.transform=`translate(${b.left+b.width/2-noB.offsetWidth/2}px,${b.top-64}px)`;return}
  const w=noB.offsetWidth,h=noB.offsetHeight,b=box.getBoundingClientRect();let x,yy,k=0;do{x=12+Math.random()*(innerWidth-w-24);yy=70+Math.random()*(b.top-h-90);k++}while(k<20&&Math.hypot(x-r0.left,yy-r0.top)<130);noB.style.transform=`translate(${x}px,${Math.max(16,yy)}px)`};
 const draw=()=>{box.textContent='';const p=el('p',yes?ASK.rahmat+' ♥':(api.name?api.name+', ':'')+ASK.savol.charAt(0).toLowerCase()+ASK.savol.slice(1)),d=el('div','');box.append(p);
  if(yes){box.append(el('small',ASK.davomi));if(ASK.telegram){const a=el('a','Javobimni yuborish');a.href='https://t.me/'+encodeURIComponent(ASK.telegram)+'?text='+encodeURIComponent(ASK.xabar);a.target='_blank';a.rel='noopener';d.append(a);box.append(d)}return}
  const y=el('button',ASK.ha,'yesB');y.onclick=say;n=0;noB=el('button',ASK.yoq[0],'noB');noB.addEventListener('pointerdown',dodge);noB.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!noB.dataset.last)dodge(e)});noB.addEventListener('click',e=>{if(e.detail===0)dodge(e)});d.append(y,noB);box.append(d)};
 let t=0;api.show=ms=>{clearTimeout(t);t=setTimeout(()=>{draw();box.classList.remove('gone');const e=document.getElementById('end');e&&e.classList.add('gone')},ms)};
 api.hide=()=>{clearTimeout(t);box.classList.add('gone');if(noB&&noB.classList.contains('run'))noB.remove()};api.yes=()=>yes;return api})();
