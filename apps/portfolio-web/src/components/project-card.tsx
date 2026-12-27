import Link from 'next/link';
import { ArrowUpRight, Github } from 'lucide-react';
import type { Project } from '@/lib/projects';
export function ProjectArt({index=0}:{index?:number}){
 const color=['#f2c6a5','#e6d49f','#e2b1a6','#f2bc88'][index%4];
 return <div className={'project-art art-'+index%4} aria-hidden="true">
  <svg viewBox="0 0 300 110" fill="none">
   <g stroke={color} opacity=".25"><path d="M0 85h300M0 55h300M0 25h300M30 0v110m40-110v110m40-110v110m40-110v110m40-110v110m40-110v110m40-110v110"/></g>
   {index%4===0?<g stroke={color} strokeWidth="1.5"><rect x="87" y="19" width="126" height="75" rx="7" fill="#593541"/><path d="M87 35h126m-111-8h3m5 0h3m5 0h3"/><rect x="101" y="46" width="35" height="34" rx="3"/><path d="M148 49h48m-48 12h36m-36 12h42"/></g>:
   index%4===1?<g stroke={color} strokeWidth="1.5"><rect x="77" y="39" width="43" height="32" rx="6" fill="#4c5037"/><rect x="180" y="39" width="43" height="32" rx="6" fill="#4c5037"/><path d="M120 55h60m-33-7 8 7-8 7"/><path d="m88 49 5 6-5 6m11 0h8m84-12h14m-14 6h14m-14 6h9"/></g>:
   index%4===2?<g stroke={color} strokeWidth="1.5"><path d="m150 15 42 23v34l-42 24-42-24V38l42-23Z" fill="#633c43"/><path d="m108 38 42 24 42-24m-42 24v34m-16-57 16 9 16-9"/></g>:
   <g stroke={color} strokeWidth="1.5"><rect x="89" y="23" width="122" height="68" rx="7" fill="#62412e"/><path d="m106 44 9 8-9 8m18 4h28m14-19h30m-30 10h22m-22 10h27"/></g>}
  </svg>
 </div>
}
export function ProjectCard({project,index=0}:{project:Project;index?:number}){
 return <article className="project-card"><ProjectArt index={index}/><div className="card-body">
  <div className="card-meta"><span>{project.category}</span><span className="status"><i/> {project.status}</span></div>
  <h3><Link href={'/projects/'+project.slug}>{project.name}</Link></h3><p>{project.short}</p>
  <div className="tag-row">{project.tags.map(t=><span key={t}>{t}</span>)}</div>
  <div className="demo-controls"><Link className="text-link" href={'/projects/'+project.slug}>View project <ArrowUpRight size={15}/></Link>{project.repo&&<a className="text-link" href={project.repo}><Github size={15}/> Repository</a>}</div>
 </div></article>
}

