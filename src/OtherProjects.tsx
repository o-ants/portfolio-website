import { useEffect, useRef, useState } from 'react'
import { clamp, mix } from './deckMotion'
import { snapshotIds, snapshotUrl, type SnapshotId } from './snapshots/route'
import basket from './assets/other-projects/basket.png'
import delivery from './assets/other-projects/delivery-front.svg'
import banking from './assets/other-projects/banking.png'
import deliveryBack from './assets/other-projects/delivery-back.svg'
import recipes from './assets/other-projects/recipes.png'
import mealCover from './assets/other-projects/snapshots/meal-cover.webp'
import mealHomeCover from './assets/other-projects/snapshots/meal-home-cover.webp'
import eventFront from './assets/other-projects/snapshots/event-front.webp'
import eventBack from './assets/other-projects/snapshots/event-back.webp'
import { snapshots } from './snapshots/content'
type ProjectCard = { title: string; tags: string[]; text: string; image: string; backImage?: string }

const projects: ProjectCard[] = [{title:'X5 Group — Market basket analysis',tags:['FoodTech','B2C','Web'],text:'Designed a web and mobile experience turning food habits into healthy product picks with one-tap cart sync across two retail apps',image:basket},{title:'Pyaterochka — Heavy Item Delivery',tags:['E-commerce','B2C','Delivery'],text:'I designed an end-to-end delivery experience for customers who shop in-store and want their heavy purchases delivered home.',image:delivery, backImage:deliveryBack},{title:'Sber CIB — Banking Analytics Platform',tags:['FinTech','Web','B2B'],text:'An internal analytics platform designed to help bank analysts monitor and analyze CIB performance indicators and regulatory metrics',image:banking},{title:'X5 Group — Simple recipes',tags:['FoodTech','Accessibility','Inclusive Design'],text:'An accessible recipe website for people with disabilities, with clear instructions and audio support.',image:recipes},
  ...(['weekly-meal-planner', 'event-calendar'] as const).map(id => ({
    title: snapshots[id].title,
    tags: snapshots[id].tags,
    text: id === 'weekly-meal-planner'
      ? 'A concept for expanding Food.ru’s weekly menu into a personalized meal planner based on users’ goals, preferences, and daily routines.'
      : snapshots[id].description,
    image: id === 'weekly-meal-planner' ? mealCover : eventFront,
    backImage: id === 'event-calendar' ? eventBack : undefined,
  })),
]

export function ProjectArrow({ size = 16 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 20 20" fill="none">
      <g stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7.85498 4.99121H15.0085V12.1448" />
        <path d="M4.99146 15.0085L14.9086 5.09137" />
      </g>
    </svg>
  )
}

