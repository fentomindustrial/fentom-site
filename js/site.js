{
const D=document,$=(s,r=D)=>r.querySelector(s),$$=(s,r=D)=>[...r.querySelectorAll(s)],C=window.FENTOM||{};
D.documentElement.classList.add('js');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,go=calm?'auto':'smooth';
/* dados gerais */
$$('[data-cfg]').forEach(e=>{const v=C[e.dataset.cfg];if(v)e.textContent=v});
$$('a[href^="https://wa.me/"]').forEach(a=>{if(C.whatsapp)a.href=a.href.replace(/wa\.me\/\d+/,'wa.me/'+C.whatsapp);a.target='_blank';a.rel='noopener'});
$$('a[href^="mailto:"]').forEach(a=>{if(C.email)a.href='mailto:'+C.email});
/* menu */
const top=$('.top'),bur=$('.burger');
bur?.addEventListener('click',()=>{const o=top.classList.toggle('open');bur.setAttribute('aria-expanded',o);D.body.style.overflow=o?'hidden':''});
$$('.nav button').forEach(b=>b.addEventListener('click',()=>{const li=b.parentElement,o=!li.classList.contains('on');$$('.nav li.on').forEach(x=>{x.classList.remove('on');$('button',x).setAttribute('aria-expanded',false)});li.classList.toggle('on',o);b.setAttribute('aria-expanded',o)}));
D.addEventListener('click',e=>{if(!e.target.closest('.nav'))$$('.nav li.on').forEach(x=>{x.classList.remove('on');$('button',x).setAttribute('aria-expanded',false)})});
D.addEventListener('keydown',e=>{if(e.key==='Escape'){if(top?.classList.contains('open'))bur.click();$$('.nav li.on').forEach(x=>x.classList.remove('on'))}});
/* carrosséis */
const I={p:'<path d="M15 5l-7 7 7 7"/>',n:'<path d="M9 5l7 7-7 7"/>',s:'<path d="M9 5v14M15 5v14"/>',t:'<path d="M8 5l11 7-11 7z"/>'},ic=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;
$$('.car').forEach(c=>{
  const t=$('.trk',c),it=[...t.children];if(it.length<2)return;
  const ctl=D.createElement('div');ctl.className='ctl'+(c.classList.contains('hero')?' in':'');
  const bt=(k,l,f)=>{const b=D.createElement('button');b.type='button';b.innerHTML=ic(k);b.setAttribute('aria-label',l);b.onclick=f;ctl.append(b);return b};
  const x=i=>it[i].offsetLeft-it[0].offsetLeft;
  const cur=()=>{let b=0;it.forEach((_,i)=>{if(Math.abs(x(i)-t.scrollLeft)<Math.abs(x(b)-t.scrollLeft))b=i});return b};
  const to=i=>t.scrollTo({left:x(i),behavior:go});
  const step=d=>{const end=t.scrollLeft+t.clientWidth>=t.scrollWidth-4;let i=cur()+d;if(d>0&&end)i=0;if(i<0)i=it.length-1;to(i)};
  bt('p','Foto anterior',()=>{stop();step(-1)});bt('n','Próxima foto',()=>{stop();step(1)});
  let tm=null,hold=false,pb=null;
  const stop=()=>{clearInterval(tm);tm=null;if(pb){pb.innerHTML=ic('t');pb.setAttribute('aria-label','Retomar passagem automática')}};
  const play=()=>{clearInterval(tm);tm=setInterval(()=>{if(!hold&&!D.hidden)step(1)},+c.dataset.auto||6000);if(pb){pb.innerHTML=ic('s');pb.setAttribute('aria-label','Pausar passagem automática')}};
  if(c.dataset.auto){pb=bt('s','Pausar passagem automática',()=>tm?stop():play());
    c.addEventListener('pointerenter',()=>hold=true);c.addEventListener('pointerleave',()=>hold=false);
    c.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))hold=true});c.addEventListener('focusout',()=>hold=false);
    t.addEventListener('touchstart',stop,{passive:true});
    if(calm)stop();else play()}
  if(c.classList.contains('hero')){const d=D.createElement('div');d.className='dots';it.forEach((_,i)=>{const b=D.createElement('button');b.type='button';b.setAttribute('aria-label','Ir para o destaque '+(i+1));b.onclick=()=>{stop();to(i)};d.append(b)});ctl.append(d);
    const mk=()=>{const n=cur();[...d.children].forEach((b,i)=>i===n?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'))};t.addEventListener('scroll',mk,{passive:true});mk()}
  t.tabIndex=0;t.addEventListener('keydown',e=>{if(e.target!==t)return;if(e.key==='ArrowRight'){e.preventDefault();stop();step(1)}if(e.key==='ArrowLeft'){e.preventDefault();stop();step(-1)}});
  c.append(ctl);
});
/* foto ampliada */
const zs=$$('.zoom');if(zs.length){const d=D.createElement('dialog');d.className='lb';d.innerHTML='<button type="button">Fechar</button><img alt=""><p></p>';D.body.append(d);
  $('button',d).onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d)d.close()});
  zs.forEach(z=>z.addEventListener('click',()=>{const i=$('img',z);$('img',d).src=i.currentSrc||i.src;$('img',d).alt=i.alt;$('p',d).textContent=i.alt;d.showModal()}))}
