export type TopicId = 'decimals'|'fractions'|'geometry'|'algebra'|'measurement'|'data'|'number'|'word';
export type QuestionType = 'multiple-choice'|'numeric'|'fraction'|'ordering'|'true-false'|'tutor';
export type Difficulty = 1|2|3|4;
export type Grade = 1|2|3|4|5|6|7|8|9;
export type LearningPath = 'base'|'advanced';
export type OntarioStrandCode = 'A'|'B'|'C'|'D'|'E'|'F';
export type CoverageStatus = 'dedicated'|'partial'|'missing';
export interface PracticeSkillMetadata { grades:Grade[]; strand:OntarioStrandCode; objective:string; coverage:CoverageStatus }
export interface Topic { id: TopicId; name: string; icon: string; subtopics: ({ id: string; name: string } & PracticeSkillMetadata)[] }
export interface CurriculumTrace { jurisdiction:'Ontario'; curriculumVersion:'2020'; path:LearningPath; grade:Grade; strand:OntarioStrandCode; skillId:string; objective:string }
export interface GeneratorTrace { family:string; version:number; seed:number; fingerprint:string }
export interface BarGraphVisual { type:'bar-graph'; title:string; xLabel:string; yLabel:string; tickStep:number; bars:{label:string;value:number}[] }
export interface CircleDiagramVisual { type:'circle-diagram'; title:string; measurement:'radius'|'diameter'; value:number; unit:string }
export type QuestionVisual = BarGraphVisual|CircleDiagramVisual;
export interface Question { id:string; topicId:TopicId; subtopicId:string; difficulty:Difficulty; type:QuestionType; prompt:string; choices?:string[]; answer:string; explanation:string; teachingTip?:string; tags?:string[]; visual?:QuestionVisual; curriculum:CurriculumTrace; generator:GeneratorTrace }
export interface AnswerRecord { id:string; profileId:string; question:Question; answer:string; correct:boolean; didntKnow:boolean; timestamp:string }
export interface MasteryRecord { id:string; profileId:string; topicId:TopicId; subtopicId:string; totalAttempted:number; totalCorrect:number; totalIncorrect:number; recentResults:boolean[]; masteryScore:number; difficulty:Difficulty; lastPracticed:string; consecutiveCorrect:number; consecutiveIncorrect:number; wasWeak:boolean; improved:boolean }
export interface UserProfile { id:string; name:string; avatar:string; createdAt:string }
export interface Session { id:string; profileId:string; mode:string; startedAt:string; completedAt:string; questionCount:number; correctCount:number; answers:AnswerRecord[] }
export interface BaselineResult { id:string; profileId:string; completedAt:string; score:number; total:number; topicScores:Record<string,number> }
export interface AppSettings { activeProfileId?:string; hasSeenWelcome:boolean }
export interface AppBackup { schemaVersion:1; exportedAt:string; profiles:UserProfile[]; mastery:MasteryRecord[]; sessions:Session[]; answers:AnswerRecord[]; baselines:BaselineResult[]; settings:AppSettings }
export interface SessionConfig { count:number; style:'standard'|'adaptive'|'challenge'|'weak'; mix:'balanced'|'calculations'|'concepts'|'word'|'tutor'; topicIds:TopicId[]; subtopicIds:string[]; path?:LearningPath; grade?:Grade }
