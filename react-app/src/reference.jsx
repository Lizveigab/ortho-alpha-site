import React,{useState,useEffect,useRef} from 'react';
import './reference.css';
import './atelier-home.css';
import './atelier-pages.css';
import './premium-features.css';
import './final-polish.css';
import './site-relaunch.css';
import './ux-system.css';
import './conversion.css';
import {TreatmentGuide,PageFaq} from './treatment-guide.jsx';
import RouteSeo from './route-seo.jsx';
import {ProfileOpening,PhysicianCTA} from './premium-features.jsx';
import AtelierHome,{RegenerativeSpotlight} from './atelier-home.jsx';
import MotionFX from './motion.jsx';
import {assetBase, currentRoute, pageHref, production} from './routing.js';
import {legacyBlog, legacyGuides, legacySpecialties} from './legacy-links.js';
const img=n=>/^https?:/.test(n)?n:assetBase+'assets/'+n;
const WA_BASE='https://wa.me/5511922966734';
export const waMsg=text=>WA_BASE+'?text='+encodeURIComponent(text);
const wa=waMsg('Olá! Vim pelo site da Ortho Alpha e gostaria de agendar uma consulta de ortopedia.');
const PHONE='(11) 92296-6734',TEL='tel:+5511922966734';
const MAPS='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('Ortho Alpha, Av. Copacabana, 112, Edifício Medic Life, Alphaville, Barueri, SP');
const u=pageHref;
const clinic=['clinic/oa-recepcao.webp','clinic/oa-consultorio.webp','clinic/oa-detalhe.webp','clinic/oa-recepcao-vertical.webp'];
const photo=n=>/^https?:/.test(n)?n:img(n);
const docs=[
{slug:'gabriel-abib',name:'Dr. Gabriel Lins Abib',short:'Dr. Gabriel Abib',photo:'dr-gabriel.webp',thumb:'dr-gabriel-thumb.webp',crm:'CRM-SP 208621 · RQE 112944',focus:'Cirurgia do joelho',home:'Lesões ligamentares e casos de maior complexidade, prótese de joelho com treinamento internacional e medicina regenerativa (PRP e BMA).',bio:'Médico ortopedista especializado em cirurgia do joelho, com atuação em lesões ligamentares, menisco, artroplastia e medicina regenerativa. Prioriza a avaliação detalhada e o planejamento individualizado.',areas:['artroscopia','reconstrucao-ligamentar','cirurgia-menisco','protese-joelho','medicina-regenerativa'],formation:['Graduação em Medicina — UNICID (2019)','Residência em Ortopedia — Hospital Mário Gatti (2020–2023)','Fellowship em Artroscopia e Cirurgia do Joelho — Clínica Cidade Jardim (2023–2024)','Treinamento internacional em artroplastia do joelho — Eslovênia (2025)']},
{slug:'ricardo-queiroz',name:'Dr. Ricardo Gomes da Silva Queiroz',short:'Dr. Ricardo Queiroz',photo:'dr-ricardo-consultorio.webp',pos:'62% 20%',crm:'CRM-SP 196887 · Ortopedista',focus:'Reconstruções ligamentares e prótese',home:'Artroscopia, reconstruções ligamentares complexas (LCA, LCP e LCM), cirurgia de menisco e prótese total ou parcial do joelho.',bio:'Ortopedista com atuação em reconstruções ligamentares complexas, cirurgia de menisco e prótese de joelho. Sua abordagem busca o diagnóstico cuidadoso e a menor intervenção capaz de atender cada paciente.',areas:['artroscopia','reconstrucao-ligamentar','cirurgia-menisco','protese-joelho','bloqueios-infiltracoes'],formation:['Graduação em Medicina — Centro Universitário São Camilo (2018)','Residência em Ortopedia e Traumatologia — Hospital Geral de Carapicuíba','Fellowship em Cirurgia do Joelho — Clínica Cidade Jardim']}];
const treatments=[
{slug:'artroscopia',name:'Artroscopia do joelho',desc:'Pequenas incisões e uma câmera para diagnosticar e tratar lesões dentro do joelho, quando o tratamento conservador não basta.',art:'diagrama-artroscopia.svg',visual:'lifestyle-caminhada.webp',signs:['Dor que persiste apesar de repouso e fisioterapia','Travamentos ou sensação de algo “preso” no joelho','Inchaço que volta após esforço','Lesão confirmada em exame de imagem, com sintomas']},
{slug:'reconstrucao-ligamentar',name:'Reconstrução do LCA',desc:'Para quem sente o joelho “falsear” após uma torção: avaliação da estabilidade e planejamento do retorno ao esporte.',art:'diagrama-reconstrucao-ligamentar.svg',visual:'lifestyle-tenis.webp',signs:['Torção no esporte com estalo e inchaço logo depois','Joelho que “falseia” ao mudar de direção','Insegurança para correr, saltar ou descer escadas','Desejo de voltar a praticar esporte com estabilidade']},
{slug:'cirurgia-menisco',name:'Cirurgia de menisco',desc:'Tratamento das lesões meniscais com prioridade para preservar o menisco sempre que possível. Muitas lesões não precisam de cirurgia.',art:'diagrama-cirurgia-menisco.svg',visual:'lifestyle-trilha.webp',signs:['Dor na lateral ou na parte interna do joelho','Dor ao agachar, girar o corpo ou levantar do chão','Travamento ou estalos com dor','Inchaço depois de atividades físicas']},
{slug:'protese-joelho',name:'Prótese de joelho',desc:'Para artrose avançada que limita a rotina: prótese total ou parcial planejada para devolver qualidade de movimento.',art:'diagrama-protese-joelho.svg',visual:'lifestyle-escadas.webp',signs:['Dor de artrose que limita caminhar e dormir','Tratamentos anteriores já não aliviam como antes','Joelho rígido ou deformado (para dentro ou para fora)','Dificuldade para subir escadas e sair do carro']},
{slug:'medicina-regenerativa',name:'Medicina regenerativa',desc:'PRP, BMA e ácido hialurônico como opções antes da cirurgia, sempre com indicação individual e conversa honesta sobre limites.',art:'diagrama-medicina-regenerativa.svg',visual:'lifestyle-alongamento.webp',signs:['Artrose leve a moderada com dor recorrente','Desejo de avaliar alternativas antes da cirurgia','Lesões de tendão ou cartilagem com indicação médica','Dor que não respondeu bem a medidas iniciais']},
{slug:'prp',name:'PRP no joelho',desc:'Plasma rico em plaquetas, preparado a partir do seu próprio sangue. Indicado para casos selecionados, após avaliação.',art:'diagrama-medicina-regenerativa.svg',visual:'lifestyle-corrida.webp',signs:['Dor por desgaste articular em fase inicial ou moderada','Tendinopatias do joelho com indicação médica','Busca por opção minimamente invasiva','Interesse em entender evidências e limites do PRP']},
{slug:'bloqueios-infiltracoes',name:'Bloqueios e infiltrações',desc:'Procedimentos guiados para aliviar a dor e controlar a inflamação, ajudando você a avançar na reabilitação.',art:'diagrama-bloqueios-infiltracoes.svg',visual:'lifestyle-dor.webp',signs:['Dor que atrapalha a fisioterapia ou o sono','Crises inflamatórias de artrose','Necessidade de alívio enquanto o tratamento avança','Dor crônica com diagnóstico definido']}];
const questions=[['Toda dor no joelho precisa de cirurgia?','Não. Muitas queixas têm tratamento conservador. A indicação depende do diagnóstico e do impacto dos sintomas.'],['Como funciona a avaliação cirúrgica?','O especialista conversa sobre seu histórico, realiza o exame físico e avalia exames quando necessários, explicando as opções.'],['Posso levar meus exames?','Sim, leve resultados anteriores, relatórios e informações relevantes sobre seus sintomas.'],['Quando buscar uma segunda opinião?','Quando houver dúvidas sobre diagnóstico, alternativas de tratamento ou indicação cirúrgica.']];
function Reveal({children,className=''}){let ref=useRef();useEffect(()=>{if(!ref.current)return;if(matchMedia('(prefers-reduced-motion:reduce)').matches||!('IntersectionObserver'in window)){ref.current.classList.add('shown');return}let o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('shown');o.unobserve(e.target)}}),{threshold:.08});o.observe(ref.current);return()=>o.disconnect()},[]);return <div ref={ref} className={'reveal '+className}>{children}</div>}
function Ey({children}){return <span className="ey">{children}</span>}
function Btn({to=wa,children='Agendar avaliação',light=false,extra}){return <a href={to} data-wa-extra={extra} className={'btn'+(light?' white':'')} target={/^[#/]/.test(to)?undefined:'_blank'} rel={/^[#/]/.test(to)?undefined:'noopener noreferrer'}>{children}<b aria-hidden="true">↗</b></a>}
function Header({route}){
 const [sc,setSc]=useState(false),[hidden,setHidden]=useState(false),[open,setOpen]=useState(false),[mega,setMega]=useState(false),last=useRef(0),navRef=useRef(null),megaTimer=useRef(0);
 useEffect(()=>{let raf=0;const onScroll=()=>{if(raf)return;raf=requestAnimationFrame(()=>{const y=scrollY;setSc(y>42);if(y<80)setHidden(false);else if(Math.abs(y-last.current)>9)setHidden(y>last.current&&y>165);last.current=y;raf=0})};addEventListener('scroll',onScroll,{passive:true});return()=>{removeEventListener('scroll',onScroll);cancelAnimationFrame(raf)}},[]);
 useEffect(()=>{setOpen(false);setMega(false)},[route]);
 useEffect(()=>{const q=window.matchMedia('(min-width:851px)');const reset=()=>{if(q.matches)setOpen(false)};q.addEventListener('change',reset);return()=>q.removeEventListener('change',reset)},[]);
 useEffect(()=>{if(!open)return;const html=document.documentElement,body=document.body;const oldHtml=html.style.overflow,oldBody=body.style.overflow;html.style.overflow='hidden';body.style.overflow='hidden';const background=[...document.querySelectorAll('.oa3 main,.oa3 footer')];background.forEach(node=>node.setAttribute('inert',''));return()=>{html.style.overflow=oldHtml;body.style.overflow=oldBody;background.forEach(node=>node.removeAttribute('inert'))}},[open]);
 useEffect(()=>{const key=e=>{if(e.key==='Escape'){setOpen(false);setMega(false)}};const away=e=>{if(navRef.current&&!navRef.current.contains(e.target))setMega(false)};addEventListener('keydown',key);addEventListener('pointerdown',away);return()=>{removeEventListener('keydown',key);removeEventListener('pointerdown',away)}},[]);
 const menu=[['A clínica','/sobre'],['Cirurgias','/cirurgias'],['Blog','/blog'],['Contato','/contato']];
 return <header className={'header oa-new-header'+(sc||route!=='/'?' solid':'')+(hidden&&!open&&!mega?' hidden':'')+(open?' oa-menu-open':'')} ref={navRef}>
   <div className="wrap header-inner">
    <a href={pageHref('/')} className="brand oa-brand" aria-label="Ortho Alpha — página inicial"><img className="oa-logo-full" src={img("logo-ortho-alpha-dark.svg")} alt="Ortho Alpha — Ortopedia Especializada"/></a>
    <nav className="desktop-nav" aria-label="Navegação principal">
      <a className={route==='/sobre'?'current':''} href={pageHref('/sobre')}>A clínica</a>
      <div className={'oa-mega-anchor'+(mega?' expanded':'')} onMouseEnter={()=>{clearTimeout(megaTimer.current);setMega(true)}} onMouseLeave={()=>{clearTimeout(megaTimer.current);megaTimer.current=setTimeout(()=>setMega(false),450)}}>
       <button className={route.startsWith('/especialidades')?'current':''} type="button" aria-haspopup="true" aria-expanded={mega} aria-controls="oa-specialty-menu" onClick={()=>setMega(v=>!v)}>Especialidades <svg className="oa-chevron-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>
       {mega&&<div className="oa-mega-panel" id="oa-specialty-menu">
         <div className="oa-mega-intro"><span>ORTHO ALPHA / JOELHO</span><h3>Especialização para cada etapa.</h3><p>Conheça as opções de cuidado e descubra o que merece uma avaliação individualizada.</p><a href={pageHref('/especialidades')} onClick={()=>setMega(false)}>Explorar todas as especialidades ↗</a></div>
         <div className="oa-mega-grid">{treatments.map(t=><a key={t.slug} href={u('/especialidades/'+t.slug)} onClick={()=>setMega(false)}><img src={img(t.visual)} alt="" loading="lazy"/><span>{t.name}</span><b aria-hidden="true">↗</b></a>)}</div>
       </div>}
      </div>
      {menu.slice(1).map(([name,to])=><a className={route===to?'current':''} key={to} href={u(to)}>{name}</a>)}
    </nav>
    <Btn>Agendar avaliação</Btn>
    <button className="hamb" type="button" aria-label={open?'Fechar menu':'Abrir menu'} aria-expanded={open} aria-controls="oa-mobile-nav" onClick={()=>setOpen(v=>!v)}>{open?'×':'☰'}</button>
   </div>
   {open&&<nav className="mobile-nav oa-mobile-nav" id="oa-mobile-nav" aria-label="Navegação mobile" onClick={e=>{if(e.target.closest("a"))setOpen(false)}}>
      <a href={pageHref('/sobre')}>A clínica <span>↗</span></a>
      <details><summary>Especialidades <span>+</span></summary><div className="oa-mobile-specialties">{treatments.map(t=><a key={t.slug} href={u('/especialidades/'+t.slug)}><img src={img(t.visual)} alt="" loading="lazy"/>{t.name}<span>↗</span></a>)}</div><a href={pageHref('/especialidades')}>Ver todas as especialidades ↗</a></details>
      {menu.slice(1).map(([name,to])=><a href={u(to)} key={to}>{name}<span>↗</span></a>)}
      <Btn>Agendar avaliação</Btn>
    </nav>}
 </header>
}
function Doctors({compact=false}){return <div className={'doctors'+(compact?' compact':'')}>{docs.map(d=><a href={u('/medicos/'+d.slug)} key={d.slug} className="doctor"><img src={img(d.photo)} alt={'Foto real de '+d.name} loading="lazy"/><div><h3>{d.name}</h3><small>Cirurgia do joelho</small><span>Conhecer especialista ↗</span></div></a>)}</div>}
function Gallery(){let [a,setA]=useState(0);return <div className="gallery"><button type="button" className="gallery-big" onClick={()=>setA((a+1)%clinic.length)} aria-label="Próxima foto"><img key={a} src={img(clinic[a])} alt="Ambiente real da clínica Ortho Alpha" loading="lazy"/><span>{String(a+1).padStart(2,'0')} / 04　↗</span></button><div className="gallery-smalls">{clinic.filter((_,i)=>i!==a).slice(0,2).map(f=><button key={f} onClick={()=>setA(clinic.indexOf(f))}><img src={img(f)} alt="Outros ambientes da clínica" loading="lazy"/></button>)}</div></div>}
function Cards({all=false}){return <div className="treat-grid">{treatments.slice(0,all?6:3).map(t=><a className="treat-card" href={u('/especialidades/'+t.slug)} key={t.slug}><img src={img(t.visual)} loading="lazy" alt={'Imagem ilustrativa de estilo de vida: '+t.name}/><span className="shade"/><span className="title">{t.name}<b>↗</b></span></a>)}</div>}
function Explorer(){let [idx,setIdx]=useState(0),t=treatments[idx];return <div className="explorer"><div>{treatments.map((x,i)=><button aria-pressed={idx===i} className={idx===i?'active':''} onClick={()=>setIdx(i)} key={x.slug}><span>{String(i+1).padStart(2,'0')}</span>{x.name}<b>↗</b></button>)}</div><article className="explorer-image"><img src={img(t.visual)} key={t.slug} alt={t.name}/><div><Ey>TRATAMENTO {idx+1} / 6</Ey><h3>{t.name}</h3><p>{t.desc}</p><Btn light to={u('/especialidades/'+t.slug)}>Conheça o tratamento</Btn></div></article></div>}
function Steps(){return <div className="steps">{[['01','Avaliação','Entendemos seu caso, exames e objetivos.'],['02','Planejamento','Discutimos as opções e a melhor estratégia.'],['03','Acompanhamento','Orientação antes e depois do tratamento.']].map(([n,t,d])=><article key={n}><div><b>{n}</b><i/></div><h3>{t}</h3><p>{d}</p></article>)}</div>}
function Faq(){return <div className="faq">{questions.map(([q,a])=><details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div>}
function Second(){return <section className="second dark"><div className="wrap second-grid"><Reveal><Ey>SEGUNDA OPINIÃO</Ey><h2>Recebeu indicação <em>de cirurgia?</em></h2><p>Converse sobre a indicação, as alternativas e suas dúvidas com nossa equipe.</p><Btn light extra="segunda opinião sobre indicação de cirurgia">Agendar segunda opinião</Btn></Reveal><Reveal className="scan"><img src={img('knee-anatomy-premium.svg')} alt="Representação anatômica do joelho" loading="lazy"/></Reveal></div></section>}
function Clinic(){return <section className="clinic-split"><img src={img('clinic/oa-recepcao.webp')} alt="Fotografia real do consultório Ortho Alpha" loading="lazy"/><Reveal><Ey>A CLÍNICA</Ey><h2>Cuidado de perto, <em>em Alphaville.</em></h2><p>Atendimento em um ambiente acolhedor e planejado para receber você com conforto e privacidade.</p><Btn to={pageHref('/sobre')} light>Conhecer a clínica</Btn></Reveal></section>}
function Final(){return <section className="final-cta"><div className="final-image"><img src={img('lifestyle-trilha.webp')} alt="" loading="lazy"/></div><div className="wrap"><Reveal><Ey>SEU PRÓXIMO PASSO</Ey><h2>O próximo passo <br/>é uma <em>conversa.</em></h2><p>Nossa equipe está pronta para orientar você e agendar sua avaliação.</p><Btn>Agendar avaliação</Btn></Reveal></div></section>}
function Footer({route}){return <footer className="footer"><div className="wrap"><div className="footer-grid"><div><a href={pageHref('/')} className="brand oa-footer-logo"><img src={img("logo-ortho-alpha-white.svg")} alt="Ortho Alpha — Ortopedia Especializada"/></a><p>{route==='/'?'Clínica de ortopedia.':'Ortopedia especializada em joelho.'}<br/>Cuidado individualizado em Alphaville.</p></div><div><h4>Institucional</h4><a href={pageHref('/sobre')}>A clínica</a><a href={pageHref('/medicos')}>Equipe</a><a href={pageHref('/blog')}>Blog</a><a href={pageHref('/orientacoes')}>Orientações</a><a href={pageHref('/contato')}>Contato</a></div><div><h4>Especialidades</h4>{treatments.map(t=><a key={t.slug} href={u('/especialidades/'+t.slug)}>{t.name}</a>)}</div><div><h4>Agendamento</h4><a className="oa-footer-address" href={MAPS} target="_blank" rel="noopener noreferrer">Av. Copacabana, 112, sala 1507<br/>Edifício Medic Life · Alphaville<br/>Barueri/SP ↗</a><p>Segunda a sexta, 8h às 20h<br/><a href={TEL}>{PHONE}</a></p><p className="oa-footer-reimb">Atendimento particular com reembolso pelo seu plano de saúde.</p><a className="wa-link" href={wa} target="_blank" rel="noopener noreferrer">Agendar pelo WhatsApp ↗</a></div></div><div className="footer-base">© 2026 Ortho Alpha · Dr. Gabriel Lins Abib — CRM-SP 208621 · RQE 112944 · Dr. Ricardo Gomes da Silva Queiroz — CRM-SP 196887 · Ortopedista. Conteúdo informativo; não substitui a consulta médica.</div></div></footer>}
function PageHero({label,title,em,desc,image='clinic/oa-recepcao.webp',portrait=false,cta='Agendar avaliação'}){return <section className={'page-hero'+(portrait?' portrait':'')}><div className="page-photo"><img fetchpriority="high" src={img(image)} alt={label}/></div><div className="wrap"><Reveal><Ey>{label}</Ey><h1>{title} <em>{em}</em></h1><p>{desc}</p><Btn>{cta}</Btn></Reveal></div></section>}
function Home(){return <AtelierHome img={img} wa={wa} docs={docs} treatments={treatments} clinic={clinic}/>}

function About(){return <><PageHero label="A CLÍNICA · ALPHAVILLE" title="O ambiente também faz parte do" em="cuidado." desc="Conheça nossos espaços reais e a equipe médica em Alphaville." image="clinic/oa-recepcao.webp"/><section className="oa-origin"><div className="wrap oa-origin-grid"><div><span className="oa-origin-year">NOSSA HISTÓRIA · 2025</span><h2>Duas trajetórias, <em>uma especialidade.</em></h2></div><div><p>A Ortho Alpha foi fundada em 2025 por especialistas em cirurgia do joelho. Dr. Gabriel e Dr. Ricardo se conheceram durante a especialização em artroscopia e cirurgia do joelho na Clínica Cidade Jardim, em São Paulo.</p><p>A clínica nasceu da vontade de oferecer tempo de consulta, avaliação detalhada e uma conversa franca sobre alternativas — incluindo medidas conservadoras antes de uma possível indicação cirúrgica.</p><p>Em Alphaville, a equipe recebe cada paciente no Edifício Medic Life, com atenção às diferentes etapas do cuidado.</p></div></div></section><section className="section dark"><div className="wrap halves"><Reveal><Ey>NOSSA ESSÊNCIA</Ey><h2>Mais do que tratar a dor, <em>entender você.</em></h2><p>Um atendimento que considera sua história, expectativas e objetivos de vida.</p></Reveal><Reveal><img className="featured" src={img('knee-anatomy-premium.svg')} alt="Anatomia ilustrativa do joelho"/></Reveal></div></section><section className="section"><div className="wrap"><Ey>NOSSA ESTRUTURA</Ey><h2>O ambiente também faz parte <em>do cuidado.</em></h2><Gallery/></div></section><section className="section dark"><div className="wrap team-layout"><Reveal><Ey>NOSSA EQUIPE</Ey><h2>Dois especialistas. <em>Um compromisso.</em></h2><p>Conheça as trajetórias de quem cuida do seu joelho.</p></Reveal><Doctors compact/></div></section><section className="section"><div className="wrap"><Ey>NOSSA FILOSOFIA</Ey><h2>Uma decisão <em>bem acompanhada.</em></h2><Steps/></div></section><PageFaq route="/sobre"/><Final/></>}
function Team(){return <><PageHero label="NOSSA EQUIPE" title="Experiência técnica." em="Cuidado próximo." desc="Conheça o Dr. Gabriel e o Dr. Ricardo, especialistas em cirurgia do joelho." image="clinic/oa-consultorio.webp"/><section className="section dark"><div className="wrap"><Ey>CONHEÇA NOSSOS MÉDICOS</Ey><h2>Especialização. <em>Cuidado próximo.</em></h2><Doctors/></div></section><Clinic/><PageFaq route="/medicos"/><Final/></>}
function Doctor({d}){return <>
  <ProfileOpening doctor={d} img={img} wa={wa}/>
  <section className="section dark" id="trajetoria-medica"><div className="wrap">
   <Ey>FORMAÇÃO E TRAJETÓRIA</Ey><h2>Conhecimento técnico. <em>Atuação individualizada.</em></h2>
   <div className="training">{d.formation.map((x,i)=><Reveal key={x}><b>{String(i+1).padStart(2,'0')}</b><p>{x}</p></Reveal>)}</div>
  </div></section>
  <section className="section"><div className="wrap halves">
    <Reveal><Ey>ÁREAS DE ATUAÇÃO</Ey><h2>Especialização que acompanha <em>cada decisão.</em></h2><p>A avaliação médica considera histórico, exames, rotina e objetivos individuais.</p></Reveal>
    <div className="listlinks">{treatments.filter(x=>d.areas.includes(x.slug)).map((x,i)=><a key={x.slug} href={u('/especialidades/'+x.slug)}><span>{String(i+1).padStart(2,'0')}</span>{x.name}<b>↗</b></a>)}</div>
  </div></section>
  <PageFaq route={'/medicos/'+d.slug}/><PhysicianCTA doctor={d} wa={wa}/>
</>}
function Specialties({surgical=false}){
 const list=surgical?treatments.filter(t=>['artroscopia','reconstrucao-ligamentar','cirurgia-menisco','protese-joelho'].includes(t.slug)):treatments;
 return <>
  <PageHero label={surgical?'CIRURGIAS DO JOELHO':'TRATAMENTOS E ESPECIALIDADES'} title={surgical?'Precisão em':'O joelho em todas'} em={surgical?'cada decisão.':'as suas dimensões.'} desc="A melhor indicação começa com um diagnóstico individualizado e uma conversa sobre suas possibilidades." image={surgical?'lifestyle-tenis.webp':'lifestyle-caminhada.webp'}/>
  <section className="section oa-specialty-index"><div className="wrap"><Ey>CONHEÇA NOSSAS OPÇÕES</Ey><h2>Tratamento que considera <em>você por inteiro.</em></h2><div className="oa-specialty-cards">{list.map((t,i)=><a href={u('/especialidades/'+t.slug)} className={'oa-specialty-card'+(t.slug==='medicina-regenerativa'||t.slug==='prp'?' highlight':'')} key={t.slug}><div className="oa-specialty-media"><img src={img(t.visual)} alt={'Cena ilustrativa para '+t.name} loading="lazy"/><span>{String(i+1).padStart(2,'0')} / {String(list.length).padStart(2,'0')}</span></div><div className="oa-specialty-info"><h3>{t.name}</h3><p>{t.desc}</p><b aria-hidden="true">↗</b></div></a>)}</div></div></section>
  {!surgical&&<RegenerativeSpotlight img={img}/>}
  <section className="section dark"><div className="wrap"><Ey>COMO FUNCIONA</Ey><h2>Do diagnóstico ao <em>acompanhamento.</em></h2><Steps/></div></section>
  <PageFaq route={surgical?'/cirurgias':'/especialidades'}/><Final/>
 </>;
}
function Specialty({t}){
 const regenerative=['medicina-regenerativa','prp'].includes(t.slug);
 const nonSurgical=regenerative||t.slug==='bloqueios-infiltracoes';
 const intro=regenerative?'As opções como PRP e BMA exigem uma avaliação individualizada. Evidências e indicações variam conforme a condição, e não há garantia de regeneração da cartilagem ou substituição da cirurgia.':'Tratamentos cirúrgicos e não cirúrgicos precisam considerar sintomas, história clínica, exames e objetivos individuais.';
 return <>
  <PageHero label={regenerative?'MEDICINA REGENERATIVA · ALPHAVILLE':nonSurgical?'CONTROLE DA DOR · ALPHAVILLE':'CIRURGIA DO JOELHO · ALPHAVILLE'} title={t.name} desc={t.desc} image={t.visual} cta={'Agendar avaliação'}/>
  <section className="section dark"><div className="wrap halves"><Reveal><Ey>UMA ABORDAGEM INDIVIDUAL</Ey><h2>Conhecimento, <em>critério e clareza.</em></h2><p>{intro}</p><Btn light>Conversar com a equipe</Btn></Reveal><Reveal><img className="featured oa-care-image" src={img(regenerative?'lifestyle-alongamento.webp':'lifestyle-dor.webp')} alt="Pessoa em atividade cotidiana, imagem ilustrativa" loading="lazy"/></Reveal></div></section>
  <section className="section oa-signs"><div className="wrap oa-signs-grid"><Reveal><Ey>QUANDO VALE AVALIAR</Ey><h2>Sinais que merecem <em>uma consulta.</em></h2><p>Se você se identifica com algum destes pontos, uma avaliação com especialista em joelho ajuda a entender a causa e as opções — com ou sem cirurgia.</p><Btn>Agendar avaliação</Btn></Reveal><ul className="oa-signs-list">{t.signs.map((x,i)=><li key={x}><b>{String(i+1).padStart(2,'0')}</b><span>{x}</span></li>)}</ul></div></section>
  <TreatmentGuide t={t} img={img}/>
  <section className="section oa-specialty-related"><div className="wrap"><Ey>OUTROS CAMINHOS</Ey><h2>Conheça outras <em>possibilidades.</em></h2><div className="oa-specialty-cards related">{treatments.filter(x=>x.slug!==t.slug).slice(0,3).map((x,i)=><a href={u('/especialidades/'+x.slug)} className="oa-specialty-card" key={x.slug}><div className="oa-specialty-media"><img src={img(x.visual)} alt={'Imagem ilustrativa de '+x.name} loading="lazy"/></div><div className="oa-specialty-info"><h3>{x.name}</h3><b aria-hidden="true">↗</b></div></a>)}</div></div></section>
  <PageFaq route={'/especialidades/'+t.slug}/><Final/>
 </>;
}
const BLOG_POSTS=[
 {slug:'dor-no-joelho-quando-procurar',title:'Dor no joelho: quando procurar um especialista?',category:'Avaliação',image:'lifestyle-dor.webp',intro:'Persistência da dor, limitação funcional e inchaço são sinais que merecem atenção.',sections:[['O que observar','Importa compreender onde dói, quando os sintomas surgiram, se houve trauma e quais atividades pioram a queixa. Dor que persiste, inchaço relevante, instabilidade ou perda de função pedem uma avaliação clínica.'],['Como a investigação é feita','A avaliação reúne histórico, exame físico e, quando necessário, exames complementares. Nem toda dor exige uma ressonância e nem toda alteração em imagem exige cirurgia.'],['Próximos passos','A conduta pode envolver ajuste de atividades, fisioterapia, manejo da dor ou procedimentos selecionados, conforme diagnóstico e objetivos.']]},
 {slug:'lca-quando-definir-tratamento',title:'Lesão do LCA: como definir o tratamento?',category:'Ligamentos',image:'lifestyle-tenis.webp',intro:'A decisão envolve estabilidade do joelho, rotina, esporte e lesões associadas.',sections:[['O que é o LCA','O ligamento cruzado anterior participa da estabilidade do joelho. Algumas lesões provocam sensação de falseio, sobretudo durante mudanças de direção.'],['Cirurgia ou reabilitação','A escolha depende do exame físico, do grau de instabilidade, das lesões associadas e das atividades desejadas. Há situações em que o tratamento conservador pode ser considerado.'],['Retorno às atividades','Quando há cirurgia, a reabilitação acompanha força, mobilidade e controle neuromuscular. A liberação para esporte não depende apenas do tempo transcorrido.']]},
 {slug:'lesao-menisco-cirurgia',title:'Lesão de menisco: cirurgia é sempre necessária?',category:'Menisco',image:'lifestyle-trilha.webp',intro:'Muitas lesões meniscais não exigem cirurgia imediata.',sections:[['Função do menisco','Os meniscos ajudam a distribuir cargas e contribuem para o funcionamento da articulação.'],['Como escolher a conduta','Sintomas, travamentos, localização e padrão da lesão orientam a decisão. Em alguns casos, fisioterapia e medidas conservadoras são adequadas.'],['Quando há indicação cirúrgica','Dependendo da lesão, a equipe pode discutir reparo ou outra técnica, priorizando a preservação meniscal sempre que viável.']]},
 {slug:'protese-joelho-duvidas',title:'Prótese de joelho: principais dúvidas',category:'Cirurgias',image:'lifestyle-caminhada.webp',intro:'A artroplastia é uma possibilidade em casos selecionados de comprometimento articular importante.',sections:[['Quando considerar','Dor persistente e impacto nas atividades diárias, apesar de cuidados adequados, podem justificar a avaliação de uma prótese.'],['Tipos de prótese','Existem opções de substituição total e unicompartimental. A escolha depende da distribuição da doença e das condições clínicas.'],['Como é a recuperação','O planejamento inclui mobilização orientada, fisioterapia e acompanhamento. A evolução varia entre pacientes e não há resultados garantidos.']]}
];
const estimatedReadingMinutes=post=>{
 const words=(post.intro+' '+post.sections.map(section=>section.join(' ')).join(' ')).trim().split(/\s+/).length;
 return Math.max(1,Math.ceil(words/180));
};
function ArticleReadingProgress(){
 const[progress,setProgress]=useState(0);
 useEffect(()=>{
  let frame=0;
  const update=()=>{if(frame)return;frame=requestAnimationFrame(()=>{
   const element=document.querySelector('.oa-article-reading-body');
   if(element){
    const r=element.getBoundingClientRect();
    const distance=Math.max(1,r.height-window.innerHeight*.3);
    setProgress(Math.min(100,Math.max(0,Math.round((-r.top+window.innerHeight*.15)/distance*100))));
   }
   frame=0;
  })};
  window.addEventListener('scroll',update,{passive:true});update();
  return()=>{window.removeEventListener('scroll',update);cancelAnimationFrame(frame)};
 },[]);
 return <div className="oa-reading-progress" role="progressbar" aria-label="Progresso de leitura" aria-valuemin="0" aria-valuemax="100" aria-valuenow={progress}><span style={{width:progress+'%'}}/></div>;
}
function ArticleFeedback({slug}){
 const key='ortho-alpha-article-rating:'+slug;
 const[rating,setRating]=useState(0);
 const[voted,setVoted]=useState(false);
 useEffect(()=>{
  try {
   const previous=Math.max(0,Math.min(5,Number(localStorage.getItem(key))||0));
   setRating(previous);
   setVoted(previous>0);
  } catch {}
 },[key]);
 const save=stars=>{
  setRating(stars);setVoted(true);
  try{window.localStorage.setItem(key,String(stars))}catch{}
  if(Array.isArray(window.dataLayer))window.dataLayer.push({event:'ortho_article_rating',article_slug:slug,rating:stars});
 };
 return <section className="oa-article-feedback" aria-label="Avaliar este artigo">
  <div><span className="oa-feedback-eyebrow">SUA OPINIÃO IMPORTA</span><h2>Esse conteúdo foi útil?</h2><p>Avalie sua leitura de 1 a 5 estrelas.</p></div>
  <div className="oa-article-stars" role="group" aria-label="Escolha uma nota de 1 a 5 estrelas">{[1,2,3,4,5].map(stars=><button key={stars} type="button" className={rating>=stars?'is-selected':''} aria-label={stars+' '+(stars===1?'estrela':'estrelas')} aria-pressed={rating===stars} onClick={()=>save(stars)}>★</button>)}</div>
  <p className="oa-feedback-confirm" role="status">{voted?'Sua avaliação foi salva neste navegador. Obrigado!':'Sua avaliação é pessoal e não representa uma nota pública do artigo.'}</p>
 </section>;
}
function ArticleInstagram(){
 const url='https://www.instagram.com/orthoalpha.ortopedia/';
 return <aside className="oa-article-instagram" aria-label="Instagram da Ortho Alpha">
  <div className="oa-instagram-copy"><span className="oa-feedback-eyebrow">ACOMPANHE NOSSA CLÍNICA</span><h2>Mais perto do cuidado, <em>também no Instagram.</em></h2><p>Conheça nossa equipe, os ambientes da clínica e conteúdos sobre o movimento.</p><a href={url} target="_blank" rel="noopener noreferrer" className="oa-instagram-button">Ver @orthoalpha.ortopedia <span aria-hidden="true">↗</span></a></div>
  <div className="oa-instagram-photos">{clinic.slice(0,3).map((photo,i)=><img key={photo} src={img(photo)} loading="lazy" alt={'Ambiente real da Ortho Alpha, imagem '+(i+1)}/>)}</div>
  <small>Fotografias institucionais da clínica. Esta galeria não é sincronizada com o Instagram.</small>
 </aside>;
}
function Blog(){
 const[q,setQ]=useState(''),[cat,setCat]=useState('Todos');
 const categories=['Todos',...new Set(BLOG_POSTS.map(p=>p.category))];
 const filtered=BLOG_POSTS.filter(p=>(cat==='Todos'||p.category===cat)&&p.title.toLocaleLowerCase('pt-BR').includes(q.toLocaleLowerCase('pt-BR')));
 return <><PageHero label="BLOG · CONTEÚDOS" title="Informação para" em="cuidar do movimento." desc="Artigos e orientações sobre ortopedia, joelho e tratamentos." image="lifestyle-caminhada.webp"/>
 <section className="section oa-blog-section"><div className="wrap"><Ey>CONHECIMENTO</Ey><h2>Para entender <em>o seu joelho.</em></h2><p className="oa-blog-lead">Informações para ajudar você a conversar com a equipe sobre seu cuidado.</p>
 <input className="search" value={q} onChange={e=>setQ(e.target.value)} placeholder="Buscar assuntos..." aria-label="Buscar assunto"/>
 <div className="filters" role="group" aria-label="Filtrar artigos por assunto">{categories.map(c=><button className={c===cat?'active':''} aria-pressed={c===cat} onClick={()=>setCat(c)} key={c}>{c}</button>)}</div>
 <div className="blogcards oa-blog-grid">{filtered.map(p=><article className="oa-blog-card" key={p.slug}><a href={u('/blog/'+p.slug)} aria-label={'Ler artigo: '+p.title}>
 <div className="oa-blog-card-media"><img src={img(p.image)} loading="lazy" alt={'Imagem ilustrativa: '+p.category}/></div>
 <div className="oa-blog-card-body"><div className="oa-blog-card-meta"><span>{p.category}</span><span>{estimatedReadingMinutes(p)} min de leitura</span></div>
 <h3>{p.title}</h3><p>{p.intro}</p><span className="oa-blog-more">Ler artigo <span aria-hidden="true">↗</span></span></div></a></article>)}</div>
 {filtered.length===0&&<p role="status">Nenhum artigo encontrado para esta busca.</p>}</div></section>
 <LegacyLinks title="Artigos do acervo" items={legacyBlog}/><section className="section dark"><div className="wrap"><Ey>NO INSTAGRAM</Ey><h2>Mais perto do cuidado, <em>também no seu feed.</em></h2><div className="ig-grid">{[...clinic.slice(0,2),...docs.map(d=>d.photo)].map(x=><img key={x} src={img(x)} loading="lazy" alt="Foto institucional da Ortho Alpha"/>)}</div><a href="https://www.instagram.com/orthoalpha.ortopedia/" className="textlink" target="_blank" rel="noopener noreferrer">Acompanhar o Instagram ↗</a><p className="notice">Galeria com fotos institucionais; não é feed sincronizado.</p></div></section><PageFaq route="/blog"/><Final/></>;
}
function Article({slug}){
 const post=BLOG_POSTS.find(p=>p.slug===slug);
 useEffect(()=>{
  if(!post)return;
  if(Array.isArray(window.dataLayer))window.dataLayer.push({event:'ortho_article_view',article_slug:post.slug,article_category:post.category});
 },[post?.slug]);
 if(!post)return <Blog/>;
 const others=BLOG_POSTS.filter(p=>p.slug!==post.slug).slice(0,2);
 return <><PageHero label={'BLOG · '+post.category.toUpperCase()} title={post.title} desc={post.intro} image={post.image}/>
 <article className="oa-article"><ArticleReadingProgress/><div className="wrap oa-article-wrap">
 <div className="oa-article-utility"><a href={pageHref('/blog')} className="oa-article-back">← Voltar ao blog</a><span>{estimatedReadingMinutes(post)} min de leitura</span><span>Conteúdo educativo</span></div>
 <div className="oa-article-reading-body"><p className="oa-article-introduction">{post.intro}</p>
 {post.sections.map(([title,paragraph])=><section key={title}><h2>{title}</h2><p>{paragraph}</p></section>)}
 <p className="oa-article-note">Conteúdo informativo, não substitui consulta ou orientação médica individual. {!production && ' Antes da publicação oficial, o conteúdo médico deverá passar por revisão clínica.'}</p></div>
 <ArticleFeedback slug={post.slug}/>
 <div className="oa-article-related"><span className="oa-feedback-eyebrow">CONTINUE SUA LEITURA</span><h2>Outros conteúdos <em>para você.</em></h2><div className="oa-related-grid">{others.map(p=><a key={p.slug} href={u('/blog/'+p.slug)}><img src={img(p.image)} loading="lazy" alt="Imagem ilustrativa do artigo"/><div><span>{p.category} · {estimatedReadingMinutes(p)} min</span><strong>{p.title}</strong><small>Ler artigo ↗</small></div></a>)}</div></div>
 </div><div className="wrap"><ArticleInstagram/></div></article><PageFaq route={'/blog/'+slug}/><Final/></>;
}
function LegacyLinks({title,items}){
 if(!production)return null;
 return <section className="section"><div className="wrap"><h2>{title}</h2>
  <ul>{items.map(([url,label])=><li key={url}><a className="textlink" href={url}>{label} ↗</a></li>)}</ul>
 </div></section>;
}
function Orientations(){return <><PageHero label="ORIENTAÇÕES AO PACIENTE" title="Informação que acompanha" em="cada etapa." desc="Entenda cuidados gerais antes e depois da consulta ou do procedimento. As orientações individuais da equipe sempre prevalecem." image="clinic/oa-consultorio.webp"/><section className="section"><div className="wrap"><Ey>PREPARO E ACOMPANHAMENTO</Ey><h2>O cuidado continua <em>além da consulta.</em></h2><div className="steps">{[['01','Antes da avaliação','Reúna exames anteriores, relatórios e uma lista dos medicamentos em uso. Anote suas dúvidas e descreva seus sintomas.'],['02','Antes de um procedimento','Siga apenas as instruções de preparo fornecidas pela equipe. Não suspenda medicamentos por conta própria.'],['03','Durante a recuperação','Respeite as orientações de mobilidade, curativos e fisioterapia. Sintomas preocupantes devem ser comunicados à equipe.']].map(([n,title,body])=><article key={n}><div><b>{n}</b><i/></div><h3>{title}</h3><p>{body}</p></article>)}</div><p>Este conteúdo é educativo e não substitui as recomendações do médico responsável.</p></div></section><LegacyLinks title="Guias de preparo e recuperação" items={legacyGuides}/><Clinic/><PageFaq route="/orientacoes"/><Final/></>}
function Contact(){
 const maps='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('Ortho Alpha, Av. Copacabana, 112, Edifício Medic Life, Alphaville, Barueri, SP');
 const embed='https://maps.google.com/maps?q='+encodeURIComponent('Ortho Alpha, Avenida Copacabana 112, Edifício Medic Life, Alphaville, Barueri SP')+'&z=16&output=embed';
 return <><PageHero label="CONTATO · ALPHAVILLE" title="Seu cuidado começa" em="com uma conversa." desc="Fale com nossa equipe para obter informações e agendar sua avaliação."/>
 <section className="section dark oa-contact-section"><div className="wrap"><Ey>FALE COM A GENTE</Ey><h2>Estamos aqui <em>para orientar.</em></h2>
 <div className="contactcards">{[['01','WhatsApp e telefone',<a href={TEL}>{PHONE}</a>],['02','Endereço','Av. Copacabana, 112, sala 1507 · Edifício Medic Life · Alphaville'],['03','Horário','Segunda a sexta, 8h às 20h']].map(x=><article key={x[0]}><b>{x[0]}</b><h3>{x[1]}</h3><p>{x[2]}</p></article>)}</div>
 <div className="oa-contact-actions"><a className="oa-contact-primary" href={wa} target="_blank" rel="noopener noreferrer">Falar pelo WhatsApp <span aria-hidden="true">↗</span></a><a className="oa-contact-secondary" href={maps} target="_blank" rel="noopener noreferrer">Abrir no Google Maps <span aria-hidden="true">↗</span></a></div>
 <div className="oa-contact-map-panel"><div className="oa-contact-map-copy"><Ey>ONDE ESTAMOS</Ey><h3>Um espaço preparado para receber você.</h3><p>Edifício Medic Life · sala 1507<br/>Av. Copacabana, 112 · Alphaville, Barueri/SP</p><a href={maps} target="_blank" rel="noopener noreferrer">Traçar rota no Google Maps ↗</a></div><div className="oa-contact-map-frame"><iframe src={embed} title="Mapa da Ortho Alpha — Avenida Copacabana, 112, Alphaville" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen></iframe></div></div>
 </div></section><Clinic/><PageFaq route="/contato"/><Final/></>;
}

/* Every WhatsApp button says which page the visitor came from. Applied centrally so no button is missed. */
const PAGE_LABELS={'/':'Início','/sobre':'A clínica','/medicos':'Equipe médica','/especialidades':'Especialidades','/cirurgias':'Cirurgias do joelho','/blog':'Blog','/orientacoes':'Orientações ao paciente','/contato':'Contato'};
function pageLabel(route){
 if(PAGE_LABELS[route])return PAGE_LABELS[route];
 const d=docs.find(x=>route==='/medicos/'+x.slug);if(d)return d.short;
 const t=treatments.find(x=>route==='/especialidades/'+x.slug);if(t)return t.name;
 if(route.startsWith('/blog/')){const p=BLOG_POSTS.find(x=>x.slug===route.slice(6));if(p)return 'Blog — '+p.title}
 return 'Início';
}
export function waForPage(label,extra){return waMsg('Olá! Vim pelo site da Ortho Alpha, pela página "'+label+'", e gostaria de agendar uma avaliação'+(extra?' ('+extra+')':'')+'.')}
function WhatsAppContext({route}){
 useEffect(()=>{
  const label=pageLabel(route);
  const bookingLink=extra=>route==='/'&&!extra?wa:waForPage(label,extra);
  const apply=root=>(root||document).querySelectorAll('a[href*="wa.me/"]').forEach(a=>{const next=bookingLink(a.dataset.waExtra);if(a.href!==next)a.href=next});
  apply();
  const mo=new MutationObserver(()=>apply());mo.observe(document.body,{childList:true,subtree:true});
  const onClick=e=>{const a=e.target.closest&&e.target.closest('a[href*="wa.me/"]');if(a)a.href=bookingLink(a.dataset.waExtra)};
  document.addEventListener('click',onClick,true);
  return()=>{mo.disconnect();document.removeEventListener('click',onClick,true)};
 },[route]);
 return null;
}
function StickyWhatsApp(){
 return <a className="oa-sticky-wa" href={wa} target="_blank" rel="noopener noreferrer" aria-label="Agendar consulta pelo WhatsApp">
  <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm0 18.15a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.22 8.22 0 1 1 6.98 3.86Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.22-.16-.47-.28Z"/></svg>
  <span>Agendar consulta</span>
 </a>;
}
export const productionRoutes = [
 '/', '/sobre', '/medicos', '/especialidades', '/cirurgias', '/blog', '/orientacoes', '/contato',
 ...docs.map(item=>'/medicos/'+item.slug),
 ...treatments.map(item=>'/especialidades/'+item.slug),
 ...BLOG_POSTS.map(item=>'/blog/'+item.slug),
];

export function App({initialRoute}){
 const [route,setRoute]=useState(initialRoute);
 useEffect(()=>{
  if(production)return;
  const onHashChange=()=>{
   const next=currentRoute();
   if(next==='/convenios'){location.replace(pageHref('/contato'));return;}
   setRoute(next);
   scrollTo({top:0,behavior:'instant'});
  };
  addEventListener('hashchange',onHashChange);
  return()=>removeEventListener('hashchange',onHashChange);
 },[]);
 let d=docs.find(x=>route==='/medicos/'+x.slug),t=treatments.find(x=>route==='/especialidades/'+x.slug);let page=route==='/'?<Home/>:route==='/sobre'?<About/>:route==='/medicos'?<Team/>:d?<Doctor d={d}/>:route==='/especialidades'||route==='/cirurgias'?<><Specialties surgical={route==='/cirurgias'}/>{route==='/especialidades'&&<LegacyLinks title="Outras condições do joelho" items={legacySpecialties}/>}</>:t?<Specialty t={t}/>:route==='/blog'?<Blog/>:route.startsWith('/blog/')?<Article slug={route.slice(6)}/>:route==='/orientacoes'?<Orientations/>:route==='/contato'?<Contact/>:<Home/>;return <div className="oa3"><Header route={route}/><RouteSeo route={route}/><MotionFX route={route}/><WhatsAppContext route={route}/><main key={route}>{page}</main><Footer route={route}/><StickyWhatsApp/></div>}
