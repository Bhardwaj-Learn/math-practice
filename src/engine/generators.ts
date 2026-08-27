import { practiceSkillMetadata } from '../data/curriculum';
import { availableSubtopics } from '../data/topics';
import type { Difficulty, Grade, Question, TopicId } from '../types';
import { gcd, round, simplify } from './math';

export interface QuestionGenerationOptions { seed?:number; grade?:Grade }
let activeRng=Math.random, activeSeed=0, requestedGrade:Grade|undefined;
const seededRng=(seed:number)=>{let state=seed>>>0;return()=>{state+=0x6D2B79F5;let value=state;value=Math.imul(value^value>>>15,value|1);value^=value+Math.imul(value^value>>>7,value|61);return((value^value>>>14)>>>0)/4294967296;}};
const withGeneration=<T,>(options:QuestionGenerationOptions,make:()=>T):T=>{const previous=[activeRng,activeSeed,requestedGrade] as const;activeSeed=(options.seed??Math.floor(Math.random()*0xffffffff))>>>0;activeRng=seededRng(activeSeed);requestedGrade=options.grade;try{return make();}finally{[activeRng,activeSeed,requestedGrade]=previous;}};
const r=(min:number,max:number)=>Math.floor(activeRng()*(max-min+1))+min;
const pick=<T,>(a:readonly T[])=>a[r(0,a.length-1)];
const shuffle=<T,>(a:T[])=>{const copy=[...a];for(let i=copy.length-1;i>0;i--){const j=r(0,i);[copy[i],copy[j]]=[copy[j],copy[i]];}return copy;};
const hash=(value:string)=>{let result=2166136261;for(let i=0;i<value.length;i++){result^=value.charCodeAt(i);result=Math.imul(result,16777619);}return (result>>>0).toString(36);};
let counter=0;
const q=(topicId:TopicId,subtopicId:string,difficulty:Difficulty,type:Question['type'],prompt:string,answer:string,explanation:string,choices?:string[],teachingTip?:string):Question=>{const metadata=practiceSkillMetadata(topicId,subtopicId),grade=requestedGrade&&metadata.grades.includes(requestedGrade)?requestedGrade:metadata.grades[Math.min(metadata.grades.length-1,difficulty-1)],family=`${topicId}.${subtopicId}`;return{id:`q-${Date.now()}-${counter++}`,topicId,subtopicId,difficulty,type,prompt,answer,explanation,choices:choices?shuffle([...new Set(choices)]):undefined,teachingTip,curriculum:{jurisdiction:'Ontario',curriculumVersion:'2020',path:grade<=5?'base':'advanced',grade,strand:metadata.strand,skillId:`on-g${grade}-${family.replace('.','-')}`,objective:metadata.objective},generator:{family,version:1,seed:activeSeed,fingerprint:hash(`${family}|${prompt}|${answer}`)}};};
const mc=(topic:TopicId,sub:string,d:Difficulty,prompt:string,answer:string,wrong:string[],explanation:string,tip?:string)=>q(topic,sub,d,'multiple-choice',prompt,answer,explanation,[answer,...wrong.filter(x=>x!==answer)].slice(0,4),tip);

