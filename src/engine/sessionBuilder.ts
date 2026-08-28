import { availableSubtopics } from '../data/topics';
import type { Difficulty, Grade, MasteryRecord, Question, SessionConfig, TopicId } from '../types';
import { generateQuestion, tutorQuestion } from './generators';
import { weightedSubtopic } from './mastery';

interface BuildSessionOptions {
  config:SessionConfig;
  mastery:MasteryRecord[];
  profileId:string;
  baseline?:boolean;
}

const matchesSelection=(config:SessionConfig,topicId:TopicId,subtopicId:string)=>{
  if(config.topicIds.length&&config.topicIds.length===config.subtopicIds.length)return config.topicIds.some((selectedTopic,index)=>selectedTopic===topicId&&config.subtopicIds[index]===subtopicId);
  return(!config.topicIds.length||config.topicIds.includes(topicId))&&(!config.subtopicIds.length||config.subtopicIds.includes(subtopicId));
};

export function availableSessionGrades(config:SessionConfig):Grade[]{
  const grades=availableSubtopics
    .filter(skill=>matchesSelection(config,skill.topicId,skill.id))
    .flatMap(skill=>skill.grades)
    .filter(grade=>grade<=8);
  return ([1,2,3,4,5,6,7,8] as Grade[]).filter(grade=>grades.includes(grade));
}

export function buildSessionQuestions({config,mastery,profileId,baseline=false}:BuildSessionOptions):Question[]{
  let questions:Question[]=[];
  const seen=new Set<string>();
  const profileMastery=mastery.filter(record=>record.profileId===profileId);
  const make=(topicId:TopicId,subtopicId:string,difficulty:Difficulty)=>{
    let question=generateQuestion(topicId,subtopicId,difficulty,{grade:config.grade});
    for(let attempt=0;attempt<8&&seen.has(question.generator.fingerprint);attempt++)question=generateQuestion(topicId,subtopicId,difficulty,{grade:config.grade});
    seen.add(question.generator.fingerprint);
    return question;
  };

  if(baseline){
    const pool=[...availableSubtopics.filter(skill=>skill.topicId!=='word'&&(!config.grade||skill.grades.includes(config.grade)))].sort(()=>Math.random()-.5);
    if(!pool.length)return questions;
    for(let index=0;index<35;index++){
      const item=pool[index%pool.length];
      questions.push(make(item.topicId,item.id,(index<10?1:index<27?2:3) as Difficulty));
    }
    return questions;
  }

  if(config.style==='challenge'||config.mix==='tutor')return Array.from({length:config.count},(_,index)=>tutorQuestion(index%15,{grade:config.grade}));

  const eligible=availableSubtopics
    .filter(skill=>matchesSelection(config,skill.topicId,skill.id)&&(!config.grade||skill.grades.includes(config.grade)))
    .map(skill=>({...skill,subtopicId:skill.id}));
  if(!eligible.length)return questions;

  for(let index=0;index<config.count;index++){
    const item=config.style==='adaptive'||config.style==='weak'
      ?weightedSubtopic(eligible,profileMastery)
      :eligible[Math.floor(Math.random()*eligible.length)];
    const record=profileMastery.find(row=>row.topicId===item.topicId&&row.subtopicId===item.subtopicId);
    questions.push(make(item.topicId,item.subtopicId,(config.style==='standard'?2:record?.difficulty??2) as Difficulty));
  }
  return questions;
}
