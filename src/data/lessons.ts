export type LearningPath = 'base' | 'advanced';

export interface Lesson {
  id: string;
  path: LearningPath;
  topic: string;
  title: string;
  summary: string;
  concepts: string[];
  example: { prompt: string; steps: string[]; answer: string };
  misconception: string;
}

export const LESSONS: Lesson[] = [
  {
    id:'decimal-place-value',path:'base',topic:'Decimals',title:'Decimal place value',
    summary:'Digits to the right of the decimal represent tenths, hundredths, and thousandths. Trailing zeros do not change a decimal’s value.',
    concepts:['Line up decimal points before comparing or calculating.','Rename decimals with trailing zeros when useful.','Compare one place at a time from left to right.'],
    example:{prompt:'Which is greater: 0.6 or 0.54?',steps:['Rename 0.6 as 0.60.','Compare 60 hundredths with 54 hundredths.'],answer:'0.60 > 0.54'},
    misconception:'Comparing 6 with 54 as though both were whole numbers.'
  },
  {
    id:'fraction-meaning',path:'base',topic:'Fractions',title:'Understanding fractions',
    summary:'A fraction describes equal parts of a whole. The denominator names the number of equal parts; the numerator counts the selected parts.',
    concepts:['Equivalent fractions name the same amount.','Use a common denominator before adding unlike fractions.','Simplify by dividing numerator and denominator by a common factor.'],
    example:{prompt:'Add 1/2 + 1/3.',steps:['Use common denominator 6.','Rename: 1/2 = 3/6 and 1/3 = 2/6.','Add the numerators.'],answer:'5/6'},
    misconception:'Adding both numerators and denominators to get 2/5.'
  },
  {
    id:'operations',path:'base',topic:'Number Sense',title:'Choosing operations',
    summary:'Addition combines, subtraction finds a difference, multiplication makes equal groups, and division shares or measures groups.',
    concepts:['Estimate first to predict a reasonable answer.','Use place value to calculate accurately.','Use inverse operations to check an answer.'],
    example:{prompt:'There are 6 bags with 8 apples each. How many apples?',steps:['Equal groups suggest multiplication.','Calculate 6 × 8.'],answer:'48 apples'},
    misconception:'Choosing an operation only because a familiar number appears in the problem.'
  },
  {
    id:'area-perimeter-volume',path:'base',topic:'Geometry',title:'Perimeter, area, and volume',
    summary:'Perimeter measures a boundary, area measures a surface in square units, and volume measures three-dimensional space in cubic units.',
    concepts:['Rectangle perimeter: 2 × (length + width).','Rectangle area: length × width.','Rectangular-prism volume: length × width × height.'],
    example:{prompt:'A rectangle is 7 cm by 4 cm.',steps:['Perimeter: 2 × (7 + 4) = 22 cm.','Area: 7 × 4 = 28 cm².'],answer:'Perimeter 22 cm; area 28 cm²'},
    misconception:'Using area and perimeter interchangeably or forgetting square units.'
  },
  {
    id:'patterns-equations',path:'base',topic:'Algebra & Patterns',title:'Patterns and equations',
    summary:'A pattern rule explains how values change. An equation says two expressions have equal value.',
    concepts:['Undo operations in reverse order.','Keep an equation balanced by doing the same thing to both sides.','Test a solution by substituting it back.'],
    example:{prompt:'Solve 3x + 2 = 17.',steps:['Subtract 2 from both sides: 3x = 15.','Divide both sides by 3.','Check: 3(5) + 2 = 17.'],answer:'x = 5'},
    misconception:'Dividing before undoing the added or subtracted term.'
  },
  {
    id:'measurement-data',path:'base',topic:'Measurement & Data',title:'Units, averages, and probability',
    summary:'Units describe what was measured. Data summaries and probability help us describe evidence and uncertainty.',
    concepts:['Convert using known relationships such as 1 m = 100 cm.','Mean = total of values ÷ number of values.','Probability = favourable outcomes ÷ total outcomes.'],
    example:{prompt:'Find the mean of 4, 7, and 10.',steps:['Add: 4 + 7 + 10 = 21.','Divide by 3 values.'],answer:'7'},
    misconception:'Confusing the mean with whichever number is in the middle.'
  },
  {
    id:'integers-rationals',path:'advanced',topic:'Number',title:'Integers and rational numbers',
    summary:'Advanced number work extends fractions and decimals to negative values and connects ratios, rates, percentages, powers, and roots.',
    concepts:['A negative sign changes direction or position relative to zero.','Every rational number can be written as a fraction of integers.','Ratios and rates compare quantities multiplicatively.'],
    example:{prompt:'Evaluate −3 + 7 − 5.',steps:['Move 7 units right from −3 to reach 4.','Move 5 units left from 4.'],answer:'−1'},
    misconception:'Treating a negative sign as though it can be ignored.'
  },
  {
    id:'linear-relations',path:'advanced',topic:'Algebra',title:'Linear and non-linear relations',
    summary:'Relations can be represented with descriptions, tables, equations, and graphs. Linear relations have a constant rate of change.',
    concepts:['Slope describes vertical change per horizontal change.','The initial value is the output when the input is zero.','A changing rate of change signals a non-linear relation.'],
    example:{prompt:'For y = 3x + 2, find y when x = 4.',steps:['Substitute 4 for x.','Calculate 3(4) + 2.'],answer:'y = 14'},
    misconception:'Thinking the coefficient and initial value have the same role.'
  },
  {
    id:'pythagorean-transformations',path:'advanced',topic:'Geometry',title:'Right triangles and transformations',
    summary:'The Pythagorean theorem connects side lengths of right triangles. Transformations describe how figures move or change size.',
    concepts:['For a right triangle, a² + b² = c².','Translations, reflections, and rotations preserve size and shape.','Dilations preserve shape but change size by a scale factor.'],
    example:{prompt:'A right triangle has legs 6 and 8.',steps:['Calculate 6² + 8² = 36 + 64 = 100.','Take the square root of 100.'],answer:'Hypotenuse = 10'},
    misconception:'Using the Pythagorean theorem on triangles that are not right triangles.'
  },
  {
    id:'data-finance',path:'advanced',topic:'Data & Financial Literacy',title:'Data models and financial decisions',
    summary:'Advanced data work examines relationships, sampling, bias, and models. Financial mathematics applies percentages and growth to real decisions.',
    concepts:['A trend does not automatically prove causation.','Samples should represent the population being studied.','Interest, discounts, tax, and exchange rates are multiplicative changes.'],
    example:{prompt:'An $80 item is discounted by 25%.',steps:['Find 25% of $80: 0.25 × 80 = 20.','Subtract the discount: 80 − 20.'],answer:'$60 before tax'},
    misconception:'Subtracting 25 dollars when the discount is 25 percent.'
  }
];

