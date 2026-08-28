import type { CoverageStatus, Grade, OntarioStrandCode, PracticeSkillMetadata, TopicId } from '../types';

export const ONTARIO_CURRICULUM = {
  jurisdiction: 'Ontario',
  version: '2020',
  grades: [1, 2, 3, 4, 5, 6, 7, 8] as Grade[],
  sourceUrl: 'https://www.ontario.ca/page/math-curriculum-grades-1-8'
} as const;

export const STRAND_NAMES: Record<OntarioStrandCode, string> = {
  A: 'Social-Emotional Learning and Mathematical Processes',
  B: 'Number',
  C: 'Algebra',
  D: 'Data',
  E: 'Spatial Sense',
  F: 'Financial Literacy'
};

export interface CurriculumCluster {
  id: string;
  grade: Grade;
  strand: OntarioStrandCode;
  name: string;
  objective: string;
  coverage: CoverageStatus;
  linkedPracticeSkills: string[];
  gap?: string;
}

const cluster = (
  grade: Grade,
  strand: OntarioStrandCode,
  name: string,
  objective: string,
  coverage: CoverageStatus,
  linkedPracticeSkills: string[],
  gap?: string
): CurriculumCluster => ({
  id: `on-g${grade}-${strand.toLowerCase()}-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`,
  grade, strand, name, objective, coverage, linkedPracticeSkills, gap
});

