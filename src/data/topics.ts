import type { Topic } from '../types';
import { practiceSkillMetadata } from './curriculum';

const s = (topicId:Topic['id'],items:string[]) => items.map(name => {
  const id=name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  return {id,name,...practiceSkillMetadata(topicId,id)};
});
export const TOPICS: Topic[] = [
  {id:'decimals',name:'Decimals',icon:'0.5',subtopics:s('decimals',['Place value','Comparing decimals','Ordering decimals','Addition','Subtraction','Multiplication','Division','Rounding','Decimal/fraction relationships'])},
  {id:'fractions',name:'Fractions',icon:'¾',subtopics:s('fractions',['Numerator and denominator','Equivalent fractions','Simplifying fractions','Comparing fractions','Adding fractions','Subtracting fractions','Mixed numbers','Improper fractions','Fraction of a quantity','Fractions and decimals'])},
  {id:'geometry',name:'Geometry',icon:'△',subtopics:s('geometry',['Angle types','Angles in triangles','Parallel/perpendicular/intersecting lines','Squares and rectangles','Quadrilaterals','Properties of shapes','Perimeter','Area','Triangle area','Circle circumference','Circle area','Volume','Symmetry','Coordinate grids'])},
  {id:'algebra',name:'Algebra & Patterns',icon:'x',subtopics:s('algebra',['Missing numbers','Variables','One-step equations','Two-step equations','Number patterns','Rules for patterns','Order of operations','Parentheses'])},
  {id:'measurement',name:'Measurement',icon:'↔',subtopics:s('measurement',['Length','mm/cm/m/km','Mass','g/kg','Capacity','mL/L','Time','Elapsed time','Money','Unit conversions'])},
  {id:'data',name:'Data & Probability',icon:'▥',subtopics:s('data',['Tables','Bar graphs','Line graphs','Mean/average','Simple probability'])},
  {id:'number',name:'Number Sense & Arithmetic',icon:'123',subtopics:s('number',['Place value','Addition','Subtraction','Multiplication','Division','Rounding','Estimation','Exponents','Perfect squares','Square roots'])},
  {id:'word',name:'Word Problems',icon:'?',subtopics:s('word',['Fractions','Decimals','Money','Time','Geometry','Arithmetic','Multi-step reasoning'])}
];
export const allSubtopics = TOPICS.flatMap(t => t.subtopics.map(st => ({...st, topicId:t.id, topicName:t.name})));
export const availableSubtopics = allSubtopics.filter(st=>st.coverage!=='missing'&&st.grades.some(grade=>grade<=8));
export const topicName = (id:string) => TOPICS.find(t=>t.id===id)?.name ?? id;
export const subtopicName = (topicId:string,id:string) => TOPICS.find(t=>t.id===topicId)?.subtopics.find(s=>s.id===id)?.name ?? id;
