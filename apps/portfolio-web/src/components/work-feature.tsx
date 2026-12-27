import Link from 'next/link';
import { ArrowUpRight, Boxes, Braces, Sparkles } from 'lucide-react';
import type { Project } from '@/lib/projects';
export function WorkFeature({project,index}:{project:Project;index:number}){
 const Icon=[Boxes,Braces,Sparkles][index%3];
 return <Link href={'/projects/'+project.slug} className={'work-feature work-tone-'+index%3}>
  <div className="work-art" aria-hidden="true"><div className="work-art-orbit"/><div className="work-art-core"><Icon size={54} strokeWidth={1.2}/></div></div>
  <div className="work-copy"><div className="work-meta"><span>0{index+1} / {project.category}</span><ArrowUpRight size={20}/></div>
   <h3>{project.name}</h3><p>{project.short}</p><div className="tool-chips">{project.tags.map(t=><span key={t}>{t}</span>)}</div>
  </div>
 </Link>
}

