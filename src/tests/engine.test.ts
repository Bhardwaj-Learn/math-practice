import { describe, expect, it } from 'vitest';
import { generateQuestion, TUTOR_SCENARIOS } from '../engine/generators';
import { BASE_CURRICULUM, PRACTICE_SKILL_METADATA, coverageCounts } from '../data/curriculum';
import { allSubtopics, availableSubtopics } from '../data/topics';
import { LESSONS } from '../data/lessons';
import { equivalentFraction, isCorrectAnswer, simplify } from '../engine/math';
import { updateMastery, weightedSubtopic } from '../engine/mastery';
import { availableSessionGrades, buildSessionQuestions } from '../engine/sessionBuilder';
import type { AnswerRecord, MasteryRecord, SessionConfig } from '../types';

describe('fraction arithmetic',()=>{
  it('simplifies and accepts equivalent answers',()=>{expect(simplify(18,24)).toEqual([3,4]);expect(equivalentFraction('3/4','6/8')).toBe(true);expect(isCorrectAnswer({type:'fraction',answer:'2/3'},'8/12')).toBe(true);});
  it('generates internally consistent fraction questions',()=>{for(let i=0;i<250;i++){const q=generateQuestion('fractions','adding-fractions',2);expect(q.answer).toMatch(/^\d+\/\d+$/);const[n,d]=q.answer.split('/').map(Number);expect(d).toBeGreaterThan(0);expect(Number.isFinite(n/d)).toBe(true);}});
});
describe('validated generators',()=>{
  it('creates valid triangle angles',()=>{for(let i=0;i<300;i++){const q=generateQuestion('geometry','angles-in-triangles',2);const shown=[...q.prompt.matchAll(/(\d+)°/g)].map(x=>Number(x[1]));expect(shown[0]+shown[1]+Number(q.answer)).toBe(180);expect(Number(q.answer)).toBeGreaterThan(0);}});
  it('derives area, volume, algebra and conversions from shown values',()=>{for(const [topic,sub] of [['geometry','area'],['geometry','triangle-area'],['geometry','volume'],['algebra','two-step-equations'],['algebra','order-of-operations'],['measurement','unit-conversions']] as const)for(let i=0;i<100;i++){const q=generateQuestion(topic,sub,2);expect(Number.isFinite(Number(q.answer))).toBe(true);expect(q.prompt).not.toContain('undefined');}});
  it('has at least 15 teaching misconceptions',()=>expect(TUTOR_SCENARIOS.length).toBeGreaterThanOrEqual(15));
});
describe('Grade 6–8 generator families',()=>{
  it('calculates Grade 7 circumference and area from the circle diagram',()=>{
    for(const subtopic of ['circle-circumference','circle-area'])for(let seed=0;seed<250;seed++){
      const question=generateQuestion('geometry',subtopic,3,{seed,grade:7});
      expect(question.curriculum.grade).toBe(7);
      expect(question.curriculum.path).toBe('advanced');
      expect(question.visual?.type).toBe('circle-diagram');
      const visual=question.visual!;
      expect(visual.type).toBe('circle-diagram');
      if(visual.type!=='circle-diagram')continue;
      const radius=visual.measurement==='radius'?visual.value:visual.value/2;
      const expected=subtopic==='circle-area'?Number((3.14*radius*radius).toFixed(2)):Number((2*3.14*radius).toFixed(2));
      expect(Number(question.answer)).toBe(expected);
    }
  });
  it('keeps exponent, perfect-square, and square-root questions mathematically valid',()=>{
    for(let seed=0;seed<250;seed++){
      const exponent=generateQuestion('number','exponents',3,{seed,grade:7});
      expect(exponent.curriculum.grade).toBe(7);
      expect(exponent.prompt).not.toContain('undefined');
      if(exponent.type==='numeric'){
        const [,base,power]=exponent.prompt.match(/(\d+)\^(\d+)/)!;
        expect(Number(exponent.answer)).toBe(Number(base)**Number(power));
      }else expect(exponent.choices).toContain(exponent.answer);

      const perfect=generateQuestion('number','perfect-squares',3,{seed,grade:7});
      expect(Number.isInteger(Math.sqrt(Number(perfect.answer)))).toBe(true);
      expect(perfect.choices).toContain(perfect.answer);

      const root=generateQuestion('number','square-roots',3,{seed,grade:8});
      expect(root.curriculum.grade).toBe(8);
      const radicand=Number(root.prompt.match(/√(\d+)/)![1]);
      const places=root.prompt.startsWith('Estimate')?1:0;
      expect(Number(root.answer)).toBe(Number(Math.sqrt(radicand).toFixed(places)));
    }
  });
  it('maps the reviewed advanced skills to their Ontario grade bands',()=>{
    expect(allSubtopics.find(skill=>skill.topicId==='geometry'&&skill.id==='volume')?.grades).toEqual([7]);
    expect(allSubtopics.find(skill=>skill.id==='circle-circumference')?.grades).toEqual([7]);
    expect(allSubtopics.find(skill=>skill.id==='circle-area')?.grades).toEqual([7]);
    expect(allSubtopics.find(skill=>skill.id==='perfect-squares')?.grades).toEqual([7]);
    expect(allSubtopics.find(skill=>skill.id==='square-roots')?.grades).toEqual([7,8]);
    expect(allSubtopics.some(skill=>skill.id==='cube-roots')).toBe(false);
  });
});
describe('Grade 2 generator families',()=>{
  it('validates 1,000 place-value questions against the values shown',()=>{
    for(let seed=0;seed<1000;seed++){
      const question=generateQuestion('number','place-value',2,{seed,grade:2});
      expect(question.curriculum.grade).toBe(2);
      expect(question.generator.version).toBe(2);
      expect(question.prompt).not.toContain('undefined');
      if(question.prompt.startsWith('What is the value')){
        const [,digit,place]=question.prompt.match(/digit (\d) in the ([a-z-]+) place/)!;
        const placeValues:Record<string,number>={ones:1,tens:10,hundreds:100,thousands:1000,'ten-thousands':10000};
        const expected=Number(digit)*placeValues[place];
        expect(Number(question.answer)).toBe(expected);
      }else if(question.prompt.startsWith('What number')){
        const terms=question.prompt.match(/represented by (.+)\?/)![1].split(' + ').map(Number);
        expect(Number(question.answer)).toBe(terms.reduce((sum,value)=>sum+value,0));
      }else{
        const [,left,right]=question.prompt.match(/greater: (\d+) or (\d+)/)!;
        expect(Number(question.answer)).toBe(Math.max(Number(left),Number(right)));
      }
    }
  });
  it('validates 1,000 estimation questions and keeps Grade 2 values within 200',()=>{
    for(let seed=0;seed<1000;seed++){
      const question=generateQuestion('number','estimation',2,{seed,grade:2});
      const [,left,right]=question.prompt.match(/Estimate (\d+) \+ (\d+)/)!;
      const a=Number(left),b=Number(right);
      expect(a).toBeLessThanOrEqual(200);
      expect(b).toBeLessThanOrEqual(200);
      expect(Number(question.answer)).toBe(Math.round(a/10)*10+Math.round(b/10)*10);
    }
  });
  it('validates 1,000 table and bar-graph questions',()=>{
    for(const subtopic of ['tables','bar-graphs'])for(let seed=0;seed<500;seed++){
      const question=generateQuestion('data',subtopic,2,{seed,grade:2});
      expect(question.curriculum.grade).toBe(2);
      expect(question.generator.version).toBe(2);
      expect(question.prompt).not.toContain('undefined');
      if(subtopic==='bar-graphs'){
        expect(question.visual?.type).toBe('bar-graph');
        const graph=question.visual!;
        if(graph.type!=='bar-graph')continue;
        expect(graph.bars).toHaveLength(3);
        expect(new Set(graph.bars.map(bar=>bar.value)).size).toBe(3);
        expect(graph.bars.every(bar=>bar.value>=2&&bar.value<=12)).toBe(true);
        expect(graph.tickStep).toBe(1);
        expect(question.prompt).not.toContain('||||');
        const values=graph.bars.map(bar=>bar.value);
        if(question.prompt.includes('greatest frequency'))expect(question.answer).toBe(graph.bars.find(bar=>bar.value===Math.max(...values))!.label);
        else if(question.prompt.includes('altogether'))expect(Number(question.answer)).toBe(values.reduce((sum,value)=>sum+value,0));
        else expect(Number(question.answer)).toBe(Math.max(...values)-Math.min(...values));
      }else{
        expect(question.visual).toBeUndefined();
        expect(question.prompt).toContain('A frequency table shows');
      }
      if(question.choices)expect(question.choices).toContain(question.answer);
      else expect(Number.isFinite(Number(question.answer))).toBe(true);
    }
  });
  it('validates 1,000 Canadian coin-combination questions',()=>{
    const values:Record<string,number>={toonie:200,loonie:100,quarter:25,dime:10,nickel:5};
    for(let seed=0;seed<1000;seed++){
      const question=generateQuestion('measurement','money',2,{seed,grade:2});
      expect(question.curriculum.grade).toBe(2);
      expect(question.generator.version).toBe(2);
      if(question.prompt.startsWith('You have')){
        const [,count,name]=question.prompt.match(/You have (\d+) (\w+)/)!;
        expect(Number(question.answer)).toBe(Number(count)*values[name.replace(/s$/,'')]);
      }else{
        const target=Number(question.prompt.match(/value of (\d+) cents/)![1]);
        const [,count,name]=question.answer.match(/(\d+) (\w+)/)!;
        expect(Number(count)*values[name.replace(/s$/,'')]).toBe(target);
        expect(question.choices).toContain(question.answer);
      }
    }
  });
});
describe('curriculum coverage and traceability',()=>{
  it('classifies every visible skill and excludes missing generators from reviewed practice',()=>{
    expect(PRACTICE_SKILL_METADATA.size).toBe(allSubtopics.length);
    expect(availableSubtopics.length).toBeGreaterThan(0);
    expect(availableSubtopics.every(skill=>skill.coverage!=='missing'&&skill.grades.some(grade=>grade<=8))).toBe(true);
    expect(allSubtopics.some(skill=>skill.coverage==='missing')).toBe(true);
  });
  it('audits every Grade 1–5 Ontario strand',()=>{
    const counts=coverageCounts();
    expect(BASE_CURRICULUM).toHaveLength(30);
    for(const grade of [1,2,3,4,5])for(const strand of ['A','B','C','D','E','F'])expect(BASE_CURRICULUM.some(row=>row.grade===grade&&row.strand===strand)).toBe(true);
    expect(counts.dedicated+counts.partial+counts.missing).toBe(BASE_CURRICULUM.length);
  });
  it('adds reproducible curriculum and generator metadata to every supported question',()=>{
    for(const skill of availableSubtopics){
      const first=generateQuestion(skill.topicId,skill.id,2,{seed:12345});
      const again=generateQuestion(skill.topicId,skill.id,2,{seed:12345});
      expect(again.prompt).toBe(first.prompt);
      expect(again.answer).toBe(first.answer);
      expect(again.generator.fingerprint).toBe(first.generator.fingerprint);
      expect(first.generator.seed).toBe(12345);
      expect(first.curriculum.jurisdiction).toBe('Ontario');
      expect(first.curriculum.grade).toBeLessThanOrEqual(8);
      expect(first.curriculum.objective.length).toBeGreaterThan(20);
    }
  });
});
describe('Grade 1 study lessons',()=>{
  const gradeOne=LESSONS.filter(lesson=>lesson.path==='base'&&lesson.grade===1);
  it('covers all six Ontario strands with substantive study material',()=>{
    expect(gradeOne).toHaveLength(7);
    for(const strand of ['A','B','C','D','E','F'])expect(gradeOne.some(lesson=>lesson.strand===strand)).toBe(true);
    for(const lesson of gradeOne){
      expect(lesson.objectives.length).toBeGreaterThanOrEqual(2);
      expect(lesson.concepts.length).toBeGreaterThanOrEqual(3);
      expect(lesson.vocabulary.length).toBeGreaterThanOrEqual(3);
      expect(lesson.example.steps.length).toBeGreaterThanOrEqual(2);
      expect(lesson.check.choices).toContain(lesson.check.answer);
    }
  });
  it('only enables lesson practice when the mapped Grade 1 generator is available',()=>{
    for(const lesson of gradeOne)for(const link of lesson.practiceLinks.filter(link=>link.available)){
      const skill=availableSubtopics.find(item=>item.topicId===link.topicId&&item.id===link.subtopicId);
      expect(skill).toBeDefined();
      expect(skill!.grades).toContain(1);
    }
  });
  it('keeps lesson-linked Grade 1 arithmetic within 50',()=>{
    for(const subtopic of ['addition','subtraction'])for(let seed=0;seed<100;seed++){
      const question=generateQuestion('number',subtopic,2,{seed,grade:1});
      expect(question.curriculum.grade).toBe(1);
      expect(Number(question.answer)).toBeGreaterThanOrEqual(0);
      expect([...question.prompt.matchAll(/\d+/g)].map(match=>Number(match[0])).every(value=>value<=50)).toBe(true);
    }
  });
});
describe('Grade 2 study lessons',()=>{
  const gradeTwo=LESSONS.filter(lesson=>lesson.path==='base'&&lesson.grade===2);
  it('covers all six Ontario strands with substantive study material',()=>{
    expect(gradeTwo).toHaveLength(7);
    for(const strand of ['A','B','C','D','E','F'])expect(gradeTwo.some(lesson=>lesson.strand===strand)).toBe(true);
    for(const lesson of gradeTwo){
      expect(lesson.objectives.length).toBeGreaterThanOrEqual(3);
      expect(lesson.concepts.length).toBeGreaterThanOrEqual(3);
      expect(lesson.vocabulary.length).toBeGreaterThanOrEqual(3);
      expect(lesson.example.steps.length).toBeGreaterThanOrEqual(3);
      expect(lesson.check.choices).toContain(lesson.check.answer);
    }
  });
  it('only enables lesson practice when the mapped Grade 2 generator is available',()=>{
    for(const lesson of gradeTwo)for(const link of lesson.practiceLinks.filter(link=>link.available)){
      const skill=availableSubtopics.find(item=>item.topicId===link.topicId&&item.id===link.subtopicId);
      expect(skill).toBeDefined();
      expect(skill!.grades).toContain(2);
    }
  });
});
describe('curated printable sessions',()=>{
  it('offers only grades with reviewed questions for the selected skills',()=>{
    const config:SessionConfig={count:5,style:'standard',mix:'balanced',topicIds:['decimals'],subtopicIds:['addition'],path:'base'};
    expect(availableSessionGrades(config)).toEqual([4,5]);
  });
  it('offers advanced grades for advanced skill selections',()=>{
    expect(availableSessionGrades({count:5,style:'standard',mix:'balanced',topicIds:['geometry'],subtopicIds:['circle-area'],path:'advanced'})).toEqual([7]);
    expect(availableSessionGrades({count:5,style:'standard',mix:'balanced',topicIds:['number'],subtopicIds:['square-roots'],path:'advanced'})).toEqual([7,8]);
  });
  it('builds the requested number of questions from only the chosen grade and skill',()=>{
    const config:SessionConfig={count:5,style:'standard',mix:'balanced',topicIds:['data'],subtopicIds:['bar-graphs'],path:'base',grade:2};
    const questions=buildSessionQuestions({config,mastery:[],profileId:'learner'});
    expect(questions).toHaveLength(5);
    expect(questions.every(question=>question.topicId==='data'&&question.subtopicId==='bar-graphs')).toBe(true);
    expect(questions.every(question=>question.curriculum.grade===2)).toBe(true);
    expect(questions.every(question=>question.visual?.type==='bar-graph')).toBe(true);
    expect(new Set(questions.map(question=>question.generator.fingerprint)).size).toBe(5);
  });
  it('keeps paired topic and skill selections exact',()=>{
    const config:SessionConfig={count:20,style:'standard',mix:'balanced',topicIds:['number','decimals'],subtopicIds:['addition','subtraction'],path:'base',grade:4};
    const questions=buildSessionQuestions({config,mastery:[],profileId:'learner'});
    const allowed=new Set(['number:addition','decimals:subtraction']);
    expect(questions).toHaveLength(20);
    expect(questions.every(question=>allowed.has(`${question.topicId}:${question.subtopicId}`))).toBe(true);
  });
  it('keeps baseline questions inside the selected grade',()=>{
    const config:SessionConfig={count:35,style:'standard',mix:'balanced',topicIds:[],subtopicIds:[],path:'base',grade:2};
    const questions=buildSessionQuestions({config,mastery:[],profileId:'learner',baseline:true});
    expect(questions).toHaveLength(35);
    expect(questions.every(question=>question.curriculum.grade===2)).toBe(true);
  });
  it('keeps tutor sessions at the selected question count',()=>{
    const config:SessionConfig={count:10,style:'challenge',mix:'tutor',topicIds:[],subtopicIds:[],path:'base',grade:2};
    const questions=buildSessionQuestions({config,mastery:[],profileId:'learner'});
    expect(questions).toHaveLength(10);
    expect(questions.every(question=>question.curriculum.grade===2)).toBe(true);
    expect(questions.every(question=>question.choices?.length===4)).toBe(true);
  });
  it('builds four-choice Advanced tutor questions for Grades 6–8',()=>{
    for(const grade of [6,7,8] as const){
      const config:SessionConfig={count:10,style:'challenge',mix:'tutor',topicIds:[],subtopicIds:[],path:'advanced',grade};
      const questions=buildSessionQuestions({config,mastery:[],profileId:'learner'});
      expect(questions).toHaveLength(10);
      expect(questions.every(question=>question.curriculum.grade===grade&&question.choices?.length===4)).toBe(true);
    }
  });
});
describe('mastery and adaptation',()=>{
  const question=generateQuestion('decimals','comparing-decimals',2);
  const record=(correct:boolean,didntKnow=false):AnswerRecord=>({id:'a',profileId:'p',question,answer:'x',correct,didntKnow,timestamp:new Date().toISOString()});
  it('changes gradually and treats I do not know less harshly',()=>{const wrong=updateMastery(undefined,record(false));const unknown=updateMastery(undefined,record(false,true));expect(wrong.masteryScore).toBe(43);expect(unknown.masteryScore).toBe(46);expect(updateMastery(undefined,record(true)).masteryScore).toBe(55);});
  it('increases difficulty after four correct answers',()=>{let m:MasteryRecord|undefined;for(let i=0;i<4;i++)m=updateMastery(m,record(true));expect(m!.difficulty).toBe(2);});
  it('selects weak skills more often',()=>{const items=[{topicId:'decimals' as const,subtopicId:'weak'},{topicId:'decimals' as const,subtopicId:'strong'}],mastery=[{id:'w',profileId:'p',topicId:'decimals' as const,subtopicId:'weak',masteryScore:30},{id:'s',profileId:'p',topicId:'decimals' as const,subtopicId:'strong',masteryScore:95}] as MasteryRecord[];let weak=0;for(let i=0;i<1000;i++)if(weightedSubtopic(items,mastery).subtopicId==='weak')weak++;expect(weak).toBeGreaterThan(700);});
});