/* filtro de projetos */
const fl=$('.filt');fl?.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('button',fl).forEach(x=>x.setAttribute('aria-pressed',x===b));$$('.pj').forEach(p=>p.hidden=b.dataset.f!=='todos'&&!p.dataset.t.split(' ').includes(b.dataset.f))});
/* telas da assistência */
const tl=$$('.tela');if(tl.length){let pede='';const show=()=>{const h=pede||window.FENTOM_ANCORA||location.hash.slice(1),id=tl.some(t=>t.id===h)?h:tl[0].id;tl.forEach(t=>t.classList.toggle('on',t.id===id));$$('.tabs a').forEach(a=>a.hash==='#'+id?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))};
  addEventListener('hashchange',()=>{pede='';show()});$$('.tabs a').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();pede=a.hash.slice(1);if(!window.FENTOM_PAGINA)try{history.replaceState(null,'',a.hash)}catch{}show();$('#telas').scrollIntoView({behavior:go})}));show()}
/* simulador de regra */
const sm=$('#sim');if(sm){
  const SE=[['a semente parar de passar','Sensor na linha de plantio'],['o tanque ficar vazio','Boia de nível'],['eu apertar o botão','Botão externo'],['o eixo parar de girar','Sensor indutivo']],
  EN=[['acender a luz vermelha','Luz vermelha','#d62f29','Acesa','Apagada'],['tocar o alarme','Alarme sonoro','#d98a00','Tocando','Em silêncio'],['ligar o motor','Motor','#1c8a4c','Ligado','Parado'],['abrir a válvula','Válvula','#1f6fb8','Aberta','Fechada']];
  let s=0,e=new Set([0,1]),on=false;const a=$('.se',sm),b=$('.en',sm),r=$('.rule',sm),l=$('.leds',sm),g=$('.go',sm);
  const mk=(box,arr,f)=>arr.forEach((v,i)=>{const x=D.createElement('button');x.type='button';x.textContent=v[0];x.onclick=()=>{f(i);draw()};box.append(x)});
  mk(a,SE,i=>{s=i;on=false});mk(b,EN,i=>{e.has(i)?e.size>1&&e.delete(i):e.add(i)});
  g.onclick=()=>{on=!on;draw()};
  const draw=()=>{[...a.children].forEach((x,i)=>x.setAttribute('aria-pressed',i===s));[...b.children].forEach((x,i)=>x.setAttribute('aria-pressed',e.has(i)));
    const q=[...e].sort().map(i=>EN[i][0]);r.innerHTML='';const w=(t,x)=>{const k=D.createElement('i');k.textContent=t;r.append(k,x)};w('SE',' '+SE[s][0]+' ');w('ENTÃO',' '+(q.length>1?q.slice(0,-1).join(', ')+' e '+q.at(-1):q[0])+'.');
    l.innerHTML='';const row=(n,st,c,v)=>{const i=D.createElement('li'),d=D.createElement('span'),m=D.createElement('em');d.className='led';if(st)i.className='act';i.style.setProperty('--c',c);m.textContent=v;i.append(d,n,m);l.append(i)};
    row(SE[s][1],on,'#1a1c1e',on?'Detectou':'Normal');EN.forEach((v,i)=>{const z=on&&e.has(i);row(v[1],z,v[2],z?v[3]:v[4])});
    g.textContent=on?'Voltar ao normal':'Simular no campo';g.setAttribute('aria-pressed',on)};draw()}

/* raio x da placa */
const rx=$('.raio');if(rx){let x=66,y=42,tx=x,ty=y,mao=false,on=false,vivo=false,t0=0;const pl=$('.pl',rx);
  const mv=e=>{const r=pl.getBoundingClientRect();tx=Math.max(4,Math.min(96,(e.clientX-r.left)/r.width*100));ty=Math.max(4,Math.min(96,(e.clientY-r.top)/r.height*100));mao=true;if(!calm){rx.style.setProperty('--ry',(tx-50)/9+'deg');rx.style.setProperty('--rx',(50-ty)/11+'deg')}else{x=tx;y=ty;pinta()}};
  const pinta=()=>{rx.style.setProperty('--x',x+'%');rx.style.setProperty('--y',y+'%')};
  rx.addEventListener('pointermove',mv);rx.addEventListener('pointerdown',mv);rx.addEventListener('pointerleave',()=>{mao=false;rx.style.setProperty('--ry','0deg');rx.style.setProperty('--rx','0deg')});
  const q=t=>{if(!on){vivo=false;return}if(!mao){tx=50+30*Math.sin(t/2600);ty=50+32*Math.sin(t/1900+1)}x+=(tx-x)*(mao?.2:.03);y+=(ty-y)*(mao?.2:.03);pinta();requestAnimationFrame(q)};
  if(!calm){const ro=new IntersectionObserver(e=>{on=e[0].isIntersecting;if(on&&!vivo){vivo=true;requestAnimationFrame(q)}});ro.observe(rx)}else pinta()}
