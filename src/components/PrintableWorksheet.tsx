import { useState } from 'react';
import { subtopicName, topicName } from '../data/topics';
import type { Question, SessionConfig, UserProfile } from '../types';
import QuestionVisual from './QuestionVisual';

interface PrintableWorksheetProps {
  profile:UserProfile;
  config:SessionConfig;
  questions:Question[];
  onClose:()=>void;
}

const answerText=(question:Question)=>{
  const index=question.choices?.indexOf(question.answer)??-1;
  return index>=0?`${String.fromCharCode(65+index)}. ${question.answer}`:question.answer;
};

export default function PrintableWorksheet({profile,config,questions,onClose}:PrintableWorksheetProps){
  const [title,setTitle]=useState('Math Practice Worksheet');
  const [includeAnswers,setIncludeAnswers]=useState(true);
  const skills=[...new Set(questions.map(question=>`${topicName(question.topicId)}: ${subtopicName(question.topicId,question.subtopicId)}`))];
  const grades=[...new Set(questions.map(question=>question.curriculum.grade))].sort((a,b)=>a-b);
  const created=new Date().toLocaleDateString(undefined,{year:'numeric',month:'short',day:'numeric'});

  return <div className="worksheet-screen">
    <header className="print-toolbar">
      <button className="secondary" onClick={onClose}>← Back</button>
      <label>Worksheet title<input value={title} maxLength={70} onChange={event=>setTitle(event.target.value)}/></label>
      <label className="answer-key-toggle"><input type="checkbox" checked={includeAnswers} onChange={event=>setIncludeAnswers(event.target.checked)}/> Include answer key</label>
      <button className="primary" onClick={()=>window.print()}>Print / Save PDF</button>
    </header>
    <main className="worksheet-document">
      <section className="worksheet-questions">
        <header className="worksheet-header">
          <div><p>MATH PRACTICE</p><h1>{title.trim()||'Math Practice Worksheet'}</h1></div>
          <span>{questions.length} questions</span>
        </header>
        <div className="worksheet-fields"><span>Name: ______________________________</span><span>Date: __________________</span></div>
        <div className="worksheet-summary"><b>Grades {grades.join(', ')} · {config.style[0].toUpperCase()+config.style.slice(1)} session</b><span>{skills.join('  •  ')}</span></div>
        <p className="worksheet-instructions">Show your thinking. Write units where needed. For multiple-choice questions, circle the best answer.</p>
        <div className="worksheet-question-list">{questions.map((question,index)=><article className={`worksheet-question ${question.visual?'has-visual':''}`} key={question.id}>
          <div className="worksheet-question-number">{index+1}</div>
          <div className="worksheet-question-content">
            <small>{topicName(question.topicId)} · {subtopicName(question.topicId,question.subtopicId)}</small>
            <h2>{question.prompt}</h2>
            {question.visual&&<div className="worksheet-visual"><QuestionVisual visual={question.visual}/></div>}
            {question.choices?<ol className="worksheet-choices" type="A">{question.choices.map(choice=><li key={choice}>{choice}</li>)}</ol>:<div className="worksheet-answer-lines"><i/><i/></div>}
          </div>
        </article>)}</div>
        <footer className="worksheet-footer">Prepared for {profile.name} · Generated {created} · Questions are generated from the values shown.</footer>
      </section>
      {includeAnswers&&<section className="worksheet-answer-key">
        <header className="worksheet-header"><div><p>TEACHER / CAREGIVER COPY</p><h1>{title.trim()||'Math Practice Worksheet'} - Answer Key</h1></div><span>{questions.length} answers</span></header>
        <div className="worksheet-answer-grid">{questions.map((question,index)=><article key={question.id}>
          <b>{index+1}. {answerText(question)}</b>
          <small>{topicName(question.topicId)} · {subtopicName(question.topicId,question.subtopicId)}</small>
          <p>{question.explanation}</p>
        </article>)}</div>
        <footer className="worksheet-footer">Answer key · Generated {created}</footer>
      </section>}
    </main>
  </div>;
}
