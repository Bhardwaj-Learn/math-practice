import type { AnswerRecord, Difficulty, MasteryRecord, TopicId } from '../types';
export const classification = (score:number) => score<50?'Needs Review':score<75?'Developing':score<90?'Good':'Mastered';
export const updateMastery = (current:MasteryRecord|undefined, answer:AnswerRecord):MasteryRecord => {
  const q=answer.question; const base=current ?? {id:`${answer.profileId}:${q.topicId}:${q.subtopicId}`,profileId:answer.profileId,topicId:q.topicId,subtopicId:q.subtopicId,totalAttempted:0,totalCorrect:0,totalIncorrect:0,recentResults:[],masteryScore:50,difficulty:1 as Difficulty,lastPracticed:'',consecutiveCorrect:0,consecutiveIncorrect:0,wasWeak:false,improved:false};
  const repeatedWrong=!answer.correct&&base.consecutiveIncorrect>0; const delta=answer.correct?(q.difficulty>=3?7:5):(answer.didntKnow?-4:repeatedWrong?-8:-7);
  const score=Math.max(0,Math.min(100,base.masteryScore+delta));
  const consecutiveCorrect=answer.correct?base.consecutiveCorrect+1:0, consecutiveIncorrect=answer.correct?0:base.consecutiveIncorrect+1;
  const difficulty=Math.max(1,Math.min(4,base.difficulty+(consecutiveCorrect>=4?1:0)-(consecutiveIncorrect>=2?1:0))) as Difficulty;
  const wasWeak=base.wasWeak||score<50;
  return {...base,totalAttempted:base.totalAttempted+1,totalCorrect:base.totalCorrect+(answer.correct?1:0),totalIncorrect:base.totalIncorrect+(answer.correct?0:1),recentResults:[...base.recentResults,answer.correct].slice(-10),masteryScore:score,difficulty,lastPracticed:answer.timestamp,consecutiveCorrect,consecutiveIncorrect,wasWeak,improved:wasWeak&&score>=75};
};
export const weightedSubtopic = <T extends {topicId:TopicId;subtopicId:string}>(items:T[], mastery:MasteryRecord[], rng=Math.random):T => {
  const weighted=items.map(item=>{const m=mastery.find(x=>x.topicId===item.topicId&&x.subtopicId===item.subtopicId); const score=m?.masteryScore??50; return {item,weight:score<50?60:score<75?25:15};});
  const total=weighted.reduce((a,b)=>a+b.weight,0); let pick=rng()*total;
  for(const entry of weighted){pick-=entry.weight;if(pick<=0)return entry.item;} return weighted[weighted.length-1].item;
};
