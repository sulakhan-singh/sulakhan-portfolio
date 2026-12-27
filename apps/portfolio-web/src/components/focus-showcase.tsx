'use client';
import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { MousePointer2, Braces, Coffee, Sparkles } from 'lucide-react';
const areas=[
 {title:'Browser automation',icon:MousePointer2,description:'Maintainable end-to-end workflows, from page objects and fixtures to cross-browser execution.',tools:['Playwright','Selenium (basic)','Python','Pytest','Page Object Model']},
 {title:'API & performance',icon:Braces,description:'Validate REST responses and structured data, and explore repeatable performance scenarios.',tools:['Postman','REST APIs','Requests','JSON Schema','JMeter','SQL']},
 {title:'Java testing',icon:Coffee,description:'Java testing tools and frameworks for organizing, running and reporting automated tests.',tools:['Java (basic)','TestNG','JUnit','Maven','Gradle','Rest Assured']},
 {title:'Agentic AI',icon:Sparkles,description:'Explore structured AI-assisted testing, MCP tool interactions and evaluation of model responses.',tools:['Agentic AI','MCP','Playwright MCP','LLM evaluation','Prompt engineering']},
];
export function FocusShowcase(){
 const [active,setActive]=useState(0);const reduce=useReducedMotion();const area=areas[active];const Icon=area.icon;
 return <div className="focus-showcase">
  <div className="focus-tabs" aria-label="Engineering disciplines">{areas.map((a,i)=><button key={a.title} type="button" aria-pressed={i===active} onClick={()=>setActive(i)}><span>0{i+1}</span>{a.title}</button>)}</div>
  <AnimatePresence mode="wait"><motion.div key={area.title} className="focus-detail" initial={reduce?false:{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.25}}>
   <div className="focus-symbol"><Icon size={36} strokeWidth={1.35}/></div>
   <div><h3>{area.title}</h3><p>{area.description}</p><div className="tool-chips">{area.tools.map(t=><span key={t}>{t}</span>)}</div>{active===2&&<p className="focus-note">TestNG and related Java tools are included as areas of interest.</p>}</div>
  </motion.div></AnimatePresence>
 </div>
}