function decimal(sub:string,d:Difficulty){
  if(sub==='comparing-decimals'){const a=round(r(1,95)/10**r(1,2),2),b=round(r(1,95)/10**r(1,2),2);const ans=a>b?String(a):a<b?String(b):'equal';return mc('decimals',sub,d,`Which is greater: ${a} or ${b}?`,ans,[String(a),String(b),'equal'],`Write both decimals with the same number of decimal places, then compare place values.`,'Use a place-value chart or compare the numbers as money.');}
  if(sub==='ordering-decimals'){const values=[r(10,99)/100,r(1,9)/10,r(100,999)/1000].map(v=>String(v));const ans=[...values].sort((a,b)=>+a-+b).join(', ');return q('decimals',sub,d,'ordering',`Order from smallest to largest: ${values.join(', ')}`,ans,'Line up decimal points and compare tenths, then hundredths, then thousandths.');}
  if(sub==='place-value'){const n=r(1,9), places=pick([1,2,3]),value=n/10**places;const names=['tenths','hundredths','thousandths'];return mc('decimals',sub,d,`What is the value of the digit ${n} in ${value}?`,String(value),[String(n*10**-(places===1?2:1)),String(n),String(value*10)],`The digit is in the ${names[places-1]} place, so its value is ${value}.`);}
  if(sub==='rounding'){const value=r(101,999)/100,places=d>1?1:0,ans=String(round(value,places));return q('decimals',sub,d,'numeric',`Round ${value} to the nearest ${places?'tenth':'whole number'}.`,ans,`Look one place to the right. Since that digit is ${places?String(value).split('.')[1]?.[1]:String(value).split('.')[1]?.[0]}, round to ${ans}.`);}
  if(sub==='decimal-fraction-relationships'){const den=pick([10,100]),n=r(1,den-1);return q('decimals',sub,d,'fraction',`Write ${n/den} as a fraction.`,`${n}/${den}`,`${n/den} means ${n} ${den===10?'tenths':'hundredths'}, or ${n}/${den}.`);}
  const op=sub==='subtraction'?'-':sub==='multiplication'?'×':sub==='division'?'÷':'+';let a=r(12,99)/10,b=r(1,11)/10,ans:number;
  if(op==='-'){if(b>a)[a,b]=[b,a];ans=a-b;}else if(op==='×')ans=a*b;else if(op==='÷'){b=r(1,9);a=b*r(1,12);ans=a/b;}else ans=a+b;
  return q('decimals',sub,d,'numeric',`${a} ${op} ${b} = ?`,String(round(ans!,3)),`Align decimal place values and calculate. The result is ${round(ans!,3)}.`);
}
function fraction(sub:string,d:Difficulty){
  let den1=r(2,d>1?12:8),den2=sub.includes('adding')||sub.includes('subtracting')?r(2,12):den1,n1=r(1,den1-1),n2=r(1,den2-1);
  if(sub==='equivalent-fractions'){const k=r(2,5);return q('fractions',sub,d,'fraction',`Complete the equivalent fraction: ${n1}/${den1} = ?/${den1*k}`,`${n1*k}/${den1*k}`,`Multiply both numerator and denominator by ${k}.`);}
  if(sub==='simplifying-fractions'){const k=r(2,6),[sn,sd]=simplify(n1,den1);return q('fractions',sub,d,'fraction',`Simplify ${(n1*k)}/${(den1*k)}.`,`${sn}/${sd}`,`Divide numerator and denominator by their greatest common factor.`);}
  if(sub==='comparing-fractions'){const left=n1/den1,right=n2/den2,ans=left===right?'equal':left>right?`${n1}/${den1}`:`${n2}/${den2}`;return mc('fractions',sub,d,`Which is greater: ${n1}/${den1} or ${n2}/${den2}?`,ans,[`${n1}/${den1}`,`${n2}/${den2}`,'equal'],`Use a common denominator or compare their decimal values.`);}
  if(sub==='adding-fractions'||sub==='subtracting-fractions'){if(sub==='subtracting-fractions'&&n1/den1<n2/den2){[n1,n2]=[n2,n1];[den1,den2]=[den2,den1];}const sign=sub[0]==='a'?1:-1,num=n1*den2+sign*n2*den1,den=den1*den2,[sn,sd]=simplify(num,den);return q('fractions',sub,d,'fraction',`${n1}/${den1} ${sign===1?'+':'−'} ${n2}/${den2} = ?`,`${sn}/${sd}`,`Use common denominator ${den}, combine the numerators, then simplify to ${sn}/${sd}.`,undefined,'Find common denominators before combining.');}
  if(sub==='fraction-of-a-quantity'){const den=pick([2,3,4,5,6]),num=r(1,den-1),whole=den*r(2,10);return q('fractions',sub,d,'numeric',`What is ${num}/${den} of ${whole}?`,String(whole/den*num),`Divide ${whole} by ${den}, then multiply by ${num}.`);}
  if(sub==='mixed-numbers'||sub==='improper-fractions'){const whole=r(1,5),den=r(2,8),num=r(1,den-1);return q('fractions',sub,d,'fraction',`Write ${whole} ${num}/${den} as an improper fraction.`,`${whole*den+num}/${den}`,`${whole} × ${den} + ${num} = ${whole*den+num}; keep denominator ${den}.`);}
  return mc('fractions',sub,d,`In the fraction ${n1}/${den1}, what does the ${sub.startsWith('numerator')?n1:den1} tell us?`,sub.startsWith('numerator')?'how many parts are chosen':'how many equal parts make the whole',['the size of the whole','the answer to divide by','how many parts are chosen'],`The denominator names equal parts; the numerator counts selected parts.`);
}
function geometry(sub:string,d:Difficulty){
  if(sub==='angles-in-triangles'){const a=r(25,75),b=r(25,Math.min(90,154-a));return q('geometry',sub,d,'numeric',`A triangle has angles ${a}° and ${b}°. What is the third angle?`,String(180-a-b),`Angles in a triangle total 180°. 180 − ${a} − ${b} = ${180-a-b}°.`);}
  if(sub==='angle-types'){const angle=pick([30,45,90,110,135,180]),ans=angle<90?'acute':angle===90?'right':angle<180?'obtuse':'straight';return mc('geometry',sub,d,`What type of angle is ${angle}°?`,ans,['acute','right','obtuse','straight'].filter(x=>x!==ans).slice(0,3),`Compare ${angle}° with 90° and 180°.`);}
  const a=r(2,12),b=r(2,12);
  if(sub==='perimeter')return q('geometry',sub,d,'numeric',`A rectangle is ${a} cm by ${b} cm. What is its perimeter?`,String(2*(a+b)),`Add all four sides: 2 × (${a} + ${b}) = ${2*(a+b)} cm.`);
  if(sub==='triangle-area'){const base=2*r(2,8),height=r(2,10);return q('geometry',sub,d,'numeric',`A triangle has base ${base} cm and height ${height} cm. What is its area?`,String(base*height/2),`Area = base × height ÷ 2 = ${base*height/2} cm².`);}
  if(sub==='volume'){const c=r(2,8);return q('geometry',sub,d,'numeric',`A rectangular prism is ${a} × ${b} × ${c} cm. What is its volume?`,String(a*b*c),`Multiply length × width × height: ${a*b*c} cm³.`);}
  if(sub==='area')return q('geometry',sub,d,'numeric',`A rectangle is ${a} cm by ${b} cm. What is its area?`,String(a*b),`Area = length × width = ${a*b} cm².`);
  return mc('geometry',sub,d,'Which statement is true?','A square is always a rectangle.',['Every rectangle is a square.','A triangle has four sides.','Parallel lines meet.'],'A square has four right angles, so it meets the definition of a rectangle.');
}
function algebra(sub:string,d:Difficulty){
  if(sub==='order-of-operations'||sub==='parentheses'){const a=r(2,9),b=r(2,8),c=r(2,6),paren=sub==='parentheses';const ans=paren?(a+b)*c:a+b*c;return q('algebra',sub,d,'numeric',`${paren?'(' : ''}${a} + ${b}${paren?')':''} × ${c} = ?`,String(ans),paren?`Do parentheses first, then multiply: ${ans}.`:`Multiply before adding: ${b} × ${c} = ${b*c}, then add ${a}.`);}
  if(sub==='number-patterns'||sub==='rules-for-patterns'){const start=r(1,10),step=r(2,9),seq=[0,1,2,3].map(i=>start+i*step);return q('algebra',sub,d,'numeric',`What comes next? ${seq.join(', ')}, …`,String(start+4*step),`The rule is add ${step} each time.`);}
  const x=r(2,12),a=r(2,8),b=r(1,12);
  if(sub==='two-step-equations')return q('algebra',sub,d,'numeric',`Solve: ${a}x + ${b} = ${a*x+b}`,String(x),`Subtract ${b}, then divide by ${a}. x = ${x}.`);
  if(sub==='one-step-equations'||sub==='variables')return q('algebra',sub,d,'numeric',`Solve: x + ${a} = ${x+a}`,String(x),`Undo adding ${a} by subtracting ${a} from both sides.`);
  return q('algebra',sub,d,'numeric',`${a} + ? = ${a+x}`,String(x),`Use subtraction: ${a+x} − ${a} = ${x}.`);
}
function measurement(sub:string,d:Difficulty){
  if(sub==='money'){const price=r(125,975)/100,paid=Math.ceil(price);return q('measurement',sub,d,'numeric',`An item costs $${price.toFixed(2)}. You pay $${paid}. How much change?`,(paid-price).toFixed(2),`Subtract the cost from the amount paid: $${(paid-price).toFixed(2)}.`);}
  if(sub==='elapsed-time'||sub==='time'){const start=r(8,15),mins=pick([15,30,45,60,75,90]),end=start*60+mins;return q('measurement',sub,d,'numeric',`A lesson starts at ${start}:00 and ends at ${Math.floor(end/60)}:${String(end%60).padStart(2,'0')}. How many minutes is it?`,String(mins),`Count forward from the start time: ${mins} minutes.`);}
  const conversions=[['m','cm',100],['km','m',1000],['kg','g',1000],['L','mL',1000]] as const;const [from,to,factor]=pick(conversions),n=r(2,15);return q('measurement',sub,d,'numeric',`Convert ${n} ${from} to ${to}.`,String(n*factor),`There are ${factor} ${to} in 1 ${from}, so multiply by ${factor}.`);
}
function data(sub:string,d:Difficulty){
  if(sub==='simple-probability'){const red=r(1,7),blue=r(1,7),total=red+blue,[sn,sd]=simplify(red,total);return q('data',sub,d,'fraction',`A bag has ${red} red and ${blue} blue counters. What is the probability of red?`,`${sn}/${sd}`,`There are ${red} favourable outcomes out of ${total} total, simplified to ${sn}/${sd}.`);}
  const mean=r(3,15),offset=r(1,4),vals=[mean-offset,mean,mean+offset];return q('data',sub,d,'numeric',`What is the mean of ${vals.join(', ')}?`,String(mean),`Add the values and divide by ${vals.length}: ${vals.reduce((a,b)=>a+b,0)} ÷ ${vals.length} = ${mean}.`);
}
function numberQ(sub:string,d:Difficulty){if(requestedGrade===1&&(sub==='addition'||sub==='subtraction')){if(sub==='addition'){const a=r(0,40),b=r(0,50-a);return q('number',sub,d,'numeric',`${a} + ${b} = ?`,String(a+b),`Count on or make a ten. ${a} + ${b} = ${a+b}.`);}const whole=r(1,50),removed=r(0,whole);return q('number',sub,d,'numeric',`${whole} − ${removed} = ?`,String(whole-removed),`Count back or use a related addition fact. ${whole} − ${removed} = ${whole-removed}.`);}const a=r(20,99),b=r(2,19);if(sub==='multiplication')return q('number',sub,d,'numeric',`${a} × ${b} = ?`,String(a*b),`Use place-value multiplication to get ${a*b}.`);if(sub==='division'){const ans=r(2,12);return q('number',sub,d,'numeric',`${b*ans} ÷ ${b} = ?`,String(ans),`Division undoes multiplication.`);}if(sub==='subtraction')return q('number',sub,d,'numeric',`${a+b} − ${b} = ?`,String(a),`Subtract by place value to get ${a}.`);return q('number',sub,d,'numeric',`${a} + ${b} = ?`,String(a+b),`Add ones, then tens: ${a+b}.`);}
function word(sub:string,d:Difficulty){const groups=r(3,9),each=r(3,12),extra=r(1,8);return q('word',sub,d,'numeric',`Maya packs ${groups} bags with ${each} pencils in each, then gives away ${extra}. How many pencils remain?`,String(groups*each-extra),`Multiply first: ${groups} × ${each} = ${groups*each}. Then subtract ${extra} to get ${groups*each-extra}.`,undefined,'Ask: What do we know? What must we find? Which operation comes first?');}