// This is a product-level audit map, not a replacement for the Ministry's full
// expectation wording. Each row is a coherent skill cluster used to plan lessons,
// generator families, assessments, and coverage work.
export const BASE_CURRICULUM: CurriculumCluster[] = [
  cluster(1,'A','Mathematical processes','Represent thinking, choose tools, explain strategies, reflect, and persist through problems.','partial',[],'The app encourages reflection but has no dedicated process-rich tasks or rubric.'),
  cluster(1,'B','Whole numbers and operations','Read, compose, compare, and use whole numbers to 50; solve addition and subtraction situations.','partial',['number:place-value','number:addition','number:subtraction'],'Current generators begin with two-digit symbolic calculations and lack concrete or visual representations.'),
  cluster(1,'C','Patterns, equality, coding, and modelling','Extend patterns, understand equality, sequence instructions, and model familiar situations.','partial',['algebra:missing-numbers','algebra:number-patterns'],'Coding and explicit mathematical modelling are missing.'),
  cluster(1,'D','Categorical data','Collect, organize, display, and interpret categorical data in tables and graphs.','partial',['data:tables','data:bar-graphs'],'Table and bar-graph interpretation is available; data collection and graph construction remain planned.'),
  cluster(1,'E','Measurement and shapes','Compare length, mass, and capacity; describe time and attributes of two- and three-dimensional shapes.','partial',['measurement:length','measurement:mass','measurement:capacity','geometry:properties-of-shapes'],'Early non-standard measurement, calendars, and shape composition are missing.'),
  cluster(1,'F','Money recognition','Recognize Canadian coins and bills and compare their values.','missing',['measurement:money'],'The existing money generator starts with decimal change, not coin and bill recognition.'),

  cluster(2,'A','Mathematical processes','Use representations and communication to select, test, and explain strategies.','partial',[],'Process evidence is not assessed separately.'),
  cluster(2,'B','Numbers to 200, operations, and fractions','Represent numbers to 200, solve addition and subtraction problems, and share wholes equally as fractions.','partial',['number:place-value','number:addition','number:subtraction','fractions:numerator-and-denominator'],'Fraction models and grade-bounded operands are incomplete.'),
  cluster(2,'C','Growing patterns, equality, coding, and modelling','Create and extend patterns, balance number sentences, code movement on a grid, and model situations.','partial',['algebra:missing-numbers','algebra:number-patterns'],'Grid coding and explicit modelling cycles are missing.'),
  cluster(2,'D','Data collection and displays','Collect data, use tables and graphs, compare categories, and draw conclusions.','partial',['data:tables','data:bar-graphs'],'Table and bar-graph interpretation is available; data collection and graph construction remain planned.'),
  cluster(2,'E','Units, time, location, and shapes','Use standard units, describe duration and location, and compose or decompose shapes.','partial',['measurement:length','measurement:time','geometry:properties-of-shapes','geometry:coordinate-grids'],'Location, movement, and shape composition are missing.'),
  cluster(2,'F','Money values and combinations','Represent the same amount with different combinations of Canadian coins and bills.','dedicated',['measurement:money']),

  cluster(3,'A','Mathematical processes','Reason, represent, connect, and communicate while solving multi-step problems.','partial',['word:arithmetic'],'No process rubric or multiple-strategy task family.'),
  cluster(3,'B','Numbers to 1,000, operations, and fractions','Represent numbers to 1,000, build multiplication and division facts, and compare simple fractions.','partial',['number:place-value','number:addition','number:subtraction','number:multiplication','number:division','fractions:comparing-fractions'],'Representations, estimation, and precise grade limits need dedicated templates.'),
  cluster(3,'C','Patterns, properties, coding, and modelling','Identify pattern rules, use operation relationships, write repeating code, and model everyday situations.','partial',['algebra:number-patterns','algebra:rules-for-patterns','algebra:missing-numbers'],'Coding and modelling are missing.'),
  cluster(3,'D','Multi-category data and probability language','Collect and display data with several categories and describe the likelihood of events.','partial',['data:bar-graphs','data:simple-probability'],'Probability exists; graph creation and interpretation do not.'),
  cluster(3,'E','Metric measurement, time, shapes, and location','Measure with metric units, solve time problems, reason about shape properties, and locate objects on grids.','partial',['measurement:mm-cm-m-km','measurement:g-kg','measurement:ml-l','measurement:elapsed-time','geometry:properties-of-shapes','geometry:coordinate-grids'],'Grid/location and visual measurement tasks are missing.'),
  cluster(3,'F','Purchases and change','Estimate and calculate costs and change in simple cash transactions.','dedicated',['measurement:money']),

  cluster(4,'A','Mathematical processes','Select tools and representations, justify conclusions, and revise strategies.','partial',['word:multi-step-reasoning'],'Current word problems do not capture explanations or alternate strategies.'),
  cluster(4,'B','Numbers to 10,000, operations, fractions, and decimals','Work with larger whole numbers, multiplication and division, fractions, and decimal tenths.','partial',['number:place-value','number:addition','number:subtraction','number:multiplication','number:division','fractions:equivalent-fractions','fractions:comparing-fractions','decimals:place-value'],'Many procedural generators exist but lack grade-specific bounds and visual models.'),
  cluster(4,'C','Patterns, equations, coding, and modelling','Determine pattern rules, solve equations with unknowns, use nested code, and model real situations.','partial',['algebra:rules-for-patterns','algebra:variables','algebra:one-step-equations'],'Coding and explicit modelling are missing.'),
  cluster(4,'D','Data displays, central tendency, and probability','Read and create data displays, compare data, and determine theoretical probability in simple contexts.','partial',['data:tables','data:bar-graphs','data:mean-average','data:simple-probability'],'Only mean and simple probability have matching generators.'),
  cluster(4,'E','Angles, symmetry, area, and unit relationships','Classify angles, identify symmetry, determine perimeter and area, and convert related metric units.','partial',['geometry:angle-types','geometry:symmetry','geometry:perimeter','geometry:area','measurement:unit-conversions'],'Symmetry, transformations, and visual reasoning are missing.'),
  cluster(4,'F','Spending and payment methods','Compare prices, calculate change, and explore ways of paying for goods and services.','partial',['measurement:money'],'Payment methods and comparison-shopping contexts are missing.'),

  cluster(5,'A','Mathematical processes','Use modelling, reasoning, communication, and reflection across increasingly complex problems.','partial',['word:multi-step-reasoning'],'No structured modelling cycle or explanation scoring.'),
  cluster(5,'B','Large numbers, fractions, decimals, and operations','Work with whole numbers, equivalent fractions, decimal hundredths, and multi-step operations.','partial',['number:rounding','number:estimation','fractions:equivalent-fractions','fractions:adding-fractions','fractions:subtracting-fractions','fractions:mixed-numbers','decimals:place-value','decimals:rounding','decimals:addition','decimals:subtraction'],'Strong procedural start; representations, estimation, and grade-specific validation remain incomplete.'),
  cluster(5,'C','Patterns, equations, coding, and modelling','Use pattern rules and variables, solve equations, write conditional code, and model practical situations.','partial',['algebra:rules-for-patterns','algebra:variables','algebra:one-step-equations','algebra:order-of-operations'],'Conditional coding and explicit modelling are missing.'),
  cluster(5,'D','Complex displays, mean, and probability','Analyze data displays, calculate mean, compare distributions, and determine probabilities.','partial',['data:line-graphs','data:mean-average','data:simple-probability'],'Mean and simple probability exist; graph and distribution tasks are missing.'),
  cluster(5,'E','Coordinate grids, transformations, and area','Plot locations, describe transformations, and solve perimeter and area problems involving rectangles, parallelograms, and triangles.','partial',['geometry:coordinate-grids','geometry:symmetry','geometry:perimeter','geometry:area','geometry:triangle-area'],'Area calculation templates exist; coordinate and transformation generators are missing.'),
  cluster(5,'F','Budgets and financial decisions','Estimate costs, calculate totals and change, and make reasoned spending and saving decisions.','partial',['measurement:money','word:money'],'Budgets, saving, tax, and decision comparison are missing.')
];

