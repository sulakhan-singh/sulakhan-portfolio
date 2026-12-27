import { PageHead } from '@/components/page-head';
import { DemoLab } from '@/components/demo-lab';
import Link from 'next/link';
export const metadata={title:'Demonstrations'};
export default function Demos(){return <div className="container page"><PageHead eyebrow="INTERACTIVE LAB" title="Working demonstrations" description="Run real local web handlers and inspect their responses. Browser and MCP demonstrations run from the included Python projects."/><DemoLab/><section className="content-card" style={{marginTop:18}}><h2>Browser & agent demonstrations</h2><p>Use the project READMEs to run Playwright, the structured browser agent and the MCP client on your machine.</p><Link className="text-link" href="/projects">Browse project instructions →</Link></section></div>}

