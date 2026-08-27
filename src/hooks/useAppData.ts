import { useCallback, useEffect, useState } from 'react';
import { storageService } from '../storage/storageService';
import type { AnswerRecord, AppSettings, BaselineResult, MasteryRecord, Session, UserProfile } from '../types';

export function useAppData(){
  const [loading,setLoading]=useState(true),[profiles,setProfiles]=useState<UserProfile[]>([]),[mastery,setMastery]=useState<MasteryRecord[]>([]),[answers,setAnswers]=useState<AnswerRecord[]>([]),[sessions,setSessions]=useState<Session[]>([]),[baselines,setBaselines]=useState<BaselineResult[]>([]),[settings,setSettingsState]=useState<AppSettings>({hasSeenWelcome:false});
  const refresh=useCallback(async()=>{const [p,m,a,s,b,se]=await Promise.all([storageService.profiles(),storageService.mastery(),storageService.answers(),storageService.sessions(),storageService.baselines(),storageService.settings()]);setProfiles(p);setMastery(m);setAnswers(a);setSessions(s);setBaselines(b);setSettingsState(se);setLoading(false);},[]);
  useEffect(()=>{refresh();},[refresh]);
  const saveSettings=async(v:AppSettings)=>{await storageService.saveSettings(v);setSettingsState(v);};
  return{loading,profiles,mastery,answers,sessions,baselines,settings,refresh,saveSettings};
}
