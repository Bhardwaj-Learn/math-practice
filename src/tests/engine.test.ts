import { describe, expect, it } from 'vitest';
import { generateQuestion, TUTOR_SCENARIOS } from '../engine/generators';
import { equivalentFraction, isCorrectAnswer, simplify } from '../engine/math';
import { updateMastery, weightedSubtopic } from '../engine/mastery';
import type { AnswerRecord, MasteryRecord } from '../types';

describe('fraction arithmetic',()=>{
  it('simplifies and accepts equivalent answers',()=>{expect(simplify(18,24)).toEqual([3,4]);expect(equivalentFraction('3/4','6/8')).toBe(true);expect(isCorrectAnswer({type:'fraction',answer:'2/3'},'8/12')).toBe(true);});
  it('generates internally consistent fraction questions',()=>{for(let i=0;i<250;i++){const q=generateQuestion('fractions','adding-fractions',2);expect(q.answer).toMatch(/^\d+\/\d+$/);const[n,d]=q.answer.split('/').map(Number);expect(d).toBeGreaterThan(0);expect(Number.isFinite(n/d)).toBe(true);}});
});
describe('validated generators',()=>{
  it('creates valid triangle angles',()=>{for(let i=0;i<300;i++){const q=generateQuestion('geometry','angles-in-triangles',2);const shown=[...q.prompt.matchAll(/(\d+)°/g)].map(x=>Number(x[1]));expect(shown[0]+shown[1]+Number(q.answer)).toBe(180);expect(Number(q.answer)).toBeGreaterThan(0);}});
  it('derives area, volume, algebra and conversions from shown values',()=>{for(const [topic,sub] of [['geometry','area'],['geometry','triangle-area'],['geometry','volume'],['algebra','two-step-equations'],['algebra','order-of-operations'],['measurement','unit-conversions']] as const)for(let i=0;i<100;i++){const q=generateQuestion(topic,sub,2);expect(Number.isFinite(Number(q.answer))).toBe(true);expect(q.prompt).not.toContain('undefined');}});
  it('has at least 15 teaching misconceptions',()=>expect(TUTOR_SCENARIOS.length).toBeGreaterThanOrEqual(15));
});
describe('mastery and adaptation',()=>{
  const question=generateQuestion('decimals','comparing-decimals',2);
  const record=(correct:boolean,didntKnow=false):AnswerRecord=>({id:'a',profileId:'p',question,answer:'x',correct,didntKnow,timestamp:new Date().toISOString()});
  it('changes gradually and treats I do not know less harshly',()=>{const wrong=updateMastery(undefined,record(false));const unknown=updateMastery(undefined,record(false,true));expect(wrong.masteryScore).toBe(43);expect(unknown.masteryScore).toBe(46);expect(updateMastery(undefined,record(true)).masteryScore).toBe(55);});
  it('increases difficulty after four correct answers',()=>{let m:MasteryRecord|undefined;for(let i=0;i<4;i++)m=updateMastery(m,record(true));expect(m!.difficulty).toBe(2);});
  it('selects weak skills more often',()=>{const items=[{topicId:'decimals' as const,subtopicId:'weak'},{topicId:'decimals' as const,subtopicId:'strong'}],mastery=[{id:'w',profileId:'p',topicId:'decimals' as const,subtopicId:'weak',masteryScore:30},{id:'s',profileId:'p',topicId:'decimals' as const,subtopicId:'strong',masteryScore:95}] as MasteryRecord[];let weak=0;for(let i=0;i<1000;i++)if(weightedSubtopic(items,mastery).subtopicId==='weak')weak++;expect(weak).toBeGreaterThan(700);});
});
