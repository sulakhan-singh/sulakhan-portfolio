'use client';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, Download, Volume2, Square } from 'lucide-react';
import { profile } from '@/lib/profile';
import { AvatarPerformance } from './avatar-performance';
import { TestRunBackdrop } from './test-run-backdrop';
import { useWelcomeNarration } from './use-welcome-narration';
export function CinematicHero(){
 const ref=useRef<HTMLElement>(null);const reduce=useReducedMotion();
 const {status,greeting,speechCue,voices,selectedVoice,setVoice,voiceKey,play,stop}=useWelcomeNarration();
 const speaking=status==='playing';
 const {scrollYProgress}=useScroll({target:ref,offset:['start start','end start']});
 const opacity=useTransform(scrollYProgress,[0,.8],[1,.2]);
 const enter=(delay:number)=>({initial:reduce?false:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{duration:.75,delay,ease:[.22,1,.36,1] as const}});
 return <section ref={ref} className="cinema-hero">
  <div className="cinema-atmosphere" aria-hidden="true"/>
  <div className="cinema-inner">
   <motion.div className="cinema-copy" style={reduce?undefined:{opacity}}>
    <motion.div className="cinema-kicker" {...enter(.05)}><span className="kicker-dot"/> Hello, I’m</motion.div>
    <motion.h1 {...enter(.12)}>Sulakhan<br/><span>Singh</span></motion.h1>
    <motion.p className="cinema-role" {...enter(.21)}>QA Automation Engineer <span> / </span> Agentic AI</motion.p>
    <motion.p className="cinema-intro" {...enter(.29)}>At Chetu Inc., I build web test automation with Playwright and Python. I’m also exploring AI-assisted quality engineering.</motion.p>
    <motion.div className="cinema-actions" {...enter(.37)}>
     <Link className="cinema-primary" href="/projects">Explore my work <ArrowUpRight size={18}/></Link>
     {profile.resume&&<a className="cinema-secondary" href={profile.resume} download><Download size={17}/> Resume</a>}
    </motion.div>
    <motion.div className="voice-intro" {...enter(.43)} data-voice-control>
     <button type="button" onClick={speaking?stop:play} aria-pressed={speaking} disabled={status==='unavailable'}>{speaking?<Square size={15}/>:<Volume2 size={17}/>} {speaking?'Stop introduction':'Hear my introduction'}</button>
     {voices.length>0&&<details className="voice-settings"><summary>Voice settings</summary><label>Welcome voice <select value={selectedVoice} onChange={event=>setVoice(event.target.value)}><option value="">Automatic male voice</option>{voices.map(voice=><option key={voiceKey(voice)} value={voiceKey(voice)}>{voice.name} ({voice.lang})</option>)}</select></label></details>}
     {status==='unavailable'&&<span role="status">Voice playback is unavailable in this browser.</span>}
     {status==='voice-missing'&&<span role="status">{voices.length?'Choose a voice in Voice settings to hear the introduction.':'No English voice is available on this device yet.'}</span>}
     {status==='failed'&&<span role="status">Voice playback failed. Please try again.</span>}
    </motion.div>
    <motion.div className="cinema-tools" {...enter(.5)} aria-label="Testing tools">{['Playwright','Selenium','TestNG','Python','Pytest','API testing'].map(tool=><span key={tool}>{tool}</span>)}</motion.div>
   </motion.div>
   <div className="portrait-stage">
    <div className="avatar-halo" aria-hidden="true"/><TestRunBackdrop/><div className="avatar-floor" aria-hidden="true"/>
    <div className="avatar-motion"><AvatarPerformance speaking={speaking} greeting={greeting} speechCue={speechCue}/></div>
    <div className="portrait-caption"><span><i/> INTERACTIVE AVATAR</span><span>01 / 01</span></div>
   </div>
  </div>
  <div className="cinema-bottom"><a href="#focus"><span className="scroll-icon"><ArrowDown size={15}/></span> Scroll to explore</a><span>PLAYWRIGHT · SELENIUM · TESTNG · AI</span></div>
 </section>
}