export function OtherProjectCard({ index, duplicate = false, related = false }: { index: number; duplicate?: boolean; related?: boolean }) {
  const project = projects[index]
  const image = !related && snapshotIds[index] === 'weekly-meal-planner' ? mealHomeCover : project.image
  return (
    <article className="folio-small-card" data-project={snapshotIds[index]} aria-hidden={duplicate || undefined}>
      <div className="folio-small-content">
        <a className="folio-card-arrow" tabIndex={duplicate ? -1 : undefined} aria-label={`View ${project.title}`} href={snapshotUrl(snapshotIds[index])}>
          <span aria-hidden="true"><ProjectArrow size={20} /></span>
        </a>
        <ul>{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
        <h3>{project.title}</h3>
        <p>{project.text.replace(/\.$/, '')}</p>
      </div>
      <div className={`folio-card-visual${project.backImage ? ' is-mobile' : ''}`}>
        <div className="folio-screen"><img src={image} alt="" draggable="false" /></div>
        {project.backImage && <div className="folio-screen is-back"><img src={project.backImage} alt="" draggable="false" /></div>}
      </div>
    </article>
  )
}

export function RelatedProjects({ active }: { active: SnapshotId }) {
  const current = snapshotIds.indexOf(active)
  const related = [1, 2].map(offset => (current + offset) % snapshotIds.length)
  return (
    <section className="snapshot-related" aria-label="Next projects">
      <h2>Next projects</h2>
      <div className="snapshot-related-cards">
        {related.map(index => <OtherProjectCard key={snapshotIds[index]} index={index} related />)}
      </div>
    </section>
  )
}

export default function OtherProjects() {
  const [expanded, setExpanded] = useState(false)
  const rail = useRef<HTMLDivElement>(null)
  const section = useRef<HTMLElement>(null)

  useEffect(() => {
    if (window.location.hash === '#other') {
      section.current?.scrollIntoView({ behavior: 'instant', block: 'start' })
    }
  }, [])

  useEffect(()=>{
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const entries=Array.from(rail.current!.querySelectorAll<HTMLElement>('.folio-small-card')).map((card,index)=>{
    const animation=card.animate([{'--card-border-angle':'0deg'},{'--card-border-angle':'360deg'}],{duration:13000,iterations:Infinity});
    animation.currentTime=(index%projects.length)*13000/projects.length;
    const boost=()=>animation.updatePlaybackRate(5);
    const reset=()=>animation.updatePlaybackRate(1);
    card.addEventListener('pointerenter',boost);card.addEventListener('pointerleave',reset);
    return {card,animation,boost,reset,visible:false};
  });
  const sync=()=>entries.forEach(({animation,visible})=>{if(visible&&!reduced.matches)animation.play();else animation.pause()});
  const observer=new IntersectionObserver(changes=>{changes.forEach(change=>{const entry=entries.find(x=>x.card===change.target);if(entry)entry.visible=change.isIntersecting});sync()});
  entries.forEach(({card,animation})=>{animation.pause();observer.observe(card)});
  reduced.addEventListener('change',sync);
  return()=>{observer.disconnect();reduced.removeEventListener('change',sync);entries.forEach(({card,animation,boost,reset})=>{animation.cancel();card.removeEventListener('pointerenter',boost);card.removeEventListener('pointerleave',reset)})};
},[expanded]);useEffect(()=>{const el=rail.current!;el.scrollLeft=0;if(expanded)return;const reduced=matchMedia('(prefers-reduced-motion: reduce)');const mobile=matchMedia('(max-width: 760px)');let frame=0;let previous=0;const current=[...projects,...projects].map(()=>0);let autoFrame=0;let lastAuto=0;let autoPosition=el.scrollLeft;let paused=false;let resumeAt=0;const pause=()=>{paused=true};const resume=()=>{paused=false;resumeAt=performance.now()+1200};const manual=()=>{resumeAt=performance.now()+2400};const auto=(now:number)=>{const dt=Math.min(48,now-(lastAuto||now));lastAuto=now;if(!mobile.matches&&!reduced.matches&&!paused&&now>resumeAt&&document.visibilityState==="visible"){const period=el.children[projects.length]?(el.children[projects.length] as HTMLElement).offsetLeft-(el.children[0] as HTMLElement).offsetLeft:0;if(period>0){autoPosition=(autoPosition+dt*.035)%period;el.scrollLeft=autoPosition;}}else{autoPosition=el.scrollLeft}autoFrame=requestAnimationFrame(auto)};const draw=(now:number)=>{frame=0;const bounds=el.getBoundingClientRect();const response=1-Math.exp(-Math.min(64,now-(previous||now-16))/78);previous=now;let unsettled=false;Array.from(el.children).forEach((child,i)=>{const card=child as HTMLElement;const rect=card.getBoundingClientRect();const distance=(rect.left+rect.width/2-(bounds.left+bounds.width/2))/bounds.width;const target=reduced.matches?0:clamp(distance,-1,1);current[i]=mix(current[i],target,response);if(Math.abs(current[i]-target)>.001)unsettled=true;card.style.setProperty('--rail-turn',String(current[i]));});if(unsettled)frame=requestAnimationFrame(draw)};const schedule=()=>{if(!frame)frame=requestAnimationFrame(draw)};const wheel=(e:WheelEvent)=>{manual();if(e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?el.clientWidth:1);if((delta>0&&el.scrollLeft<el.scrollWidth-el.clientWidth-1)||(delta<0&&el.scrollLeft>1)){e.preventDefault();el.scrollLeft+=delta}};el.addEventListener('pointerenter',pause);el.addEventListener('pointerleave',resume);el.addEventListener('focusin',pause);el.addEventListener('focusout',resume);el.addEventListener('touchstart',manual,{passive:true});autoFrame=requestAnimationFrame(auto);el.addEventListener('scroll',schedule,{passive:true});el.addEventListener('wheel',wheel,{passive:false});window.addEventListener('resize',schedule);reduced.addEventListener('change',schedule);schedule();return()=>{cancelAnimationFrame(autoFrame);el.removeEventListener("pointerenter",pause);el.removeEventListener("pointerleave",resume);el.removeEventListener("focusin",pause);el.removeEventListener("focusout",resume);el.removeEventListener("touchstart",manual);cancelAnimationFrame(frame);el.removeEventListener('scroll',schedule);el.removeEventListener('wheel',wheel);window.removeEventListener('resize',schedule);reduced.removeEventListener('change',schedule)}},[expanded]);return (
    <section className="folio-other" id="other" ref={section}>
      <div className="folio-heading"><span>Case/02</span><h2>Other Projects</h2><button type="button" className="folio-view-all" aria-expanded={expanded} aria-controls="other-projects-list" onClick={()=>setExpanded(value=>!value)}><span>{expanded ? 'Show carousel' : 'View all work'}</span><ProjectArrow size={20} /></button></div>
      <div id="other-projects-list" className={expanded ? "folio-rail is-grid" : "folio-rail"} ref={rail} tabIndex={0} role="region" aria-label={expanded ? "All other projects" : "Other projects, horizontally scrollable"}>
        {(expanded ? projects : [...projects, ...projects]).map((project, index) => <OtherProjectCard key={`${project.title}-${index}`} index={index % projects.length} duplicate={index >= projects.length} />)}
      </div>
    </section>
  )
}
