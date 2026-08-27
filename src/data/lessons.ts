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
    practiceLinks:[{topicId:'data',subtopicId:'tables',label:'Tables and picture graphs',available:true}]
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
    id:'g2-math-thinking',path:'base',grade:2,strand:'A',strandName:'Mathematical Processes',topic:'Math Thinking',title:'Choose, compare, and explain strategies',duration:'20–25 min',
    summary:'A strong solution does more than produce an answer. It shows what the problem asks, uses a suitable representation, explains each decision, and checks the result in another way.',
    objectives:['Identify the important information in a problem.','Compare two valid strategies for the same problem.','Explain why a result is reasonable.'],
    concepts:['A useful representation reduces confusion: try a number line, drawing, table, equation, or concrete materials.','Different strategies can be correct and one may be more efficient for a particular problem.','An estimate or inverse operation can reveal an unreasonable answer.'],
    vocabulary:[{term:'efficient',meaning:'Solving with steps that are clear and do not add unnecessary work.'},{term:'reasoning',meaning:'The thinking used to connect information and reach a conclusion.'},{term:'estimate',meaning:'A close, sensible value used to predict or check an answer.'}],
    model:{title:'Two ways to solve 38 + 27',items:['Break apart: 30 + 20 + 8 + 7','Make a ten: 38 + 2 + 25','Both give 65'],caption:'A strategy is useful when you can explain it and check that it preserves the value of the numbers.'},
    example:{prompt:'Maya has 46 beads and receives 19 more. How many beads does she have?',steps:['Identify the action: the collection increases, so add.','Make a friendly number: move 4 from 19 to 46.','Calculate 50 + 15 = 65.','Estimate 46 + 20 is about 66, so 65 is reasonable.'],answer:'65 beads'},
    guidedPractice:{prompt:'How could you solve 72 - 28 by making a friendly number?',hint:'Subtract 30, then correct for the 2 extra that you subtracted.',answer:'72 - 30 = 42, then 42 + 2 = 44.'},
    check:{prompt:'Which is the best check for 58 + 24 = 82?',choices:['82 - 24 = 58','82 + 24 = 106','58 - 24 = 34'],answer:'82 - 24 = 58',explanation:'Subtraction is the inverse of addition, so it can check the original addition.'},
    misconception:'Thinking there is only one correct method. A different strategy is valid when it preserves the quantities and the reasoning is sound.',
    practiceLinks:[{topicId:'word',subtopicId:'arithmetic',label:'Grade 2 problem-solving stories',available:false}]
  },
  {
    id:'g2-numbers-to-200',path:'base',grade:2,strand:'B',strandName:'Number',topic:'Number',title:'Build, compare, and estimate numbers to 200',duration:'30–35 min',
    summary:'Three-digit numbers are organized into hundreds, tens, and ones. Place value helps us compose, decompose, compare, order, and estimate quantities.',
    objectives:['Represent whole numbers to 200 in several ways.','Compare and order numbers using place value.','Estimate a quantity and explain the benchmark used.'],
    concepts:['Ten ones regroup as one ten, and ten tens regroup as one hundred.','The value of a digit depends on its position: the 4 in 147 means four tens.','To compare numbers, compare hundreds first, then tens, then ones.'],
    vocabulary:[{term:'hundreds',meaning:'Groups made from ten tens, or one hundred ones.'},{term:'expanded form',meaning:'A number written as the sum of its place values.'},{term:'benchmark',meaning:'A familiar amount used to make an estimate or comparison.'}],
    model:{title:'Represent 147',items:['1 hundred','4 tens','7 ones','100 + 40 + 7','one hundred forty-seven'],caption:'Each representation names the same quantity and makes a different feature visible.'},
    example:{prompt:'Which is greater: 158 or 185?',steps:['Both numbers have 1 hundred.','Compare the tens: 5 tens is less than 8 tens.','The ones do not need to be compared.'],answer:'185 is greater than 158'},
    guidedPractice:{prompt:'Write 132 in expanded form.',hint:'Name the value of the hundreds digit, tens digit, and ones digit.',answer:'132 = 100 + 30 + 2.'},
    check:{prompt:'What is the value of the 6 in 164?',choices:['60','6','600'],answer:'60',explanation:'The 6 is in the tens place, so it represents six tens, or 60.'},
    misconception:'Comparing only the last digit. Place value comparisons begin with the greatest place, moving from left to right.',
    practiceLinks:[{topicId:'number',subtopicId:'place-value',label:'Place value and comparison',available:true},{topicId:'number',subtopicId:'estimation',label:'Estimate quantities',available:true}]
  },
  {
    id:'g2-operations-fractions',path:'base',grade:2,strand:'B',strandName:'Number',topic:'Number',title:'Add, subtract, group, and share',duration:'35–40 min',
    summary:'Addition and subtraction solve joining, separating, and comparing problems. Equal groups introduce multiplication and division, while equal shares introduce unit fractions.',
    objectives:['Add and subtract two-digit numbers with flexible strategies.','Represent equal groups and equal sharing.','Identify halves, thirds, and fourths of wholes and sets.'],
    concepts:['Regroup ten ones as one ten when it makes a calculation easier.','Three groups of four can be written 4 + 4 + 4 and described as 3 groups of 4.','Fractional parts must be equal: one fourth is one of four equal parts.'],
    vocabulary:[{term:'regroup',meaning:'To exchange equal place-value units, such as ten ones for one ten.'},{term:'equal groups',meaning:'Groups containing the same number of objects.'},{term:'unit fraction',meaning:'One equal part of a whole, such as one half or one fourth.'}],
    model:{title:'Connect equal groups and fractions',items:['3 groups of 4 = 12','12 shared by 3 = 4 each','1 of 4 equal parts = one fourth'],caption:'Groups describe repeated quantities; fractions describe equal parts of one whole or one set.'},
    example:{prompt:'There are 4 plates with 3 crackers on each plate. How many crackers are there?',steps:['The plates are equal groups.','Write repeated addition: 3 + 3 + 3 + 3.','Combine the groups: 6, 9, 12.'],answer:'12 crackers'},
    guidedPractice:{prompt:'Eight strawberries are shared equally by 2 children. How many does each child receive?',hint:'Deal one strawberry to each child until all eight are shared.',answer:'Each child receives 4 strawberries.'},
    check:{prompt:'Which picture description shows one third?',choices:['1 of 3 equal parts shaded','1 of 2 equal parts shaded','3 of 4 equal parts shaded'],answer:'1 of 3 equal parts shaded',explanation:'One third means one of three equal parts.'},
    misconception:'Naming a fraction by counting unequal pieces. The denominator tells how many equal parts make the whole.',
    practiceLinks:[{topicId:'number',subtopicId:'addition',label:'Two-digit addition',available:true},{topicId:'number',subtopicId:'subtraction',label:'Two-digit subtraction',available:true},{topicId:'fractions',subtopicId:'numerator-and-denominator',label:'Equal fraction parts',available:true}]
  },
  {
    id:'g2-patterns-code',path:'base',grade:2,strand:'C',strandName:'Algebra',topic:'Algebra',title:'Growing patterns, equality, and grid instructions',duration:'30–35 min',
    summary:'Growing patterns change by a constant rule. Balanced equations express equality, and precise code can describe movement through a grid.',
    objectives:['Extend a growing pattern and state its rule.','Find a missing value that keeps an equation balanced.','Write and follow an ordered sequence of movement instructions.'],
    concepts:['A growing pattern has a term number and a value that changes according to a rule.','Both sides of an equal sign must represent the same amount.','Code instructions must name the action, amount, and order clearly.'],
    vocabulary:[{term:'term',meaning:'One item or stage in a pattern.'},{term:'rule',meaning:'A description of how a pattern repeats or changes.'},{term:'algorithm',meaning:'An ordered set of instructions for completing a task.'}],
    model:{title:'A pattern that grows by 3',items:['Term 1: 4','Term 2: 7','Term 3: 10','Term 4: 13'],caption:'The rule is start at 4 and add 3 each time. The difference between consecutive terms stays constant.'},
    example:{prompt:'What number makes 18 + 7 = 20 + __ true?',steps:['Find the left value: 18 + 7 = 25.','The right side must also equal 25.','Solve 20 + 5 = 25.'],answer:'5'},
    guidedPractice:{prompt:'Continue 6, 10, 14, 18, __ and state the rule.',hint:'Find the change from one term to the next.',answer:'22; start at 6 and add 4 each time.'},
    check:{prompt:'Which instruction moves a character two squares right and one square up?',choices:['Right 2, then up 1','Up 2, then left 1','Right 1, then down 2'],answer:'Right 2, then up 1',explanation:'The instruction matches both the direction and the number of grid squares.'},
    misconception:'Describing a growing pattern only by what it looks like. A complete rule states the starting value and the constant change.',
    practiceLinks:[{topicId:'algebra',subtopicId:'number-patterns',label:'Growing number patterns',available:true},{topicId:'algebra',subtopicId:'missing-numbers',label:'Balanced equations',available:true}]
  },
  {
    id:'g2-data',path:'base',grade:2,strand:'D',strandName:'Data',topic:'Data',title:'Collect, display, and compare data',duration:'30–35 min',
    summary:'A good data investigation begins with a clear question. Data can be organized in tally tables, frequency tables, picture graphs, or bar graphs to reveal comparisons.',
    objectives:['Create a question with clear response categories.','Organize categorical or discrete data in a table and graph.','Compare categories and support a conclusion with evidence.'],
    concepts:['The data you collect must match the question you are trying to answer.','A graph needs a title, labelled categories, a scale, and accurate bar heights or symbols.','Differences can be described with comparison language such as more than, fewer than, or equal to.'],
    vocabulary:[{term:'frequency',meaning:'The number of times a value or category occurs.'},{term:'scale',meaning:'The value represented by each interval or symbol on a graph.'},{term:'discrete data',meaning:'Countable data, such as the number of books read.'}],
    model:{title:'Books read this month',items:['Asha  |||| 4','Ben   || 2','Chen  ||||| 5'],caption:'The tally marks show frequency. Chen read the most books, and Asha read two more books than Ben.'},
    example:{prompt:'A graph shows 6 votes for cats, 4 for dogs, and 3 for fish. How many more votes did cats receive than fish?',steps:['Read the two required frequencies: cats 6 and fish 3.','The question asks for a comparison, so subtract.','Calculate 6 - 3 = 3.'],answer:'Cats received 3 more votes than fish.'},
    guidedPractice:{prompt:'Using the same graph, how many votes were collected altogether?',hint:'Combine all three category frequencies.',answer:'6 + 4 + 3 = 13 votes.'},
    check:{prompt:'What must a bar graph include so readers know what each bar represents?',choices:['Category labels','Decorative pictures only','Bars in random order'],answer:'Category labels',explanation:'Labels connect each bar to its category and make the display interpretable.'},
    misconception:'Reading the tallest bar correctly but ignoring the graph scale. Always determine what each interval represents.',
    practiceLinks:[{topicId:'data',subtopicId:'tables',label:'Tables and tally data',available:true},{topicId:'data',subtopicId:'bar-graphs',label:'Read bar graphs',available:true}]
  },
  {
    id:'g2-spatial',path:'base',grade:2,strand:'E',strandName:'Spatial Sense',topic:'Spatial Sense',title:'Measure, tell time, locate, and build shapes',duration:'35–40 min',
    summary:'Standard units make measurements comparable. Spatial language describes time, location, movement, and how two-dimensional and three-dimensional shapes can be composed or decomposed.',
    objectives:['Measure length with centimetres or metres and choose a suitable unit.','Tell time to five-minute intervals and describe duration.','Describe locations, movements, and shape composition.'],
    concepts:['Choose a unit that matches the size of the object: centimetres for a pencil and metres for a room.','The minute hand moves in five-minute intervals between hour numbers.','Shapes can be combined to make new shapes and taken apart in more than one way.'],
    vocabulary:[{term:'centimetre',meaning:'A standard metric unit used for shorter lengths.'},{term:'duration',meaning:'How much time passes from start to finish.'},{term:'compose',meaning:'To combine smaller shapes to make a larger shape.'},{term:'location',meaning:'The position of an object relative to another object or reference point.'}],
    model:{title:'Read 3:25 on an analog clock',items:['Hour hand: just past 3','Minute hand: on 5','5 groups of 5 minutes = 25'],caption:'The short hand shows the hour and the long hand counts minutes in groups of five.'},
    example:{prompt:'A lesson starts at 10:10 and lasts 25 minutes. When does it end?',steps:['Start at 10:10.','Count forward four groups of 5 minutes to reach 10:30.','Count one more group of 5 minutes.'],answer:'10:35'},
    guidedPractice:{prompt:'Would centimetres or metres be better for measuring a classroom?',hint:'Think about whether the length is close to a fingertip width or a large step.',answer:'Metres are the more suitable unit.'},
    check:{prompt:'Which shape can be composed from two equal triangles joined along one side?',choices:['A larger triangle or quadrilateral','Only a circle','Only a sphere'],answer:'A larger triangle or quadrilateral',explanation:'The result depends on how the triangle edges are joined; straight-sided shapes can be composed in several ways.'},
    misconception:'Beginning a ruler measurement at the ruler edge when the zero mark is elsewhere. Align the object with zero and read the endpoint.',
    practiceLinks:[{topicId:'measurement',subtopicId:'length',label:'Measure and compare length',available:true},{topicId:'measurement',subtopicId:'time',label:'Tell and compare time',available:true},{topicId:'geometry',subtopicId:'properties-of-shapes',label:'Shape properties',available:true}]
  },
  {
    id:'g2-money',path:'base',grade:2,strand:'F',strandName:'Financial Literacy',topic:'Money',title:'Make the same amount in different ways',duration:'25–30 min',
    summary:'The same money value can be represented by different combinations of Canadian coins and bills. Flexible combinations help us count, compare, and prepare exact amounts.',
    objectives:['Determine the total value of a collection of coins.','Represent an amount using two or more different combinations.','Explain why coin count and money value are not the same.'],
    concepts:['Count coins by grouping equal values and skip-counting.','Equivalent combinations have the same total value even when they use different numbers of coins.','One dollar is equal to 100 cents, and a two-dollar coin is equal to 200 cents.'],
    vocabulary:[{term:'combination',meaning:'A selection of coins or bills used together.'},{term:'equivalent',meaning:'Different representations that have the same value.'},{term:'exact amount',meaning:'A money total that matches a price without needing change.'}],
    model:{title:'Three ways to make 50 cents',items:['2 quarters','5 dimes','10 nickels'],caption:'The number of coins changes, but each combination has a total value of 50 cents.'},
    example:{prompt:'Show two ways to make 75 cents.',steps:['Begin with familiar coin values.','First combination: 3 quarters = 25 + 25 + 25.','Second combination: 1 quarter + 5 dimes = 25 + 50.','Check that both totals equal 75 cents.'],answer:'3 quarters, or 1 quarter and 5 dimes'},
    guidedPractice:{prompt:'How can you make $2 using only loonies?',hint:'Each loonie is worth $1.',answer:'Use 2 loonies.'},
    check:{prompt:'Which combination has the same value as one quarter?',choices:['Two dimes and one nickel','Two nickels','One dime and one nickel'],answer:'Two dimes and one nickel',explanation:'10 cents + 10 cents + 5 cents equals 25 cents, the value of one quarter.'},
    misconception:'Assuming that more coins always means more money. Compare the combined values, not only the number of coins.',
    practiceLinks:[{topicId:'measurement',subtopicId:'money',label:'Canadian coin combinations',available:true}]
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
