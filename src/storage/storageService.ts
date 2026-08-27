import type { AnswerRecord, AppBackup, AppSettings, BaselineResult, MasteryRecord, Session, UserProfile } from '../types';

export const DB_NAME='math-practice-db', DB_VERSION=1;
const stores=['profiles','mastery','sessions','answers','baselines','settings'] as const;
type Store=typeof stores[number];
export const openDatabase=():Promise<IDBDatabase>=>new Promise((resolve,reject)=>{const req=indexedDB.open(DB_NAME,DB_VERSION);req.onupgradeneeded=()=>{for(const s of stores)if(!req.result.objectStoreNames.contains(s))req.result.createObjectStore(s,{keyPath:'id'});};req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});
const tx=<T>(store:Store,mode:IDBTransactionMode,work:(s:IDBObjectStore)=>IDBRequest<T>):Promise<T>=>openDatabase().then(db=>new Promise((resolve,reject)=>{const t=db.transaction(store,mode),req=work(t.objectStore(store));req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);t.oncomplete=()=>db.close();}));
const getAll=<T>(s:Store)=>tx<T[]>(s,'readonly',x=>x.getAll());
const put=<T>(s:Store,value:T)=>tx<IDBValidKey>(s,'readwrite',x=>x.put(value));
const clear=(s:Store)=>tx<undefined>(s,'readwrite',x=>x.clear());
export const storageService={
  profiles:()=>getAll<UserProfile>('profiles'), saveProfile:(v:UserProfile)=>put('profiles',v),
  mastery:()=>getAll<MasteryRecord>('mastery'), saveMastery:(v:MasteryRecord)=>put('mastery',v),
  sessions:()=>getAll<Session>('sessions'), saveSession:(v:Session)=>put('sessions',v),
  answers:()=>getAll<AnswerRecord>('answers'), saveAnswer:(v:AnswerRecord)=>put('answers',v),
  baselines:()=>getAll<BaselineResult>('baselines'), saveBaseline:(v:BaselineResult)=>put('baselines',v),
  async settings():Promise<AppSettings>{const rows=await getAll<{id:string;value:AppSettings}>('settings');return rows.find(x=>x.id==='app')?.value??{hasSeenWelcome:false};},
  saveSettings:(value:AppSettings)=>put('settings',{id:'app',value}),
  async exportData():Promise<AppBackup>{const [profiles,mastery,sessions,answers,baselines,settings]=await Promise.all([this.profiles(),this.mastery(),this.sessions(),this.answers(),this.baselines(),this.settings()]);return{schemaVersion:1,exportedAt:new Date().toISOString(),profiles,mastery,sessions,answers,baselines,settings};},
  async importData(data:AppBackup){if(!validateBackup(data))throw new Error('This file is not a valid Math Practice backup.');for(const s of stores)await clear(s);for(const v of data.profiles)await this.saveProfile(v);for(const v of data.mastery)await this.saveMastery(v);for(const v of data.sessions)await this.saveSession(v);for(const v of data.answers)await this.saveAnswer(v);for(const v of data.baselines)await this.saveBaseline(v);await this.saveSettings(data.settings);},
  async resetProgress(profileId?:string){for(const s of ['mastery','sessions','answers','baselines'] as Store[]){if(!profileId)await clear(s);else{const rows=await getAll<{id:string;profileId:string}>(s);const db=await openDatabase();await new Promise<void>((resolve,reject)=>{const t=db.transaction(s,'readwrite'),os=t.objectStore(s);rows.filter(x=>x.profileId===profileId).forEach(x=>os.delete(x.id));t.oncomplete=()=>{db.close();resolve();};t.onerror=()=>reject(t.error);});}}},
  async clearAll(){for(const s of stores)await clear(s);},
  async deleteDatabase(){await new Promise<void>((resolve,reject)=>{const req=indexedDB.deleteDatabase(DB_NAME);req.onsuccess=()=>resolve();req.onerror=()=>reject(req.error);req.onblocked=()=>resolve();});}
};
export const validateBackup=(v:unknown):v is AppBackup=>{if(!v||typeof v!=='object')return false;const x=v as Partial<AppBackup>;return x.schemaVersion===1&&Array.isArray(x.profiles)&&Array.isArray(x.mastery)&&Array.isArray(x.sessions)&&Array.isArray(x.answers)&&Array.isArray(x.baselines)&&!!x.settings&&x.profiles.every(p=>typeof p.id==='string'&&typeof p.name==='string');};
export const byteSize=(value:unknown)=>new Blob([JSON.stringify(value)]).size;
