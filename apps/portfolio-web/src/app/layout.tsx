import type { Metadata } from 'next';
import { Navigation } from '@/components/navigation';
import { Mark } from '@/components/mark';
import Link from 'next/link';
import './globals.css';
export const metadata:Metadata={title:{default:'Sulakhan Singh | QA Automation Engineer',template:'%s | Sulakhan Singh'},description:'A QA automation engineering portfolio exploring Playwright, Selenium, TestNG, Python, API testing and agentic AI.',openGraph:{title:'Sulakhan Singh | QA Engineering',description:'Automation engineering and intelligent quality workflows.',type:'website'}};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en"><body><a className="skip-link" href="#main">Skip to content</a><Navigation/><main id="main">{children}</main><footer className="site-footer"><div className="footer-inner"><div className="footer-brand"><Mark size={30}/><span>Sulakhan Singh</span></div><span>QA Automation · Agentic AI</span><Link href="/demos">Live demos</Link><Link href="/assistant">Portfolio assistant</Link><Link href="/github">GitHub</Link><Link href="/contact">Get in touch ↗</Link></div></footer></body></html>
}

