/* Máquinas personalizadas: vista explodida que vira uma máquina trabalhando (usa three.min.js) */
{
const el=document.querySelector('[data-cena="explode"]'),T=window.TRES;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let R=null;if(el&&T){try{R=new T.WebGLRenderer({antialias:true,alpha:true})}catch{R=null}}
if(el&&!R)el.querySelector('.lona').innerHTML='<img src="img/rec-pnp.webp" alt="Máquina projetada pela Fentom" style="width:100%;height:100%;object-fit:contain">';
if(el&&R){
  const lona=el.querySelector('.lona'),leg=el.querySelector('.cleg'),S=new T.Scene(),cam=new T.PerspectiveCamera(30,1,1,200),M=new T.Group();S.add(M);
  R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=.95;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;lona.append(R.domElement);R.domElement.setAttribute('aria-hidden','true');
  const pm=new T.PMREMGenerator(R);S.environment=pm.fromScene(new T.RoomEnvironment(),.04).texture;S.environmentIntensity=.55;
  const sol=new T.DirectionalLight('#ffffff',2.6);sol.position.set(9,20,12);sol.castShadow=true;sol.shadow.mapSize.set(1024,1024);Object.assign(sol.shadow.camera,{left:-17,right:17,top:17,bottom:-17,far:60});sol.shadow.bias=-.0006;sol.shadow.normalBias=.04;S.add(sol);
  const verm=new T.PointLight('#ff3a30',160,40);verm.position.set(-13,7,-9);S.add(verm);
  const chao=new T.Mesh(new T.PlaneGeometry(90,90),new T.ShadowMaterial({opacity:.42}));chao.rotation.x=-Math.PI/2;chao.receiveShadow=true;S.add(chao);
  const mt=(c,m,r,e)=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:r,...(e?{emissive:e,emissiveIntensity:1.4}:{})});
  const m={br:mt('#e4e7e8',.25,.42),esc:mt('#23282b',.4,.5),aco:mt('#c2c8cc',.95,.24),alu:mt('#a9b0b4',.85,.38),pr:mt('#141618',.3,.55),ver:mt('#a01411',.2,.4),vb:mt('#d42a22',.1,.35),am:mt('#e0a51c',.1,.5),lat:mt('#b8893a',.9,.3)};
  /* marca da Fentom desenhada em textura */
  const marca=(w,h,fundo,cor,esc)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle=fundo;x.fillRect(0,0,w,h);x.fillStyle=cor;const E=w*esc,X=(w-E)/2,Y=(h-E*.309)/2;x.beginPath();(window.DES?.logo||[]).forEach(l=>{for(let i=0;i<l.length;i+=2)i?x.lineTo(X+l[i]*E,Y+l[i+1]*E):x.moveTo(X+l[0]*E,Y+l[1]*E);x.closePath()});x.fill('evenodd');const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return{t,x,c,X,Y,E}};
  const P=[];/* peças: grupo, posição final, deslocamento, etapa */
  const cx=(w,h,d,k,x=0,y=0,z=0,r=.06)=>{const q=new T.Mesh(new T.RoundedBoxGeometry(w,h,d,2,Math.min(r,w/2.1,h/2.1,d/2.1)),k);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;return q};
  const ci=(r,h,k,x=0,y=0,z=0,e='y',r2)=>{const q=new T.Mesh(new T.CylinderGeometry(r,r2??r,h,28),k);q.position.set(x,y,z);if(e==='x')q.rotation.z=Math.PI/2;if(e==='z')q.rotation.x=Math.PI/2;q.castShadow=q.receiveShadow=true;return q};
  const pc=(pai,et,pos,off,...f)=>{const g=new T.Group();g.add(...f);pai.add(g);P.push({g,h:new T.Vector3(...pos),o:new T.Vector3(...off),e:et,p:0,i:P.filter(a=>a.e===et).length});return g};
  /* 1 estrutura */
  for(const s of[-1,1])pc(M,1,[s*7,0,0],[s*5.5,0,0],cx(.8,5.2,.8,m.br,0,3.2,4.4),cx(.8,5.2,.8,m.br,0,3.2,-4.4),cx(.7,.7,8,m.br,0,1.5,0),cx(.8,.8,9.6,m.br,0,5.8,0),...[4.4,-4.4].flatMap(z=>[ci(.42,.22,m.pr,0,.12,z,'y',.5),ci(.13,.6,m.aco,0,.45,z)]));
  for(const s of[-1,1])pc(M,1,[0,0,s*4.4],[0,.6,s*5],cx(13.2,.7,.7,m.br,0,5.8,0),cx(13.2,.6,.6,m.br,0,1.5,0));
  pc(M,1,[0,6.42,0],[0,3.1,0],cx(13,.42,8.8,m.alu),...[-4.5,-3,-1.5,0,1.5,3,4.5].map(x=>cx(.16,.03,8.6,m.esc,x,.22,0,.01)));
  /* chapa que recebe a marca */
  const chapa=marca(1024,560,'#c79a62','#c79a62',.8),mc=new T.MeshStandardMaterial({map:chapa.t,roughness:.75}),pl=new T.Mesh(new T.BoxGeometry(8.6,.32,4.7),[mc,mc,mc,mc,mc,mc].map((a,i)=>i===2?a:mt('#a87a47',0,.8)));pl.castShadow=pl.receiveShadow=true;pc(M,1,[0,6.8,.2],[0,5.4,0],pl);
  /* 2 movimento */
  for(const s of[-1,1])pc(M,2,[s*7,6.45,0],[s*3.2,3.4,0],cx(.55,.5,9.4,m.alu),ci(.13,9.2,m.aco,0,.36,0,'z'),cx(.6,.6,.35,m.esc,0,.3,4.6),cx(.6,.6,.35,m.esc,0,.3,-4.6),cx(.95,.95,1.2,m.pr,0,.3,-5.4),cx(.99,.99,.18,m.aco,0,.3,-4.75));
  const G=new T.Group();M.add(G);
  for(const s of[-1,1])pc(G,2,[s*7,6.9,0],[s*5.4,5,0],cx(.42,4.2,2.2,m.br,0,2.1,0,.12),cx(.7,.45,2.4,m.esc,0,.15,0),cx(.46,.9,.9,m.ver,0,3.1,0,.1));
  pc(G,2,[0,9.9,0],[0,6.2,0],cx(13.6,1.5,.9,m.br),ci(.14,13,m.aco,0,.48,.55,'x'),ci(.14,13,m.aco,0,-.48,.55,'x'),ci(.09,13,m.lat,0,0,.56,'x'),cx(1.2,.95,.95,m.pr,7.5,0,.4));
  const C=new T.Group();G.add(C);
  pc(C,2,[0,9.9,.98],[0,3.4,6],cx(2,2.3,.5,m.br,0,0,0,.12),cx(1.5,.32,.06,m.ver,0,.8,.27),cx(1,1,1.1,m.pr,0,1.75,.1),cx(1,.16,1,m.aco,0,1.2,.1));
  const Z=new T.Group();C.add(Z);
  pc(Z,2,[0,9.05,1.65],[0,-.2,8.6],ci(.55,2.1,m.aco),ci(.58,.3,m.ver,0,.6,0),ci(.4,.4,m.esc,0,-1.2,0),ci(.2,.3,m.aco,0,-1.5,0,'y',.14));const br=ci(.075,.72,m.lat,0,-1.9,0);P.at(-1).g.add(br);
  /* 3 elétrica */
  const led=['#2fae62','#e0a51c','#d42a22'].map(c=>mt(c,0,.4,c));
  pc(M,3,[3.7,3.35,2.6],[2.6,-.4,8],cx(4.2,3.3,2.2,m.br,0,0,0,.1),cx(3.8,2.9,.08,m.alu,0,0,1.12,.03),...led.map((k,i)=>ci(.17,.16,k,-1.2+i*.62,.9,1.2,'z')),ci(.34,.16,m.am,1.2,.85,1.2,'z'),ci(.25,.3,m.vb,1.2,.85,1.34,'z'),...[0,1,2,3,4].map(i=>cx(1.7,.07,.05,m.esc,-.7,-.4-i*.2,1.17,.02)));
  const esteira=[];for(let i=0;i<13;i++)esteira.push(cx(.62,.32,.5,m.pr,-6+i*.72,0,0,.05));pc(M,3,[1,6.2,-5.3],[0,1.6,-6],cx(9.6,.12,.7,m.alu,-1.6,-.26,0,.03),...esteira);
  /* 4 comando */
  const lg=marca(1024,360,'#23282b','#ffffff',.62),mL=new T.MeshStandardMaterial({map:lg.t,roughness:.5,metalness:.25});
  pc(M,4,[-2.2,3.65,4.62],[-2.5,0,9.5],cx(7.2,3.2,.12,m.esc,0,0,0,.05),(()=>{const q=new T.Mesh(new T.PlaneGeometry(7,2.46),mL);q.position.z=.075;return q})(),cx(7.2,.12,.16,m.ver,0,-1.56,0,.02));
  for(const s of[-1,1])pc(M,4,[s*7.46,3.65,0],[s*10,0,0],cx(.1,3.4,7.9,m.esc,0,0,0,.04));
  const tl=marca(640,400,'#0d1012','#ff4a40',.6);tl.x.fillStyle='#2fae62';tl.x.fillRect(40,340,560,14);tl.x.fillStyle='#fff';tl.x.fillRect(40,310,240,8);tl.t.needsUpdate=true;
  const mon=pc(M,4,[8.6,0,4.6],[5.6,2.4,4],cx(.4,8.6,.4,m.br,0,4.4,0),cx(1.8,.22,1.8,m.br,0,.14,0),cx(3.6,2.4,.24,m.pr,-.3,9.4,.2,.08),(()=>{const q=new T.Mesh(new T.PlaneGeometry(3.3,2.06),new T.MeshBasicMaterial({map:tl.t}));q.position.set(-.3,9.4,.335);return q})());mon.rotation.y=.28;
  const farol=[['#d42a22',.9],['#e0a51c',.45],['#2fae62',0]].map(([c,y])=>ci(.24,.42,mt(c,0,.35,c),0,y,0));pc(M,4,[-7,6.4,-4.4],[-4.5,8,-3],ci(.09,4.6,m.aco,0,2.2,0),...farol.map(f=>{f.position.y+=4.7;return f}));

  /* percurso da ferramenta: a própria marca */
  const L=[];(window.DES?.logo||[]).forEach(l=>{for(let i=0;i<l.length;i+=2)L.push([l[i],l[i+1],i>0])});let li=0,cab=[.5,.15],risca=false,pausa=0;
  const limpa=()=>{const{x,c,t}=chapa;x.fillStyle='#c79a62';x.fillRect(0,0,c.width,c.height);for(let k=0;k<70;k++){x.strokeStyle=k%3?'rgba(110,70,30,.16)':'rgba(255,232,190,.2)';x.lineWidth=1+k%3;x.beginPath();const y=k*8;x.moveTo(0,y);for(let X=0;X<=1024;X+=32)x.lineTo(X,y+Math.sin(X*.008+k*.4)*6);x.stroke()}t.needsUpdate=true};limpa();
  const usina=dt=>{let r=dt*1.05;const{x,X,Y,E,t}=chapa;x.strokeStyle='#4a2c12';x.lineWidth=5;x.lineCap='round';while(r>0&&li<L.length){const[a,b,on]=L[li],d=Math.hypot(a-cab[0],b-cab[1]),v=on?1:3;risca=on;if(d<=r*v){if(on){x.beginPath();x.moveTo(X+cab[0]*E,Y+cab[1]*E);x.lineTo(X+a*E,Y+b*E);x.stroke()}cab=[a,b];r-=d/v;li++}else{const q=r*v/d,n=[cab[0]+(a-cab[0])*q,cab[1]+(b-cab[1])*q];if(on){x.beginPath();x.moveTo(X+cab[0]*E,Y+cab[1]*E);x.lineTo(X+n[0]*E,Y+n[1]*E);x.stroke()}cab=n;r=0}}t.needsUpdate=true;if(li>=L.length){risca=false;pausa+=dt}};

  const N=['Vista explodida','Estrutura','Movimento','Elétrica','Comando','Trabalhando'],F=['Cada peça é projetada antes de ser fabricada','Corte, solda, usinagem e pintura','Guias, fusos e motores para a carga certa','Painel, cabos e segurança','Tela, botões e o programa do seu processo','Máquina pronta, trabalhando sozinha'],D=[2.4,1.9,2.5,1.7,1.9,1e9];
  let et=0,tt=0,auto=!calm,marcha=0,giro=-.55,inc=.36,arr=null,t=0;
  const b=document.createElement('div');b.className='fichas';N.forEach((n,i)=>{const k=document.createElement('button');k.type='button';k.textContent=n;k.onclick=()=>{auto=false;vai(i)};b.append(k)});el.append(b);
  const vai=i=>{et=i;tt=0;[...b.children].forEach((k,j)=>k.setAttribute('aria-pressed',j===i));leg.textContent=F[i];if(i<5){li=0;cab=[.5,.15];pausa=0;limpa()}if(calm){P.forEach(p=>p.p=p.e<=i?1:0);if(i===5){while(li<L.length)usina(1)}passo(0)}};
  const mede=()=>{const w=lona.clientWidth,h=lona.clientHeight;if(!w)return;R.setPixelRatio(Math.min(devicePixelRatio||1,2));R.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();if(calm)passo(0)};
  let aberto=1;const ease=u=>1-(1-u)**3;
  const passo=dt=>{t+=dt;tt+=dt;P.forEach(p=>{const alvo=p.e<=et?1:0;if(tt>p.i*.09||!alvo)p.p+=Math.sign(alvo-p.p)*Math.min(Math.abs(alvo-p.p),dt/.85);const f=ease(p.p);p.g.position.copy(p.h).addScaledVector(p.o,1-f)});
    const falta=P.some(p=>p.p<1),tr=et===5&&!falta;marcha+=((tr?1:0)-marcha)*Math.min(1,dt*3.5);if(calm&&et===5)marcha=1;if(tr&&marcha>.9&&!calm)usina(dt);
    const W=8.6*.8;G.position.z=((cab[1]-.1545)*W+.2-1.65)*marcha+(1-marcha)*-1.6;C.position.x=(cab[0]-.5)*W*marcha;const fundo=(risca&&tr)||(calm&&et===5);Z.position.y+=((fundo?0:.42)-Z.position.y)*(calm?1:Math.min(1,dt*14));br.rotation.y+=dt*40*marcha;
    farol[2].material.emissiveIntensity=tr?1.8:.05;farol[0].material.emissiveIntensity=tr?.05:et===0?.05:.05;farol[1].material.emissiveIntensity=!tr&&et>=4?(Math.sin(t*6)>0?1.6:.1):.05;led[0].emissiveIntensity=et>=3?1.4:.05;
    aberto+=((et===0?1:falta?.62:0)-aberto)*(calm?1:Math.min(1,dt*2));const dist=(37+aberto*19)*Math.max(1,1.12/cam.aspect);const g=giro+(arr||!auto&&calm?0:Math.sin(t*.28)*.32);cam.position.set(Math.sin(g)*Math.cos(inc)*dist,6.4+Math.sin(inc)*dist,Math.cos(g)*Math.cos(inc)*dist);cam.lookAt(0,5.2+aberto*1.3,0);R.render(S,cam);
    if(auto&&et<5&&tt>D[et])vai(et+1);if(et===5&&pausa>3.6){pausa=0;if(auto)vai(0);else{li=0;cab=[.5,.15];limpa()}}};
  lona.style.cursor='grab';lona.addEventListener('pointerdown',e=>arr=[e.clientX,e.clientY]);addEventListener('pointermove',e=>{if(!arr)return;giro-=(e.clientX-arr[0])*.008;inc=Math.max(.05,Math.min(1.1,inc+(e.clientY-arr[1])*.005));arr=[e.clientX,e.clientY];if(calm)passo(0)});addEventListener('pointerup',()=>arr=null);addEventListener('pointercancel',()=>arr=null);
  if(calm)vai(4);else vai(0);new ResizeObserver(mede).observe(lona);mede();
  let on=false,u=0;const lp=n=>{if(!on)return;const dt=Math.min(.05,(n-u)/1000);u=n;passo(dt);requestAnimationFrame(lp)};if(!calm)new IntersectionObserver(e=>{const v=e.at(-1).isIntersecting;if(v&&!on){on=true;u=performance.now();requestAnimationFrame(lp)}else if(!v)on=false}).observe(lona)}
}
