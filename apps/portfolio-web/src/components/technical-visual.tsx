'use client';
import { motion, useReducedMotion } from 'framer-motion';
export function TechnicalVisual(){
 const reduced=useReducedMotion();
 return <motion.div initial={reduced?false:{opacity:0.75,y:6}} animate={{opacity:1,y:0}} transition={{duration:0.45}} className="technical-visual" aria-label="Illustration of connected quality engineering components" role="img">
  <div className="visual-top"><span><i/> SYSTEM OVERVIEW</span><span>FIG. 01</span></div>
  <svg className="network-svg" viewBox="0 0 520 340" fill="none" aria-hidden="true">
   <defs>
    <linearGradient id="line" x1="80" y1="40" x2="430" y2="300"><stop stopColor="#a65f56"/><stop offset="1" stopColor="#d8a46e"/></linearGradient>
    <radialGradient id="glow"><stop stopColor="#b97a66" stopOpacity=".32"/><stop offset="1" stopColor="#b97a66" stopOpacity="0"/></radialGradient>
   </defs>
   <ellipse cx="260" cy="174" rx="200" ry="151" fill="url(#glow)"/>
   <g stroke="#a58774" strokeWidth="1" opacity=".7">
    <ellipse cx="260" cy="174" rx="207" ry="101" transform="rotate(-16 260 174)" strokeDasharray="4 7"/>
    <ellipse cx="260" cy="174" rx="166" ry="78" transform="rotate(-16 260 174)"/>
    <ellipse cx="260" cy="174" rx="115" ry="54" transform="rotate(-16 260 174)" strokeDasharray="3 5"/>
    <path d="M53 226 467 112M91 80l338 185M260 31v280" strokeDasharray="3 6"/>
   </g>
   <g stroke="url(#line)" strokeWidth="1.6">
    <path d="m113 125 105 35m82 6 92-51m-92 78 88 39m-173-34-101 46"/>
    <path d="m113 125 1 119m278-129-4 117" opacity=".45" strokeDasharray="4 5"/>
   </g>
   <g fill="#4d3039" stroke="#bd8575" strokeWidth="1.5">
    <path d="m260 100 65 35v72l-65 37-65-37v-72l65-35Z"/>
    <path d="m195 135 65 38 65-38m-65 38v71" stroke="#d5a18c"/>
    <path d="m260 109 54 29-54 31-54-31 54-29Z" fill="#70434b"/>
   </g>
   <g stroke="#ffe5c5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m247 135 8 6-8 5m14 1 12-7"/></g>
   <g fill="#5d3a41" stroke="#c6917c" strokeWidth="1.3">
    <rect x="83" y="102" width="60" height="46" rx="10"/><rect x="84" y="222" width="60" height="45" rx="10"/>
    <rect x="363" y="91" width="60" height="46" rx="10"/><rect x="359" y="210" width="60" height="46" rx="10"/>
   </g>
   <g stroke="#ffe5c5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="m103 119-6 6 6 6m13-12 6 6-6 6m-4-15-5 18"/>
    <path d="m103 243 5 5 12-13"/>
    <path d="M385 107h15v15h-15zM389 111h7m-7 5h7"/>
    <path d="M379 232h20m-15-6v12m10-12v12"/>
   </g>
   <g fill="#e4b690"><circle cx="157" cy="198" r="3"/><circle cx="328" cy="73" r="3"/><circle cx="441" cy="172" r="3"/><circle cx="179" cy="275" r="3"/></g>
   <g fill="#775d50" fontSize="9" fontFamily="monospace" letterSpacing="1"><text x="78" y="92">AUTOMATION</text><text x="77" y="284">VALIDATION</text><text x="367" y="81">API</text><text x="370" y="274">AGENTS</text></g>
  </svg>
  <div className="visual-bottom"><span><i/> Quality engineering</span><span>CONNECTED MODULES</span></div>
 </motion.div>
}