export const TUTOR_SCENARIOS = [
 ['decimals','comparing-decimals','0.6 < 0.54 because 6 < 54.','The student is treating decimal digits as whole numbers.','Write 0.6 as 0.60 and compare equal place values.'],
 ['fractions','adding-fractions','1/2 + 1/3 = 2/5.','The student added denominators instead of finding a common denominator.','Use fraction strips, then rename both fractions in sixths.'],
 ['geometry','area','Area and perimeter are basically the same.','The student is confusing boundary length with surface covered.','Trace the edge, then tile the inside with unit squares.'],
 ['algebra','order-of-operations','5 + 3 × 4 = 32.','The student calculated left to right instead of multiplying first.','Circle the multiplication and solve it before adding.'],
 ['number','subtraction','402 − 187 = 385.','The student regrouped across a zero incorrectly.','Use base-ten blocks to trade one hundred for ten tens, then one ten for ones.'],
 ['fractions','comparing-fractions','1/8 is bigger than 1/6 because 8 is bigger than 6.','The student thinks a larger denominator means larger pieces.','Cut equal wholes into sixths and eighths and compare one piece.'],
 ['decimals','place-value','0.35 means thirty-five tenths.','The student has not matched digits to decimal places.','Use a hundred grid: 0.35 is 35 hundredths.'],
 ['geometry','angles-in-triangles','A triangle can have two right angles.','The student is not using the 180° angle sum.','Two right angles already total 180°, leaving no angle for the third corner.'],
 ['measurement','unit-conversions','3 m = 30 cm.','The student used a factor of 10 instead of 100.','Show a metre stick divided into 100 centimetres.'],
 ['algebra','two-step-equations','For 2x + 3 = 11, x = 4 after dividing 11 by 2.','The student did not undo operations in reverse order.','Subtract 3 from both sides first, then divide by 2.'],
 ['geometry','volume','Volume is found by adding length, width and height.','The student is confusing linear dimensions with cubic units.','Build layers of cubes and multiply cubes per layer by layers.'],
 ['measurement','elapsed-time','From 2:45 to 3:15 is 70 minutes.','The student is treating minutes like base ten.','Jump 15 minutes to 3:00, then 15 more to 3:15.'],
 ['data','mean-average','The mean of 2, 4, 9 is the middle number, 4.','The student is confusing mean with median.','Combine all 15 objects and share equally among three groups.'],
 ['number','division','24 ÷ 6 = 6 because 6 is in the question.','The student is guessing rather than relating division to multiplication.','Ask: 6 times what equals 24?'],
 ['fractions','fraction-of-a-quantity','3/4 of 20 is 15 because 20 − 5 = 15.','The answer is right but the reasoning does not generalize.','Divide by 4 to find one quarter, then multiply by 3.']
] as const;
export function tutorQuestion(index?:number,options:QuestionGenerationOptions={}):Question{return withGeneration(options,()=>{const pool=TUTOR_SCENARIOS.filter(s=>practiceSkillMetadata(s[0] as TopicId,s[1]).grades.some(grade=>grade<=5)),s=pool[index==null?r(0,pool.length-1):index%pool.length];return mc(s[0] as TopicId,s[1],4,`A student says: “${s[2]}” What is the main misunderstanding?`,s[3],shuffle(pool.filter(x=>x!==s).map(x=>x[3])).slice(0,3),`Diagnose → Simplify → Show → Practice → Check. ${s[4]}`,s[4]);});}
export function generateQuestion(topicId:TopicId,subtopicId:string,difficulty:Difficulty=2,options:QuestionGenerationOptions={}):Question{return withGeneration(options,()=>{switch(topicId){case'decimals':return decimal(subtopicId,difficulty);case'fractions':return fraction(subtopicId,difficulty);case'geometry':return geometry(subtopicId,difficulty);case'algebra':return algebra(subtopicId,difficulty);case'measurement':return measurement(subtopicId,difficulty);case'data':return data(subtopicId,difficulty);case'number':return numberQ(subtopicId,difficulty);default:return word(subtopicId,difficulty);}});}
export const randomQuestion=(difficulty:Difficulty=2,options:QuestionGenerationOptions={})=>{const item=availableSubtopics[Math.floor(Math.random()*availableSubtopics.length)];return generateQuestion(item.topicId,item.id,difficulty,options);};
