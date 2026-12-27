'use client';
export default function ErrorPage({reset}:{error:Error;reset:()=>void}){return <div className="container page"><h1>Something went wrong</h1><button className="button secondary" onClick={reset}>Try again</button></div>}
