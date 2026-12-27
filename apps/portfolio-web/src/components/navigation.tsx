'use client';
import Link from 'next/link';
import { profile } from '@/lib/profile';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
const links=[['About','/about'],['Skills','/skills'],['Projects','/projects'],['Experience','/experience'],['Certifications','/certifications'],['Contact','/contact']];
export function Navigation(){
 const path=usePathname();const [open,setOpen]=useState(false);
 return <header className="site-header"><div className="nav-wrap">
  <Link href="/" className="brand" onClick={()=>setOpen(false)}><span className="brand-monogram">S<span>.</span></span><span className="brand-name">Sulakhan Singh<small>PORTFOLIO</small></span></Link>
  <nav className={open?'nav-links open':'nav-links'} aria-label="Main navigation">
   {links.map(([label,url])=><Link key={url} href={url} aria-current={path.startsWith(url)?'page':undefined} className={path.startsWith(url)?'active':''} onClick={()=>setOpen(false)}>{label}</Link>)}
  </nav>
  {profile.resume&&<a className="nav-resume" href={profile.resume} download>Resume <ArrowUpRight size={15}/></a>}
  <button className="menu-toggle" aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
 </div></header>
}

