export type TopicId = 'decimals'|'fractions'|'geometry'|'algebra'|'measurement'|'data'|'number'|'word';
export type QuestionType = 'multiple-choice'|'numeric'|'fraction'|'ordering'|'true-false'|'tutor';
export type Difficulty = 1|2|3|4;
export interface Topic { id: TopicId; name: string; icon: string; subtopics: { id: string; name: string }[] }
export interface Question { id:string; topicId:TopicId; subtopicId:string; difficulty:Difficulty; type:QuestionType; prompt:string; choices?:string[]; answer:string; explanation:string; teachingTip?:string; tags?:string[] }
export interface AnswerRecord { id:string; profileId:string; question:Question; answer:string; correct:boolean; didntKnow:boolean; timestamp:string }
export interface MasteryRecord { id:string; profileId:string; topicId:TopicId; subtopicId:string; totalAttempted:number; totalCorrect:number; totalIncorrect:number; recentResults:boolean[]; masteryScore:number; difficulty:Difficulty; lastPracticed:string; consecutiveCorrect:number; consecutiveIncorrect:number; wasWeak:boolean; improved:boolean }
export interface UserProfile { id:string; name:string; avatar:string; createdAt:string }
export interface Session { id:string; profileId:string; mode:string; startedAt:string; completedAt:string; questionCount:number; correctCount:number; answers:AnswerRecord[] }
export interface BaselineResult { id:string; profileId:string; completedAt:string; score:number; total:number; topicScores:Record<string,number> }
export interface AppSettings { activeProfileId?:string; hasSeenWelcome:boolean }
export interface AppBackup { schemaVersion:1; exportedAt:string; profiles:UserProfile[]; mastery:MasteryRecord[]; sessions:Session[]; answers:AnswerRecord[]; baselines:BaselineResult[]; settings:AppSettings }
export interface SessionConfig { count:number; style:'standard'|'adaptive'|'challenge'|'weak'; mix:'balanced'|'calculations'|'concepts'|'word'|'tutor'; topicIds:TopicId[]; subtopicIds:string[] }
