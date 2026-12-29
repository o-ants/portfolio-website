import { useEffect, useId, useRef, useState } from 'react'
import type { Language } from './content'
import HeroPortrait from './HeroPortrait'
import telegram from './assets/layout/telegram.svg'
import linkedin from './assets/layout/linkedin.svg'

const contactLinks = { telegram: 'https://t.me/olgamaio', linkedin: 'https://www.linkedin.com/in/mayorovaolga/' }
const emailAddress = 'o.antsinova@gmail.com'

export function PortfolioHeader({ homeUrl = '', language = 'en' }: { homeUrl?: string; language?: Language } = {}){
 const [active,setActive]=useState('work');
 const navigationTarget=useRef<string|null>(null);
 const [menuOpen,setMenuOpen]=useState(false);
 const menuId=useId();
 const header=useRef<HTMLElement>(null);
 const menuButton=useRef<HTMLButtonElement>(null);
 useEffect(()=>{
  if(!menuOpen)return;
  const closeOutside=(event:PointerEvent)=>{
   if(!header.current?.contains(event.target as Node))setMenuOpen(false);
  };
  const escape=(event:KeyboardEvent)=>{
   if(event.key==='Escape'){setMenuOpen(false);menuButton.current?.focus();}
  };
  const desktop=window.matchMedia('(min-width:761px)');
  const resize=()=>{if(desktop.matches)setMenuOpen(false);};
  document.addEventListener('pointerdown',closeOutside);
  document.addEventListener('keydown',escape);
  desktop.addEventListener('change',resize);
  return()=>{
   document.removeEventListener('pointerdown',closeOutside);
   document.removeEventListener('keydown',escape);
   desktop.removeEventListener('change',resize);
  };
 },[menuOpen]);
 useEffect(()=>{
  if (homeUrl) return
  let frame=0;
  const update=()=>{frame=0;if(navigationTarget.current)return;const ids=['work','other','about','contact'];let current='work';const threshold=window.innerHeight*.35;for(const id of ids){const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<=threshold)current=id}if(window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-4)current='contact';setActive(current)};
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)};
  const resumeTracking=()=>{navigationTarget.current=null;schedule();};
  const keyboardScroll=(event:KeyboardEvent)=>{
   if(['ArrowDown','ArrowUp','PageDown','PageUp','Home','End',' '].includes(event.key))resumeTracking();
  };
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',resumeTracking);
  window.addEventListener('scrollend',resumeTracking);
  window.addEventListener('wheel',resumeTracking,{passive:true});
  window.addEventListener('touchstart',resumeTracking,{passive:true});
  window.addEventListener('keydown',keyboardScroll);
  update();
  return()=>{
   cancelAnimationFrame(frame);
   window.removeEventListener('scroll',schedule);
   window.removeEventListener('resize',resumeTracking);
   window.removeEventListener('scrollend',resumeTracking);
   window.removeEventListener('wheel',resumeTracking);
   window.removeEventListener('touchstart',resumeTracking);
   window.removeEventListener('keydown',keyboardScroll);
  };
 },[homeUrl]);
 const labels = language === 'ru' ? ['Проекты', 'Другие проекты', 'Обо мне', 'Контакты'] : ['Work', 'Other projects', 'About', 'Contacts']
 return <header ref={header} className={`folio-header${menuOpen?' is-menu-open':''}`} onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget as Node|null))setMenuOpen(false);}}><a href={`${homeUrl}#page-top`}>{language === 'ru' ? 'Ольга Анцинова' : 'Olga Antsinova'}</a><nav id={menuId} aria-label={language === 'ru' ? 'Основная навигация' : 'Main navigation'}>{['work','other','about','contact'].map((id,index)=><a key={id} href={`${homeUrl}#${id}`} aria-current={active===id?'location':undefined} onClick={()=>{navigationTarget.current=id;setActive(id);setMenuOpen(false);}}>{labels[index]}</a>)}</nav>{!homeUrl && <div className="folio-languages" aria-label="Site language"><span aria-current="true">EN</span><button type="button" disabled title="Russian version unavailable">RU</button></div>}<button ref={menuButton} type="button" className="folio-menu-toggle" aria-label={language==='ru'?(menuOpen?'Закрыть меню':'Открыть меню'):(menuOpen?'Close menu':'Open menu')} aria-expanded={menuOpen} aria-controls={menuId} onClick={()=>setMenuOpen(value=>!value)}><span/><span/><span/></button></header>
}
export function PortfolioHero() {
 return <section className="folio-hero" id="home" aria-labelledby="hero-title">
  <div className="folio-hero-copy">
   <p className="folio-greeting">Hi, I’m Olga <span aria-hidden="true">👋</span></p>
   <h1 id="hero-title">I bring clarity to complex products <br className="folio-hero-break" /><em className="folio-hero-highlight">through thoughtful design</em></h1>
   <p className="folio-intro">Product designer with 5+ years of experience designing B2C and B2B products across e-commerce, fintech, and enterprise software.</p>
   <div className="folio-actions">
    <a className="folio-cv" href="https://drive.google.com/file/d/1RdmLYZhVNFqrjBoUqZAqHVfDSsMmerD0/view?usp=sharing" target="_blank" rel="noopener" style={{cursor:"pointer",textDecoration:"none"}}>Download CV</a>
    <div className="folio-social">
     <a href={contactLinks.telegram} aria-label="Telegram"><img src={telegram} alt="" height="44" width="44" /></a>
     <a href={contactLinks.linkedin} aria-label="LinkedIn"><img src={linkedin} alt="" height="44" width="44" /></a>
    </div>
   </div>
  </div>
  <HeroPortrait />
 </section>
}
export function PortfolioAbout(){
 const section = useRef<HTMLElement>(null)
 useEffect(() => {
  if (window.location.hash === '#about') {
   section.current?.scrollIntoView({ behavior: 'instant', block: 'start' })
  }
 }, [])
 return <section className="folio-about" id="about" ref={section}>
  <div className="folio-heading"><span>Case/03</span><h2>About Me</h2></div>
  <div className="folio-about-grid">
   <h3 className="folio-about-title">Curious by nature.<br/>Thoughtful by design.</h3>
   <div className="folio-about-copy">
    <div className="folio-about-block">
     <h4>How I approach design</h4>
     <p>I enjoy making complex things simple. For me, design starts with understanding the problem, asking the right questions and finding a balance between user needs and business goals.</p>
    </div>
    <div className="folio-about-block">
     <h4>Beyond design</h4>
     <p>Outside of work, I enjoy travelling, staying active and exploring new technologies. I'm naturally curious and always looking for opportunities to learn something new.</p>
    </div>
    <div className="folio-exploring">
     <span>Currently exploring</span>
     <p>Creative coding · Motion &amp; 3D · AI-assisted design</p>
    </div>
   </div>
  </div>
 </section>
}
const jobs=[{name:'X5 Group',date:'2024–2026',text:"Worked across B2C and B2B digital products at one of Russia's largest retail groups, designing experiences for grocery shopping, food discovery, and creator–brand collaboration.\n\nLed end-to-end UX/UI design for new product experiences, improved existing user journeys, and collaborated with cross-functional teams from concept through development.\n\nKey projects: Meal Planning Assistant, Random Recipe (Food.ru), X5 Blogger Platform, and CMS 2.0."},{name:'Romb.finance',date:'2023–2023',text:'Designed the web experience for an existing Web3 platform focused on cryptocurrency management and exchange.\n\nWorked on simplifying complex transaction flows for different user groups, using customer interviews and usability testing to inform design decisions.\n\nFocus: Web Product Design · Crypto Exchange · UX Research'},{name:'PINKMAN',date:'2022–2023',text:'Worked on digital products in fintech and insurance, designing and improving user experiences across mobile and web platforms.\n\nContributed to banking app redesigns, streamlined insurance journeys, and explored interactive product features, balancing user needs with technical and business constraints.\n\nFocus: Mobile Banking · Insurance · UX/UI Design'},{name:'Sber',date:'2021–2022',text:"Worked on an internal banking analytics platform for Sber CIB, helping structure complex financial information and workflows into clearer interfaces for bank analysts.\n\nContributed to the design of the product's initial MVP, focusing on data presentation, navigation, and usability.\n\nFocus: Enterprise UX · Banking Analytics · Data Visualization"}]
export function WorkExperience(){const [open,setOpen]=useState<number|null>(null);return <section className="folio-experience" id="experience"><div className="folio-heading"><span>Case/04</span><h2>Work Experience</h2></div>{jobs.map((j,i)=><article className="folio-job" key={j.name}><h3><button aria-expanded={open===i} aria-controls={`job-${i}`} id={`job-button-${i}`} onClick={()=>setOpen(open===i?null:i)}><span><strong>{j.name}</strong><small>{j.date} · Product Designer</small></span><span className="folio-chevron" aria-hidden="true"><svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="19.5" stroke="#8c8c8c"/><path d="m14 17 6 6 6-6" stroke="#f0f0f0" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg></span></button></h3><div id={`job-${i}`} role="region" aria-labelledby={`job-button-${i}`} inert={open!==i} className={`folio-job-panel ${open===i?'is-open':''}`}><div><p>{j.text.split("\n\n").map((part,k,arr)=><span className={k===arr.length-1?"folio-achievement":undefined} key={part}>{part.replace(/\.$/, '')}{k<arr.length-1&&<><br/><br/></>}</span>)}</p></div></div></article>)}</section>}
export function PortfolioFooter({ language = 'en', omitTerminalPeriod = false }: { language?: Language; omitTerminalPeriod?: boolean } = {}) {
 const ru = language === 'ru'
 const [status, setStatus] = useState('')
 const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
 useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])

 async function copyEmail() {
  try {
   await navigator.clipboard.writeText(emailAddress)
   setStatus(ru ? 'Скопировано' : 'Copied')
  } catch {
   setStatus(ru ? 'Не удалось скопировать. Выделите текст контакта.' : 'Could not copy. Please select the contact text.')
  }
  if (timer.current) clearTimeout(timer.current)
  timer.current = setTimeout(() => setStatus(''), 2400)
 }

 return <footer className="folio-footer" id="contact">
  <h2>{ru ? 'Давайте работать вместе' : "Let's work together"}</h2>
  <p>{ru ? 'Открыта к новым возможностям и интересным продуктовым задачам.' : 'Open to new opportunities and interesting product challenges'}{omitTerminalPeriod ? '' : '.'}</p>
  <div className="folio-contact">
   <button type="button" onClick={copyEmail} aria-label={ru ? `Скопировать почту ${emailAddress}` : `Copy email ${emailAddress}`}>{emailAddress}</button>
   <a href={contactLinks.telegram}>Telegram</a>
   <a href={contactLinks.linkedin}>LinkedIn</a>
  </div>
  <span className="folio-copy-status" role="status" aria-live="polite">{status}</span>
  <small>{ru ? '© 2026 Ольга Анцинова · Продуктовый дизайнер' : '© 2026 Olga Antsinova · Product Designer'}</small>
 </footer>
}
