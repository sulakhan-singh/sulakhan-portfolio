import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { CinematicHero } from '@/components/cinematic-hero';
import { FocusShowcase } from '@/components/focus-showcase';
import { Reveal } from '@/components/reveal';
import { WorkFeature } from '@/components/work-feature';
import { projects } from '@/lib/projects';
import { certifications, skillGroups } from '@/lib/profile';
export default function Home(){
 return <>
  <CinematicHero/>
  <section id="focus" className="story-section focus-section"><div className="story-wrap">
   <Reveal><div className="story-label"><span>01</span> ENGINEERING FOCUS</div>
    <div className="story-heading"><h2>Engineering quality.<br/><span>Building intelligence.</span></h2><p>From browser automation to emerging AI workflows, my focus is on making software quality measurable and repeatable.</p></div>
   </Reveal>
   <Reveal><FocusShowcase/></Reveal>
   <Reveal className="tool-landscape"><div className="tool-landscape-head"><h3>Testing toolbox</h3><p>Additional frameworks and tools to explore.</p></div>
    <div className="tool-landscape-list">{skillGroups.filter(g=>g.level==='Tools to explore').map(g=><div key={g.name}><h4>{g.name}</h4><div className="tool-chips">{g.items.map(t=><span key={t}>{t}</span>)}</div></div>)}</div>
   </Reveal>
  </div></section>
  <section className="story-section work-section"><div className="story-wrap">
   <Reveal><div className="story-label"><span>02</span> SELECTED WORK</div>
    <div className="story-heading compact"><h2>Projects in focus.</h2><Link className="story-link" href="/projects">All projects <ArrowUpRight size={18}/></Link></div>
   </Reveal>
   <div className="work-list">{projects.slice(0,3).map((p,i)=><Reveal key={p.slug}><WorkFeature project={p} index={i}/></Reveal>)}</div>
  </div></section>
  <section className="story-section career-section"><div className="story-wrap">
   <Reveal><div className="story-label"><span>03</span> PROFESSIONAL JOURNEY</div>
    <div className="career-layout"><h2>Experience &<br/><span>learning.</span></h2><div className="career-lines">
     <article><div className="career-top"><span>EXPERIENCE</span><span>2025 — PRESENT</span></div><h3>QA Automation Engineer</h3><p>Chetu Inc. · October 2025 – Present</p><Link href="/experience" className="story-link">View experience <ArrowUpRight size={16}/></Link></article>
     <article><div className="career-top"><span>CERTIFICATIONS</span></div><h3>Continued learning</h3><p>{certifications.slice(0,3).map(c=>c[0]).join(' · ')}</p><Link href="/certifications" className="story-link">View certifications <ArrowUpRight size={16}/></Link></article>
    </div></div></Reveal>
  </div></section>
  <section className="contact-band"><div className="story-wrap"><Reveal><div className="story-label"><span>04</span> CONTACT</div><h2>Let’s connect.</h2><Link href="/contact" className="cinema-primary">Get in touch <ArrowUpRight size={18}/></Link></Reveal></div></section>
 </>
}