/* partes ligadas à rolagem */
const rol=[];
$$('.pin').forEach(p=>{const f=$$('.quadro figure',p),l=$$('.et li',p),n=f.length,q=$('.quadro',p),li=D.createElement('i');li.className='linha';q.append(li);p.style.setProperty('--n',n);
  const upd=()=>{const r=p.getBoundingClientRect(),h=p.offsetHeight-innerHeight,t=Math.max(0,Math.min(1,(76-r.top)/h))*(n-1);let k=0,lw=-1;f.forEach((e,i)=>{if(!i)return;const w=Math.max(0,Math.min(1,((t-i+1)-.35)/.5));e.style.setProperty('--w',w*100+'%');if(w>0&&w<1)lw=w;if(w>.5)k=i});li.style.opacity=lw<0?0:1;li.style.left=lw*100+'%';l.forEach((e,i)=>e.classList.toggle('on',i===k))};
  l.forEach((e,i)=>{e.tabIndex=0;const g=()=>scrollTo({top:p.getBoundingClientRect().top+scrollY-76+(p.offsetHeight-innerHeight)*Math.min(1,i/(n-1)),behavior:go});e.addEventListener('click',g);e.addEventListener('keydown',v=>{if(v.key==='Enter')g()})});rol.push(upd)});
$$('.trilho').forEach(t=>{const l=[...t.children],im=D.createElement('img');im.alt='';im.className='anda'+(t.dataset.i?' f':'');im.src=t.dataset.i||'img/amp-placa.webp';t.append(im);
  rol.push(()=>{const r=t.getBoundingClientRect(),v=innerWidth<=1000,p=v?Math.max(0,Math.min(1,(innerHeight*.6-r.top)/r.height)):Math.max(0,Math.min(1,(innerHeight*.86-r.top)/(innerHeight*.62)));t.style.setProperty('--p',p);l.forEach((e,i)=>e.classList.toggle('ok',v?p*r.height>=e.offsetTop:p>=i/l.length-.001))})});
if(rol.length){let a=0;const f=()=>{a=0;rol.forEach(u=>u())},s=()=>{a||=requestAnimationFrame(f)};addEventListener('scroll',s,{passive:true});addEventListener('resize',s);f()}
/* regra em ciclo */
$$('.ciclo').forEach(c=>{const l=[...c.children];let i=0,h=false;l[0].classList.add('on');if(calm){c.classList.remove('ciclo');c.style.display='grid';return}c.addEventListener('pointerenter',()=>h=true);c.addEventListener('pointerleave',()=>h=false);setInterval(()=>{if(h||D.hidden)return;l[i].classList.remove('on');i=(i+1)%l.length;l[i].classList.add('on')},3800)});
/* troca de vídeo */
$$('.troca').forEach(t=>{const l=$$('.it',t),ab=e=>l.forEach(x=>{x.classList.toggle('on',x===e);$('h3',x).setAttribute('aria-expanded',x===e)});l.forEach(e=>{const h=$('h3',e);h.tabIndex=0;h.setAttribute('role','button');h.addEventListener('click',()=>ab(e));h.addEventListener('keydown',v=>{if(v.key==='Enter'||v.key===' '){v.preventDefault();ab(e)}});if(matchMedia('(hover:hover) and (min-width:861px)').matches)h.addEventListener('pointerenter',()=>ab(e))});ab(l[0])});
/* pinos da placa */
$$('.pinos').forEach(p=>{const b=$$('.pino',p),f=[...$('.inf',p).children],s=i=>{b.forEach((e,k)=>e.setAttribute('aria-pressed',k===i));f.forEach((e,k)=>e.classList.toggle('on',k===i))};b.forEach((e,i)=>{e.addEventListener('click',()=>s(i));e.addEventListener('pointerenter',v=>{if(v.pointerType==='mouse')s(i)})});s(0)});
/* pedido rápido */
const pd=$('#pedido');if(pd){const a=$('.zap a',pd),bal=$('.bal',pd);const m=()=>{const g=[...pd.querySelectorAll('fieldset')].map(f=>{const i=f.querySelector(':checked');return i&&f.dataset.r+': '+i.parentElement.textContent.trim()}).filter(Boolean);const t='Olá! Vim pelo site da Fentom, página "Início" (pedido rápido).'+(g.length?'\n'+g.join('\n'):'\nQuero conversar sobre um projeto.');bal.textContent=t;a.href='https://wa.me/'+(C.whatsapp||'5554996433171')+'?text='+encodeURIComponent(t)};pd.addEventListener('change',m);m()}
/* no celular, tocar em uma opção traz a animação de volta para a tela */
D.addEventListener('click',e=>{const b=e.target.closest('.fichas button,.seq button');if(!b||innerWidth>860)return;const p=b.closest('.cena,[data-cena]');if(!p)return;const a=p.getBoundingClientRect().top,h=(top?.offsetHeight||76)+8;if(a<h-24)scrollTo({top:scrollY+a-h,behavior:go})});
}
