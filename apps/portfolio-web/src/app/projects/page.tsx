import type { Metadata } from 'next';
import { PageHead } from '@/components/page-head';
import { ProjectBrowser } from '@/components/project-browser';
import Link from 'next/link';
export const metadata:Metadata={title:'Projects'};
export default function Projects(){return <div className="container page"><PageHead eyebrow="PROJECT LIBRARY" title="Engineering Projects" description="Explore runnable automation frameworks, AI workflows and evaluation tools."/><Link className="outline-link" href="/demos" style={{marginBottom:20}}>Open demonstration lab →</Link><ProjectBrowser/></div>}

