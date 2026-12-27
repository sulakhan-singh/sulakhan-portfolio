export function PageHead({eyebrow,title,description}:{eyebrow:string;title:string;description:string}){
 return <div className="page-head"><div className="eyebrow"><span className="eyebrow-line"/>{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>
}

