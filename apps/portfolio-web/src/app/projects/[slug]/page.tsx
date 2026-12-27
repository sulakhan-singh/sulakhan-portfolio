import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { projects } from '@/lib/projects';
import { PageHead } from '@/components/page-head';
import { ProjectArt } from '@/components/project-card';
import Link from 'next/link';
import Image from 'next/image';
import { guides } from '@/lib/project-guides';
const sampleReports:Record<string,string>={};
export function generateStaticParams(){return projects.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;return {title:projects.find(p=>p.slug===slug)?.name||'Project'}}
export default async function ProjectDetail({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const p=projects.find(x=>x.slug===slug);if(!p)notFound();
 const guide=guides[slug];
 return <div className="container page"><Link className="back-link" href="/projects">← All projects</Link><PageHead eyebrow={p.category.toUpperCase()} title={p.name} description={p.short}/>
 <div className="split-panels"><div className="stack"><section className="content-card"><h2>Overview</h2><p>This independent demonstration explores {p.category.toLowerCase()} through a reproducible local workflow. The source is available in the project repository when its URL is configured.</p><div className="tag-section">{p.tags.map(t=><span className="hero-tags" key={t}>{t}</span>)}</div></section>
 <section className="content-card"><h2>Architecture</h2><div className="diagram">{p.flow.map((n,i)=><span key={n}>{n}{i<p.flow.length-1&&<b> →</b>}</span>)}</div></section>
 <section className="content-card"><h2>Features & objectives</h2><ul>{p.features.map(x=><li key={x}>{x}</li>)}</ul></section>
 <section className="content-card"><h2>Folder structure</h2><pre className="code">{guide.files}</pre></section>
 <section className="content-card"><h2>Sample test scenario</h2><p>{guide.sample}</p></section>
 {['ecommerce-automation','cross-browser-automation','autonomous-ai-testing-agent','playwright-mcp-assistant'].includes(slug)&&<section className="content-card"><h2>Demo application</h2><p>Inventory view from the shared local shop.</p><Image className="demo-screenshot" src="/screenshots/demo-shop-inventory.png" width={1100} height={760} alt="Local demo shop inventory showing three products"/></section>}
 <section className="content-card"><h2>Run locally</h2><p>From the repository root, create a Python environment and install the project dependencies.</p><pre className="code">{'git clone '+(p.repo||'<repository-url>')+'\ncd '+p.slug+'\npython -m pip install -r requirements.txt\n'+guide.setup}</pre><Link href="/demos" className="text-link">Open interactive demos →</Link></section>
 <section className="content-card"><h2>Execution reports</h2><p>After running the commands, inspect <code>{guide.report}</code>.</p>{sampleReports[slug]&&<a className="text-link" href={'/reports/'+sampleReports[slug]}>View recorded sample output ↗</a>}</section>
 </div><aside className="stack"><ProjectArt index={projects.indexOf(p)}/><section className="content-card"><h2>Technical learning</h2><p>{p.learning}</p></section><section className="content-card"><h2>Source & reports</h2><p>See the included project README for setup, sample cases and generated report locations.</p>{p.repo&&<a className="text-link" href={p.repo}>GitHub repository ↗</a>}</section></aside></div></div>
}

