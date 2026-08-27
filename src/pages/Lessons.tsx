import { useState } from 'react';
import { LESSONS, type LearningPath } from '../data/lessons';
import './Lessons.css';

export default function Lessons(){
  const [path,setPath]=useState<LearningPath>('base');
  const [open,setOpen]=useState<string>(LESSONS.find(x=>x.path==='base')!.id);
  const lessons=LESSONS.filter(x=>x.path===path);
  const choosePath=(next:LearningPath)=>{setPath(next);setOpen(LESSONS.find(x=>x.path===next)!.id);};
  return <div className="page lesson-page">
    <section className="page-title"><p className="eyebrow">CONCEPT LESSONS</p><h1>Understand it before you practise it.</h1><p>Short explanations, worked examples, and common misconceptions.</p></section>
    <div className="path-picker" role="group" aria-label="Learning path">
      <button className={path==='base'?'selected':''} onClick={()=>choosePath('base')}><span>1–5</span><div><b>Base</b><small>Grades 1–5 foundations</small></div></button>
      <button className={path==='advanced'?'selected':''} onClick={()=>choosePath('advanced')}><span>6–9</span><div><b>Advanced</b><small>Grades 6–9 concepts</small></div></button>
    </div>
    {path==='advanced'&&<div className="lesson-notice"><b>Advanced path preview</b><p>The lesson foundation is available now. Full adaptive question coverage will be added curriculum strand by curriculum strand.</p></div>}
    <div className="lesson-layout">
      <aside className="lesson-index">{lessons.map(l=><button className={open===l.id?'selected':''} onClick={()=>setOpen(l.id)} key={l.id}><small>{l.topic}</small><b>{l.title}</b></button>)}</aside>
      <section>{lessons.map(l=><article className={`lesson-card ${open===l.id?'open':''}`} key={l.id}>
        <button className="lesson-heading" onClick={()=>setOpen(l.id)}><span><small>{l.topic}</small><b>{l.title}</b></span><i>{open===l.id?'−':'+'}</i></button>
        {open===l.id&&<div className="lesson-body"><p className="lesson-summary">{l.summary}</p><h3>Key ideas</h3><ul>{l.concepts.map(c=><li key={c}>{c}</li>)}</ul><div className="worked-example"><p className="eyebrow">WORKED EXAMPLE</p><h3>{l.example.prompt}</h3><ol>{l.example.steps.map(s=><li key={s}>{s}</li>)}</ol><b className="example-answer">Answer: {l.example.answer}</b></div><div className="misconception"><b>Watch for this misconception</b><p>{l.misconception}</p></div></div>}
      </article>)}</section>
    </div>
    <section className="teaching-framework"><p className="eyebrow">WHEN EXPLAINING A CONCEPT</p><h2>Diagnose → Simplify → Show → Practice → Check</h2><p>Start from the learner’s exact misunderstanding. Use a concrete or visual model, demonstrate one clear example, practise together, then ask the learner to explain the idea back.</p></section>
  </div>;
}
