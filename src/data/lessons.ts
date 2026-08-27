import type { Grade, OntarioStrandCode, TopicId } from '../types';

export type LearningPath = 'base' | 'advanced';

export interface Lesson {
  id: string;
  path: LearningPath;
  grade: Grade;
  strand: OntarioStrandCode;
  strandName: string;
  topic: string;
  title: string;
  duration: string;
  summary: string;
  objectives: string[];
  concepts: string[];
  vocabulary: { term:string; meaning:string }[];
  model: { title:string; items:string[]; caption:string };
  example: { prompt: string; steps: string[]; answer: string };
  guidedPractice: { prompt:string; hint:string; answer:string };
  check: { prompt:string; choices:string[]; answer:string; explanation:string };
  misconception: string;
  practiceLinks: { topicId:TopicId; subtopicId:string; label:string; available:boolean }[];
}

export const LESSONS: Lesson[] = [
  {
    id:'g1-math-thinking',path:'base',grade:1,strand:'A',strandName:'Mathematical Processes',topic:'Math Thinking',title:'How mathematicians solve problems',duration:'15–20 min',
    summary:'Mathematics is more than finding an answer. Mathematicians notice, choose a tool, try a strategy, explain their thinking, and check whether the result makes sense.',
    objectives:['Describe what a problem is asking.','Choose a useful tool or representation.','Explain and check a solution.'],
    concepts:['Pause and ask: What do I know? What do I need to find?','A drawing, object, number line, table, or equation can make thinking visible.','A mistake is information: it shows which part to reconsider.'],
    vocabulary:[{term:'strategy',meaning:'A plan for solving a problem.'},{term:'represent',meaning:'To show an idea with objects, pictures, words, or numbers.'},{term:'check',meaning:'To test whether an answer is reasonable.'}],
    model:{title:'A five-step problem-solving path',items:['1 Notice','2 Plan','3 Try','4 Explain','5 Check'],caption:'You may move backward and try a different plan. Good problem solving is not always a straight line.'},
    example:{prompt:'There are 5 red blocks and 3 blue blocks. How many blocks altogether?',steps:['Notice: we are combining two groups.','Plan: draw or count the two groups.','Try: 5 + 3 = 8.','Explain: start at 5 and count on 3 more.','Check: 8 is greater than both groups, so it makes sense.'],answer:'8 blocks'},
    guidedPractice:{prompt:'Sam has 4 shells and finds 2 more. What could you draw to solve the problem?',hint:'Show one group of 4 and another group of 2, then combine them.',answer:'Draw 4 shells and 2 shells; count 6 shells altogether.'},
    check:{prompt:'Which question is most useful before solving?',choices:['What do I know and what must I find?','How fast can I answer?','Which number looks biggest?'],answer:'What do I know and what must I find?',explanation:'Understanding the known information and the goal helps you choose a sensible strategy.'},
    misconception:'Believing that strong mathematicians never make mistakes. Strong mathematicians notice mistakes, explain them, and revise their strategy.',
    practiceLinks:[{topicId:'word',subtopicId:'arithmetic',label:'Grade 1 problem-solving stories',available:false}]
  },
  {
    id:'g1-numbers-to-50',path:'base',grade:1,strand:'B',strandName:'Number',topic:'Number',title:'Read, build, and compare numbers to 50',duration:'25–30 min',
    summary:'A number tells how many. Numbers can be shown with objects, drawings, words, numerals, ten frames, or groups of tens and ones. Different representations can describe the same quantity.',
    objectives:['Read and represent whole numbers to 50.','Compose and decompose a number in different ways.','Compare quantities using greater than, less than, and equal to.'],
    concepts:['Ten ones can be regrouped as one ten.','A number can be decomposed in more than one way: 14 is 10 + 4, 7 + 7, or 15 − 1.','When comparing, match objects or compare tens first, then ones.'],
    vocabulary:[{term:'numeral',meaning:'A written symbol for a number, such as 24.'},{term:'compose',meaning:'To put parts together to make a number.'},{term:'decompose',meaning:'To break a number into parts.'},{term:'greater',meaning:'A quantity that has more.'}],
    model:{title:'Build 24 with tens and ones',items:['TEN','TEN','●','●','●','●'],caption:'Two tens and four ones make 24. The digit 2 tells the number of tens; the digit 4 tells the number of ones.'},
    example:{prompt:'Show two ways to make 18.',steps:['Use place value: one ten and eight ones gives 10 + 8.','Split it into equal parts: 9 + 9.','Check both totals by counting on.'],answer:'18 = 10 + 8 and 18 = 9 + 9'},
    guidedPractice:{prompt:'Which is greater: 27 or 32?',hint:'Compare the tens before the ones.',answer:'32 is greater because 3 tens are more than 2 tens.'},
    check:{prompt:'Which expression also makes 16?',choices:['10 + 6','10 + 5','20 + 6'],answer:'10 + 6',explanation:'One ten and six ones make sixteen.'},
    misconception:'Reading 24 as 2 + 4. The digits have place values: 2 tens and 4 ones make 24.',
    practiceLinks:[{topicId:'number',subtopicId:'place-value',label:'Numbers to 50',available:false}]
  },
  {
    id:'g1-add-subtract',path:'base',grade:1,strand:'B',strandName:'Number',topic:'Number',title:'Addition and subtraction stories',duration:'25–30 min',
    summary:'Addition can combine groups or describe an increase. Subtraction can describe taking away, finding what remains, or comparing two quantities.',
    objectives:['Represent addition and subtraction situations.','Use counting on, counting back, and making ten.','Explain how addition and subtraction are connected.'],
    concepts:['The equal sign means both sides have the same value.','Counting on is often more efficient than starting at one.','Addition and subtraction are inverse operations: 7 + 3 = 10, so 10 − 3 = 7.'],
    vocabulary:[{term:'add',meaning:'To combine quantities or find a total.'},{term:'subtract',meaning:'To take away or find a difference.'},{term:'equal',meaning:'Having the same value.'},{term:'difference',meaning:'How far apart two quantities are.'}],
    model:{title:'Make ten to add 8 + 5',items:['8 + 2 = 10','5 = 2 + 3','10 + 3 = 13'],caption:'Move 2 from the group of 5 to complete a ten. Then add the 3 that remain.'},
    example:{prompt:'Lina has 8 stickers and receives 5 more. How many does she have?',steps:['The amount increases, so add.','Break 5 into 2 and 3.','Use 8 + 2 = 10, then 10 + 3 = 13.','Check by counting on five numbers from 8.'],answer:'13 stickers'},
    guidedPractice:{prompt:'There are 14 birds. Four fly away. How many remain?',hint:'Start at 14 and count back 4, or use the fact 10 + 4 = 14.',answer:'10 birds remain.'},
    check:{prompt:'Which equation matches “9 apples and 3 more apples”?',choices:['9 + 3 = 12','9 − 3 = 6','12 + 3 = 15'],answer:'9 + 3 = 12',explanation:'The words “more apples” describe an increase, so the groups are combined.'},
    misconception:'Thinking subtraction always means “make the number smaller” without considering the story. It can also compare two quantities to find their difference.',
    practiceLinks:[{topicId:'number',subtopicId:'addition',label:'Addition within 50',available:true},{topicId:'number',subtopicId:'subtraction',label:'Subtraction within 50',available:true}]
  },
  {
    id:'g1-patterns-equality-code',path:'base',grade:1,strand:'C',strandName:'Algebra',topic:'Algebra',title:'Patterns, equality, and ordered steps',duration:'25–30 min',
    summary:'A pattern repeats or changes according to a rule. An equation is balanced when both sides have the same value. A code is an ordered list of instructions.',
    objectives:['Identify, extend, and describe repeating patterns.','Determine a missing value that keeps an equation equal.','Put instructions in a logical order.'],
    concepts:['Name a pattern by its repeating core, such as red-blue-blue.','The equal sign means “has the same value as,” not “the answer comes next.”','Instructions must be precise and in the correct order.'],
    vocabulary:[{term:'pattern core',meaning:'The shortest part of a repeating pattern that repeats.'},{term:'equation',meaning:'A statement that two expressions have equal value.'},{term:'sequence',meaning:'Steps arranged in a particular order.'}],
    model:{title:'Find the repeating core',items:['▲','●','●','▲','●','●','▲','?'],caption:'The core is triangle-circle-circle. After the final triangle comes a circle.'},
    example:{prompt:'What number makes 6 + 2 = 5 + __ true?',steps:['Find the value on the left: 6 + 2 = 8.','The right side must also equal 8.','Ask: 5 plus what equals 8?'],answer:'3'},
    guidedPractice:{prompt:'Continue the pattern: clap, tap, clap, tap, __.',hint:'Say the shortest repeating part: clap-tap.',answer:'clap'},
    check:{prompt:'Which statement is true?',choices:['4 + 3 = 5 + 2','4 + 3 = 4 + 2','4 + 3 = 3 + 3'],answer:'4 + 3 = 5 + 2',explanation:'Both sides have a value of 7, so the equation is balanced.'},
    misconception:'Treating the equal sign as a signal to calculate only what is on the left. It states that the values on both sides are the same.',
    practiceLinks:[{topicId:'algebra',subtopicId:'missing-numbers',label:'Missing numbers',available:true},{topicId:'algebra',subtopicId:'number-patterns',label:'Number patterns',available:true}]
  },
  {
    id:'g1-data',path:'base',grade:1,strand:'D',strandName:'Data',topic:'Data',title:'Sort, tally, display, and read data',duration:'25–30 min',
    summary:'Data are pieces of information collected to answer a question. We sort data into categories and organize them in a table or graph so that patterns are easier to see.',
    objectives:['Ask a question that can be answered with data.','Sort objects or responses into categories.','Read a simple table or one-to-one picture graph and draw a conclusion.'],
    concepts:['Categories should be clear so each response has a sensible place.','In a one-to-one picture graph, each symbol represents one item unless a different key is shown.','A conclusion should use evidence from the display.'],
    vocabulary:[{term:'data',meaning:'Information collected to answer a question.'},{term:'category',meaning:'A group of items that share a feature.'},{term:'tally',meaning:'A quick mark used for counting.'},{term:'conclusion',meaning:'A statement supported by the data.'}],
    model:{title:'Favourite fruit survey',items:['Apple  ●●●●','Pear   ●●','Orange ●●●'],caption:'Each dot represents one vote. Apple has 4 votes, the greatest number of votes.'},
    example:{prompt:'The graph shows 4 apple votes, 2 pear votes, and 3 orange votes. How many votes were collected?',steps:['Count each category: 4, 2, and 3.','Combine the categories: 4 + 2 + 3.','Check that every symbol was counted once.'],answer:'9 votes'},
    guidedPractice:{prompt:'How many more people chose apple than pear?',hint:'Compare 4 apple votes with 2 pear votes.',answer:'2 more people chose apple.'},
    check:{prompt:'Which conclusion is supported by the graph?',choices:['Apple received the most votes.','Pear received the most votes.','Nobody chose orange.'],answer:'Apple received the most votes.',explanation:'Apple has 4 symbols, more than orange with 3 and pear with 2.'},
    misconception:'Choosing a conclusion because it sounds likely instead of checking the actual counts in the display.',
    practiceLinks:[{topicId:'data',subtopicId:'tables',label:'Tables and picture graphs',available:false}]
  },
  {
    id:'g1-spatial',path:'base',grade:1,strand:'E',strandName:'Spatial Sense',topic:'Spatial Sense',title:'Compare measures and describe shapes',duration:'30–35 min',
    summary:'Measurement compares an attribute such as length, mass, capacity, or time. Spatial reasoning also helps us describe, sort, build, and take apart shapes.',
    objectives:['Compare objects by length, mass, and capacity.','Measure consistently with equal-sized non-standard units.','Describe shapes using observable attributes.'],
    concepts:['Compare the same attribute: length with length, not length with mass.','Measurement units must be equal in size and placed without gaps or overlaps.','A shape can be described by sides, corners, flat faces, and curved surfaces.'],
    vocabulary:[{term:'length',meaning:'How long an object is.'},{term:'mass',meaning:'How heavy an object is.'},{term:'capacity',meaning:'How much a container can hold.'},{term:'attribute',meaning:'A feature that can be observed or measured.'}],
    model:{title:'Measure with equal-sized cubes',items:['Pencil: ■■■■■■','Crayon: ■■■■'],caption:'The pencil is 6 cubes long and the crayon is 4 cubes long. Using equal cubes makes the comparison fair.'},
    example:{prompt:'A ribbon is 7 equal cubes long. A string is 5 equal cubes long. Which is longer, and by how much?',steps:['Compare the two lengths measured with the same unit.','Seven is greater than five.','Find the difference: 7 − 5 = 2.'],answer:'The ribbon is 2 cubes longer.'},
    guidedPractice:{prompt:'A can holds 4 cups of water and a bottle holds 6 cups. Which has greater capacity?',hint:'Greater capacity means it can hold more.',answer:'The bottle has greater capacity.'},
    check:{prompt:'Which is the fairest way to measure a book?',choices:['Use equal cubes with no gaps.','Use large and small blocks mixed together.','Leave spaces between the cubes.'],answer:'Use equal cubes with no gaps.',explanation:'Equal units placed end to end make a consistent measurement.'},
    misconception:'Using different-sized units and comparing only the number of units. A fair comparison uses the same unit.',
    practiceLinks:[{topicId:'measurement',subtopicId:'length',label:'Length comparisons',available:false},{topicId:'geometry',subtopicId:'properties-of-shapes',label:'Shape properties',available:true}]
  },
  {
    id:'g1-money',path:'base',grade:1,strand:'F',strandName:'Financial Literacy',topic:'Money',title:'Meet Canadian coins and bills',duration:'20–25 min',
    summary:'Canadian money includes coins and bills with different values. The size of a coin does not always tell its value, so we identify money by its name, image, colour, and written value.',
    objectives:['Recognize common Canadian coins and bills.','Compare the values of two pieces of money.','Combine simple coin values by counting in equal jumps.'],
    concepts:['100 cents make 1 dollar.','A nickel is 5 cents, a dime is 10 cents, a quarter is 25 cents, a loonie is 1 dollar, and a toonie is 2 dollars.','Count equal coins by skip-counting their values.'],
    vocabulary:[{term:'cent',meaning:'One hundredth of a dollar.'},{term:'value',meaning:'How much a coin or bill is worth.'},{term:'loonie',meaning:'The Canadian one-dollar coin.'},{term:'toonie',meaning:'The Canadian two-dollar coin.'}],
    model:{title:'Common Canadian coin values',items:['Nickel 5¢','Dime 10¢','Quarter 25¢','Loonie $1','Toonie $2'],caption:'Identify a coin by its features and written value, not only by its physical size.'},
    example:{prompt:'What is the value of three dimes?',steps:['Each dime is worth 10 cents.','Skip-count by tens: 10, 20, 30.','Write the total with the cent symbol.'],answer:'30¢'},
    guidedPractice:{prompt:'Which is worth more: one quarter or two dimes?',hint:'A quarter is 25¢. Two dimes are 10¢ + 10¢.',answer:'One quarter is worth more: 25¢ is greater than 20¢.'},
    check:{prompt:'Which coin is worth 10 cents?',choices:['Dime','Nickel','Quarter'],answer:'Dime',explanation:'A Canadian dime has a value of 10 cents.'},
    misconception:'Assuming the physically largest coin must have the greatest value. Coin value is identified by the coin, not size alone.',
    practiceLinks:[{topicId:'measurement',subtopicId:'money',label:'Canadian money recognition',available:false}]
  },
  {
    id:'integers-rationals',path:'advanced',grade:7,strand:'B',strandName:'Number',topic:'Number',title:'Integers and rational numbers',duration:'Preview',
    summary:'Advanced number work extends fractions and decimals to negative values and connects ratios, rates, percentages, powers, and roots.',
    objectives:['Interpret positive and negative quantities.','Connect rational-number representations.'],concepts:['A negative sign changes direction or position relative to zero.','Every rational number can be written as a fraction of integers.','Ratios and rates compare quantities multiplicatively.'],
    vocabulary:[{term:'integer',meaning:'A whole number, its opposite, or zero.'},{term:'rational number',meaning:'A number that can be expressed as a fraction of integers.'}],
    model:{title:'Integer movement',items:['−3','→ +7','4','← 5','−1'],caption:'Positive movement goes right and negative movement goes left on a number line.'},
    example:{prompt:'Evaluate −3 + 7 − 5.',steps:['Move 7 units right from −3 to reach 4.','Move 5 units left from 4.'],answer:'−1'},
    guidedPractice:{prompt:'Evaluate −2 + 6.',hint:'Move six spaces right from negative two.',answer:'4'},
    check:{prompt:'Which number is farthest left?',choices:['−5','−2','1'],answer:'−5',explanation:'Smaller integers appear farther left on a number line.'},
    misconception:'Treating a negative sign as though it can be ignored.',practiceLinks:[]
  },
  {
    id:'linear-relations',path:'advanced',grade:9,strand:'C',strandName:'Algebra',topic:'Algebra',title:'Linear and non-linear relations',duration:'Preview',
    summary:'Relations can be represented with descriptions, tables, equations, and graphs. Linear relations have a constant rate of change.',
    objectives:['Interpret rate of change and initial value.','Move between equations, tables, and graphs.'],concepts:['Slope describes vertical change per horizontal change.','The initial value is the output when the input is zero.','A changing rate of change signals a non-linear relation.'],
    vocabulary:[{term:'slope',meaning:'The rate of change of a relation.'},{term:'initial value',meaning:'The output when the input is zero.'}],
    model:{title:'Read y = 3x + 2',items:['rate: 3','initial value: 2'],caption:'The output starts at 2 and increases by 3 for every increase of 1 in x.'},
    example:{prompt:'For y = 3x + 2, find y when x = 4.',steps:['Substitute 4 for x.','Calculate 3(4) + 2.'],answer:'y = 14'},
    guidedPractice:{prompt:'For y = 2x + 1, find y when x = 3.',hint:'Replace x with 3.',answer:'7'},
    check:{prompt:'What is the initial value in y = 5x − 4?',choices:['5','−4','x'],answer:'−4',explanation:'The constant term is the output when x equals zero.'},
    misconception:'Thinking the coefficient and initial value have the same role.',practiceLinks:[]
  },
  {
    id:'pythagorean-transformations',path:'advanced',grade:8,strand:'E',strandName:'Spatial Sense',topic:'Geometry',title:'Right triangles and transformations',duration:'Preview',
    summary:'The Pythagorean theorem connects side lengths of right triangles. Transformations describe how figures move or change size.',
    objectives:['Use the Pythagorean theorem in right triangles.','Distinguish rigid transformations from dilations.'],concepts:['For a right triangle, a² + b² = c².','Translations, reflections, and rotations preserve size and shape.','Dilations preserve shape but change size by a scale factor.'],
    vocabulary:[{term:'hypotenuse',meaning:'The side opposite the right angle.'},{term:'transformation',meaning:'A rule that moves or changes a figure.'}],
    model:{title:'A 6–8–10 right triangle',items:['6² = 36','8² = 64','36 + 64 = 100','√100 = 10'],caption:'The hypotenuse is the square root of the sum of the squares of the legs.'},
    example:{prompt:'A right triangle has legs 6 and 8.',steps:['Calculate 6² + 8² = 36 + 64 = 100.','Take the square root of 100.'],answer:'Hypotenuse = 10'},
    guidedPractice:{prompt:'A right triangle has legs 3 and 4. Find the hypotenuse.',hint:'Calculate 3² + 4².',answer:'5'},
    check:{prompt:'When may the Pythagorean theorem be used?',choices:['For a right triangle','For every triangle','Only for squares'],answer:'For a right triangle',explanation:'The theorem relates the side lengths of right triangles.'},
    misconception:'Using the Pythagorean theorem on triangles that are not right triangles.',practiceLinks:[]
  },
  {
    id:'data-finance',path:'advanced',grade:8,strand:'D',strandName:'Data and Financial Literacy',topic:'Data & Finance',title:'Data models and financial decisions',duration:'Preview',
    summary:'Advanced data work examines relationships, sampling, bias, and models. Financial mathematics applies percentages and growth to real decisions.',
    objectives:['Evaluate claims made from data.','Apply percentage changes to financial decisions.'],concepts:['A trend does not automatically prove causation.','Samples should represent the population being studied.','Interest, discounts, tax, and exchange rates are multiplicative changes.'],
    vocabulary:[{term:'sample',meaning:'A subset used to learn about a population.'},{term:'discount',meaning:'An amount or percentage removed from a price.'}],
    model:{title:'A 25% discount',items:['Original $80','25% = $20','Sale price $60'],caption:'Find the discount amount, then subtract it from the original price.'},
    example:{prompt:'An $80 item is discounted by 25%.',steps:['Find 25% of $80: 0.25 × 80 = 20.','Subtract the discount: 80 − 20.'],answer:'$60 before tax'},
    guidedPractice:{prompt:'A $40 item is discounted by 10%. What is the sale price?',hint:'Ten percent of $40 is $4.',answer:'$36'},
    check:{prompt:'What does a 20% discount mean?',choices:['Remove 20% of the original price','Remove $20 every time','Pay 20% more'],answer:'Remove 20% of the original price',explanation:'A percentage discount is calculated from the original price.'},
    misconception:'Subtracting 25 dollars when the discount is 25 percent.',practiceLinks:[]
  }
];
