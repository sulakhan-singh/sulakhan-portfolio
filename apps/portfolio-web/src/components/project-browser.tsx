'use client';
import { useState } from 'react';
import { categories, filterProjects, projects } from '@/lib/projects';
import { ProjectCard } from './project-card';
export function ProjectBrowser(){
 const [category,setCategory]=useState('All Projects');const [query,setQuery]=useState('');
 const found=filterProjects(category,query);
 return <><label className="small" htmlFor="project-search">Search projects</label><input id="project-search" className="search-field" placeholder="Search by name or technology" value={query} onChange={e=>setQuery(e.target.value)}/>
 <div className="filter-bar" aria-label="Project categories">{categories.map(c=><button key={c} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}</div>
 <p className="small" aria-live="polite">{found.length} projects</p>
 <div className="project-grid" style={{marginTop:14}}>{found.map(p=><ProjectCard key={p.slug} project={p} index={projects.indexOf(p)}/>)}</div>
 {found.length===0&&<p>No matching projects. Try a different search or category.</p>}</>
}

