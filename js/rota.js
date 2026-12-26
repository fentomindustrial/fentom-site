/* Troca de página sem recarregar.
   Só liga quando o site está aberto dentro do visualizador do Claude (quadro interno), onde alguns celulares não trocam de documento.
   Em hospedagem comum e abrindo do computador, este arquivo não faz nada e os links funcionam normalmente. */
{
const D=document,W=window,web=/^https?:$/.test(location.protocol),dentro=(()=>{try{return W.self!==W.top}catch{return true}})();
if(web&&(dentro||/claude|anthropic/.test(location.hostname))){
  const arq=u=>{const p=new URL(u,location.href).pathname.split('/').pop();return /\.html$/.test(p)?p.slice(0,-5):'index'};
  const base=D.baseURI.split(/[?#]/)[0].replace(/[^/]*$/,''),guarda={};
  let atual=arq(location.href),pedido=0,abre=new AbortController(),rel=[];
  /* tudo o que os scripts da página ligam em window/document ou em relógio é desligado na troca */
  const som=o=>{const f=o.addEventListener;o.addEventListener=function(t,g,op){const p=W.FENTOM_PAGINA;if(!p)return f.call(o,t,g,op);const q=typeof op==='object'&&op?{...op}:{capture:!!op};q.signal||=p.signal;return f.call(o,t,g,q)};return f};
  const ouveW=som(W),ouveD=som(D),si=W.setInterval;
  W.setInterval=(...a)=>{const i=si(...a);rel.push(i);return i};
  W.FENTOM_PAGINA=abre;
  const pega=n=>guarda[n]||=fetch(base+n+'.html').then(r=>{if(!r.ok)throw 0;return r.text()}).catch(e=>{delete guarda[n];throw e});
  const alvo=a=>{const e=a&&D.getElementById(a);if(e)e.scrollIntoView({behavior:'instant',block:'start'});else scrollTo({top:0,behavior:'instant'})};
  const vai=async(n,anc='',volta=false)=>{
    const meu=++pedido;let t;
    try{t=await pega(n)}catch{location.href=base+n+'.html'+(anc?'#'+anc:'');return}
    if(meu!==pedido)return;
    const d=new DOMParser().parseFromString(t,'text/html'),cab=d.querySelector('header.top'),mio=d.querySelector('#conteudo');
    if(!cab||!mio){location.href=base+n+'.html';return}
    abre.abort();abre=W.FENTOM_PAGINA=new AbortController();rel.forEach(clearInterval);rel=[];
    D.querySelectorAll('dialog.lb').forEach(e=>e.remove());D.body.style.overflow='';
    for(const s of['header.top','#conteudo','footer.foot','.fab']){const v=D.querySelector(s),x=d.querySelector(s);if(v&&x)v.replaceWith(D.adoptNode(x))}
    D.title=d.title;atual=n;W.FENTOM_ANCORA=anc;
    if(!volta)try{location.hash=n==='index'?'inicio':n}catch{}
    scrollTo({top:0,behavior:'instant'});
    for(const s of d.querySelectorAll('script[src^="js/"]')){const u=s.getAttribute('src');if(/rota|config|desenhos/.test(u)||/three/.test(u)&&W.TRES)continue;
      await new Promise(k=>{const e=D.createElement('script');e.src=u;e.onload=e.onerror=()=>{e.remove();k()};D.body.append(e)});if(meu!==pedido)return}
    if(anc)requestAnimationFrame(()=>alvo(anc));
  };
  const clique=e=>{
    if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    const a=e.target.closest?.('a[href]');if(!a)return;const h=a.getAttribute('href');
    if(/^#/.test(h)){e.preventDefault();alvo(h.slice(1));return}
    const m=/^([a-z0-9-]+)\.html(?:#(.+))?$/.exec(h);if(!m)return;
    e.preventDefault();if(m[1]===atual&&!m[2]){D.querySelector('.top.open .burger')?.click();scrollTo({top:0,behavior:'smooth'});return}
    vai(m[1],m[2]||'');
  };
  ouveD.call(D,'click',clique);
  ouveD.call(D,'pointerdown',e=>{const m=/^([a-z0-9-]+)\.html/.exec(e.target.closest?.('a[href]')?.getAttribute('href')||'');if(m)pega(m[1]).catch(()=>{})},{passive:true});
  const paginas=/^(inicio|produtos|controladoras|amp-v1|amp-max|maquinas|forge-850|procut-1600|servicos|desenvolvimento-de-produto|maquinas-personalizadas|projetos|sobre|assistencia|parcerias)$/;
  const daHash=()=>{const h=location.hash.slice(1);if(h&&!paginas.test(h))return;const n=!h||h==='inicio'?'index':h;if(n!==atual)vai(n,'',true)};
  ouveW.call(W,'hashchange',daHash);
  if(paginas.test(location.hash.slice(1)))ouveW.call(W,'load',daHash);
}
}
