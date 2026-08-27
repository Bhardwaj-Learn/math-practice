import 'fake-indexeddb/auto';
import { beforeEach, describe, expect, it } from 'vitest';
import { storageService, validateBackup } from '../storage/storageService';
import type { UserProfile } from '../types';

describe('versioned local persistence',()=>{
  beforeEach(async()=>{await storageService.clearAll();});
  it('exports and validates portable JSON',async()=>{const p:UserProfile={id:'p1',name:'Alex',avatar:'π',createdAt:new Date().toISOString()};await storageService.saveProfile(p);const backup=await storageService.exportData();expect(backup.schemaVersion).toBe(1);expect(backup.profiles).toEqual([p]);expect(validateBackup(JSON.parse(JSON.stringify(backup)))).toBe(true);expect(validateBackup({schemaVersion:99})).toBe(false);});
  it('reset progress preserves profiles and settings',async()=>{const p:UserProfile={id:'p1',name:'Alex',avatar:'π',createdAt:new Date().toISOString()};await storageService.saveProfile(p);await storageService.saveSettings({hasSeenWelcome:true,activeProfileId:'p1'});await storageService.resetProgress('p1');expect(await storageService.profiles()).toEqual([p]);expect((await storageService.settings()).activeProfileId).toBe('p1');});
  it('clear all removes profiles and learning data',async()=>{await storageService.saveProfile({id:'p1',name:'Alex',avatar:'π',createdAt:''});await storageService.clearAll();expect(await storageService.profiles()).toEqual([]);});
});
