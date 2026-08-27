import { useState } from 'react';
import { LESSONS, type LearningPath } from '../data/lessons';
import type { Grade, TopicId } from '../types';
import './Lessons.css';

interface LessonsProps { onPractice?:(topicId:TopicId,subtopicId:string,grade:Grade)=>void }

export default function Lessons({onPractice}:LessonsProps){
  const [path,setPath]=useState<LearningPath>('base');
  const [baseGrade,setBaseGrade]=useState<Grade>(1);
  const [open,setOpen]=useState<string>(LESSONS.find(x=>x.path==='base'&&x.grade===1)!.id);
  const [checkAnswers,setCheckAnswers]=useState<Record<string,string>>({});
  const lessons=LESSONS.filter(x=>x.path===path&&(path==='advanced'||x.grade===baseGrade));
  const choosePath=(next:LearningPath)=>{setPath(next);setOpen(LESSONS.find(x=>x.path===next&&(next==='advanced'||x.grade===baseGrade))!.id);};
  const chooseBaseGrade=(grade:Grade)=>{setBaseGrade(grade);setOpen(LESSONS.find(x=>x.path==='base'&&x.grade===grade)!.id);};
  return <div className="page lesson-page">
    <section className="page-title"><p className="eyebrow">LEARN • SEE • TRY • CHECK</p><h1>Understand it before you practise it.</h1><p>Study a concept, follow a model, try it with guidance, then check your understanding.</p></section>
    <div className="path-picker" role="group" aria-label="Learning path">
      <button className={path==='base'?'selected':''} onClick={()=>choosePath('base')}><span>1–5</span><div><b>Base</b><small>Grade 1 and 2 study modules available</small></div></button>
      <button className={path==='advanced'?'selected':''} onClick={()=>choosePath('advanced')}><span>6–9</span><div><b>Advanced</b><small>Grades 6–9 concept previews</small></div></button>
    </div>
    {path==='base'&&<div className="grade-picker" aria-label="Choose a Base grade">
      {([1,2,3,4,5] as Grade[]).map(grade=>{const available=LESSONS.some(x=>x.path==='base'&&x.grade===grade);return <button key={grade} disabled={!available} className={baseGrade===grade?'selected':''} onClick={()=>available&&chooseBaseGrade(grade)}><b>Grade {grade}</b><small>{available?'Study module':'Planned'}</small></button>})}
    </div>}
    {path==='base'?<div className="lesson-progress-note"><div><b>Grade {baseGrade} study module</b><p>Seven lessons cover all six Ontario mathematics strands with explanations, models, guided work, and checks. Grades 3–5 will follow in sequence.</p></div><span>{lessons.length} lessons</span></div>:<div className="lesson-notice"><b>Advanced path preview</b><p>These cards show the future format. Complete study modules and aligned practice will be built after the Base pathway.</p></div>}
    <div className="lesson-layout">
      <aside className="lesson-index" aria-label="Lesson list">{lessons.map((lesson,index)=><button className={open===lesson.id?'selected':''} onClick={()=>setOpen(lesson.id)} key={lesson.id}><small>{path==='base'?'Lesson '+(index+1)+' · Grade '+lesson.grade:'Grade '+lesson.grade+' preview'}</small><b>{lesson.title}</b><em>Strand {lesson.strand}</em></button>)}</aside>
      <section>{lessons.map((lesson,index)=>{const selected=checkAnswers[lesson.id],correct=selected===lesson.check.answer;return <article className={'lesson-card '+(open===lesson.id?'open':'')} key={lesson.id}>
        <button className="lesson-heading" onClick={()=>setOpen(lesson.id)} aria-expanded={open===lesson.id}><span><small>{path==='base'?'GRADE '+lesson.grade+' · LESSON '+(index+1):'GRADE '+lesson.grade+' PREVIEW'} · STRAND {lesson.strand}</small><b>{lesson.title}</b><em>{lesson.strandName} · {lesson.duration}</em></span><i>{open===lesson.id?'−':'+'}</i></button>
        {open===lesson.id&&<div className="lesson-body">
          <p className="lesson-summary">{lesson.summary}</p>
          <section className="lesson-goals"><p className="eyebrow">BY THE END, YOU CAN</p><ul>{lesson.objectives.map(goal=><li key={goal}>✓ {goal}</li>)}</ul></section>
          <h3>Key ideas</h3><ul>{lesson.concepts.map(concept=><li key={concept}>{concept}</li>)}</ul>
          <section className="vocabulary"><h3>Words to know</h3><div>{lesson.vocabulary.map(item=><dl key={item.term}><dt>{item.term}</dt><dd>{item.meaning}</dd></dl>)}</div></section>
          <section className="concept-model"><p className="eyebrow">SEE THE IDEA</p><h3>{lesson.model.title}</h3><div className="model-items">{lesson.model.items.map(item=><span key={item}>{item}</span>)}</div><p>{lesson.model.caption}</p></section>
          <div className="worked-example"><p className="eyebrow">WORKED EXAMPLE</p><h3>{lesson.example.prompt}</h3><ol>{lesson.example.steps.map(step=><li key={step}>{step}</li>)}</ol><b className="example-answer">Answer: {lesson.example.answer}</b></div>
          <section className="guided-practice"><p className="eyebrow">TRY WITH GUIDANCE</p><h3>{lesson.guidedPractice.prompt}</h3><details><summary>Need a hint?</summary><p>{lesson.guidedPractice.hint}</p></details><details><summary>Show the answer</summary><p>{lesson.guidedPractice.answer}</p></details></section>
          <section className="knowledge-check"><p className="eyebrow">QUICK KNOWLEDGE CHECK</p><h3>{lesson.check.prompt}</h3><div>{lesson.check.choices.map((choice,choiceIndex)=><button key={choice} className={selected===choice?(correct?'correct':'wrong'):''} disabled={!!selected} onClick={()=>setCheckAnswers(current=>({...current,[lesson.id]:choice}))}><kbd>{String.fromCharCode(65+choiceIndex)}</kbd>{choice}</button>)}</div>{selected&&<p className={'check-feedback '+(correct?'correct':'wrong')}><b>{correct?'Correct.':'Not quite.'}</b> {lesson.check.explanation}</p>}</section>
          <div className="misconception"><b>Watch for this misconception</b><p>{lesson.misconception}</p></div>
          {lesson.practiceLinks.length>0&&<section className="lesson-practice"><div><p className="eyebrow">NEXT STEP</p><h3>Practise this lesson</h3><p>Use a focused question set to strengthen the skill.</p></div><div>{lesson.practiceLinks.map(link=><button key={link.topicId+':'+link.subtopicId} disabled={!link.available} onClick={()=>link.available&&onPractice?.(link.topicId,link.subtopicId,lesson.grade)}>{link.available?link.label+' →':link.label+' · planned'}</button>)}</div></section>}
        </div>}
      </article>})}</section>
    </div>
    <section className="teaching-framework"><p className="eyebrow">THE STUDY SEQUENCE</p><h2>Learn → See → Try → Check → Practise</h2><p>Each complete lesson introduces one connected idea, makes the reasoning visible, provides guided support, checks understanding, and then links to reviewed practice when that generator is ready.</p></section>
  </div>;
}