interface PracticeGroup extends PracticeSkillMetadata { topicId: TopicId; subtopicIds: string[] }
const group = (topicId:TopicId, strand:OntarioStrandCode, grades:Grade[], coverage:CoverageStatus, objective:string, subtopicIds:string[]):PracticeGroup => ({topicId,strand,grades,coverage,objective,subtopicIds});

const PRACTICE_GROUPS: PracticeGroup[] = [
  group('decimals','B',[4,5],'dedicated','Understand decimal place value and compare, order, round, and calculate with decimals.',['place-value','comparing-decimals','ordering-decimals','addition','subtraction','multiplication','division','rounding','decimal-fraction-relationships']),
  group('fractions','B',[1,2,3,4,5],'dedicated','Interpret numerator and denominator and reason with equivalent and ordered fractions.',['numerator-and-denominator','equivalent-fractions','simplifying-fractions','comparing-fractions','adding-fractions','subtracting-fractions','mixed-numbers','improper-fractions','fraction-of-a-quantity']),
  group('fractions','B',[4,5],'missing','Connect equivalent fraction and decimal representations.',['fractions-and-decimals']),
  group('geometry','E',[4,5],'dedicated','Classify angles and use angle relationships.',['angle-types']),
  group('geometry','E',[6],'dedicated','Use the angle sum of a triangle to determine an unknown angle.',['angles-in-triangles']),
  group('geometry','E',[3,4,5],'missing','Identify and reason about line relationships.',['parallel-perpendicular-intersecting-lines']),
  group('geometry','E',[1,2,3,4,5],'partial','Classify shapes using defining properties.',['squares-and-rectangles','quadrilaterals','properties-of-shapes']),
  group('geometry','E',[3,4,5],'dedicated','Determine perimeter and area using appropriate units and formulas.',['perimeter','area']),
  group('geometry','E',[5],'dedicated','Determine the area of a triangle from its base and height.',['triangle-area']),
  group('geometry','E',[7],'dedicated','Determine the volume of a prism by multiplying the area of its base by its height.',['volume']),
  group('geometry','E',[7],'dedicated','Use radius, diameter, and pi to determine the circumference of a circle.',['circle-circumference']),
  group('geometry','E',[7],'dedicated','Use the relationship between radius and area to solve problems involving circles.',['circle-area']),
  group('geometry','E',[2,3,4,5],'missing','Identify symmetry and describe transformations.',['symmetry']),
  group('geometry','E',[2,3,4,5],'missing','Locate and describe positions and movement on coordinate grids.',['coordinate-grids']),
  group('algebra','C',[1,2,3,4,5],'dedicated','Use equality and inverse operations to determine unknown values.',['missing-numbers','variables','one-step-equations']),
  group('algebra','C',[6],'dedicated','Solve two-step equations using inverse operations.',['two-step-equations']),
  group('algebra','C',[1,2,3,4,5],'dedicated','Extend patterns and identify their rules.',['number-patterns','rules-for-patterns']),
  group('algebra','C',[5],'dedicated','Apply the order of operations, including parentheses.',['order-of-operations','parentheses']),
  group('measurement','E',[1,2,3,4,5],'partial','Measure and convert length using appropriate metric units.',['length','mm-cm-m-km']),
  group('measurement','E',[1,2,3,4,5],'partial','Measure and convert mass using appropriate metric units.',['mass','g-kg']),
  group('measurement','E',[1,2,3,4,5],'partial','Measure and convert capacity using appropriate metric units.',['capacity','ml-l']),
  group('measurement','E',[1,2,3,4,5],'dedicated','Read time and determine elapsed time.',['time','elapsed-time']),
  group('measurement','F',[2,3,4,5],'dedicated','Combine Canadian money values and calculate prices and change in grade-appropriate contexts.',['money']),
  group('measurement','E',[3,4,5],'partial','Convert between related metric units.',['unit-conversions']),
  group('data','D',[1,2,3,4,5],'partial','Read and interpret categorical data in frequency tables and bar graphs.',['tables','bar-graphs']),
  group('data','D',[4,5],'missing','Read, create, and interpret line graphs.',['line-graphs']),
  group('data','D',[4,5],'dedicated','Calculate and interpret the mean of a data set.',['mean-average']),
  group('data','D',[3,4,5],'dedicated','Express the probability of a simple event.',['simple-probability']),
  group('number','B',[1,2,3,4,5],'partial','Compose, decompose, compare, and represent whole numbers by place value.',['place-value']),
  group('number','B',[1,2,3,4,5],'dedicated','Solve whole-number addition and subtraction problems.',['addition','subtraction']),
  group('number','B',[3,4,5],'dedicated','Solve whole-number multiplication and division problems.',['multiplication','division']),
  group('number','B',[3,4,5],'missing','Round whole numbers using place-value reasoning.',['rounding']),
  group('number','B',[2,3,4,5],'partial','Estimate whole-number sums by rounding to useful benchmarks.',['estimation']),
  group('number','B',[7,8],'dedicated','Evaluate numerical expressions containing whole-number exponents.',['exponents']),
  group('number','B',[7],'dedicated','Identify and represent perfect squares in mathematical contexts.',['perfect-squares']),
  group('number','B',[7,8],'dedicated','Determine square roots, including estimates for non-perfect squares in Grade 8.',['square-roots']),
  group('word','A',[1,2,3,4,5],'missing','Apply fraction concepts in contextual problems.',['fractions']),
  group('word','A',[4,5],'missing','Apply decimal concepts in contextual problems.',['decimals']),
  group('word','F',[3,4,5],'missing','Apply financial literacy in contextual problems.',['money']),
  group('word','E',[1,2,3,4,5],'missing','Apply time concepts in contextual problems.',['time']),
  group('word','E',[1,2,3,4,5],'missing','Apply geometry concepts in contextual problems.',['geometry']),
  group('word','A',[2,3,4,5],'partial','Choose operations and solve contextual arithmetic problems.',['arithmetic','multi-step-reasoning'])
];

export const PRACTICE_SKILL_METADATA = new Map<string,PracticeSkillMetadata>(
  PRACTICE_GROUPS.flatMap(({topicId,subtopicIds,...metadata}) => subtopicIds.map(subtopicId => [`${topicId}:${subtopicId}`, metadata]))
);

export const practiceSkillMetadata = (topicId:TopicId,subtopicId:string):PracticeSkillMetadata => {
  const metadata=PRACTICE_SKILL_METADATA.get(`${topicId}:${subtopicId}`);
  if(!metadata) throw new Error(`Missing curriculum metadata for ${topicId}:${subtopicId}`);
  return metadata;
};

export const coverageCounts = () => BASE_CURRICULUM.reduce((counts,row)=>{
  counts[row.coverage]++;
  return counts;
},{dedicated:0,partial:0,missing:0} as Record<CoverageStatus,number>);
