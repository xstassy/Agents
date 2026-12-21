import type { Question } from '../types/content';

export const DIAGNOSTIC_ALGORITHM_VERSION = 1;
export const DIAGNOSTIC_KEY = 'abilka-diagnostics-v1';
export const DIAGNOSTIC_ACTIVE_KEY = 'abilka-active-diagnostic-v1';
export const DIAGNOSTIC_SETTINGS_KEY = 'abilka-diagnostic-settings-v1';
export const specializations = ['data-analyst', 'product-analyst', 'bi-analyst', 'marketing-analyst', 'general'] as const;
export const selfLevels = ['beginner', 'intern', 'junior', 'junior-plus', 'middle', 'middle-plus', 'senior', 'unknown'] as const;
export const targetLevels = ['intern', 'junior', 'junior-plus', 'middle', 'middle-plus', 'senior', 'maintain'] as const;
export type DiagnosticSettings = { specialization: typeof specializations[number] | ''; selfLevel: typeof selfLevels[number] | ''; targetLevel: typeof targetLevels[number] | ''; mode: 'quick' | 'detailed' };
export type DiagnosticAnswer = { questionId: string; version: number; answer: string | null; outcome: 'correct' | 'incorrect' | 'skipped'; elapsedMs: number };
export type DiagnosticSession = { id: string; startedAt: number; updatedAt: number; status: 'active' | 'complete'; settings: DiagnosticSettings; questionIds: string[]; answers: DiagnosticAnswer[]; index: number };
export type DiagnosticHistory = { id: string; date: string; startedAt: number; settings: DiagnosticSettings; questionIds: string[]; answers: DiagnosticAnswer[]; skillResults: SkillResult[]; recommendedComplexity: string; correct: number; skipped: number; elapsedMs: number; status: 'complete' | 'abandoned'; algorithmVersion: number; coverageSignature: string };
export type SkillResult = { skillId: string; label: string; answered: number; correct: number; skipped: number; level: string; sufficient: boolean; subtopics: number; evidenceScore:number };

const categorySkill: Record<string, string> = { sql:'sql', python:'python', pandas:'pandas', numpy:'python', statistics:'statistics', probability:'statistics', 'ab-testing':'ab-testing', 'product-analytics':'product-analytics', 'machine-learning':'machine-learning' };
const labels: Record<string,string> = {sql:'SQL',python:'Python',pandas:'pandas',statistics:'Статистика и вероятность','ab-testing':'A/B-тестирование','product-analytics':'Продуктовая аналитика','machine-learning':'Machine Learning'};
const allowedBySpecialty: Record<string,string[]> = { 'data-analyst':['sql','python','pandas','statistics','ab-testing','product-analytics'], 'product-analyst':['sql','statistics','ab-testing','product-analytics'], 'bi-analyst':['sql','statistics','product-analytics'], 'marketing-analyst':['sql','statistics','ab-testing','product-analytics'], general:['sql','python','pandas','statistics','ab-testing','product-analytics'] };
export function publishedQuestions(bank: Question[]) { return bank.filter(q => q.reviewStatus === 'verified'); }
/** Deterministic balanced coverage first; difficulty is interleaved, with no question reuse. */
export function selectDiagnosticQuestions(bank: Question[], settings: DiagnosticSettings, limit?: number): Question[] {
 const available = publishedQuestions(bank).filter(q => (allowedBySpecialty[settings.specialization || 'general'] ?? allowedBySpecialty.general).includes(categorySkill[q.category] ?? q.category));
 const size = Math.min(limit ?? (settings.mode === 'quick' ? 12 : 35), available.length);
 const skills = [...new Set(available.map(q => categorySkill[q.category] ?? q.category))];
 const selected: Question[] = []; const remaining = [...available];
 while(selected.length < size && remaining.length) {
  const counts = new Map(skills.map(s => [s, selected.filter(q => (categorySkill[q.category] ?? q.category) === s).length]));
  const remainingSkills = [...new Set(remaining.map(q => categorySkill[q.category] ?? q.category))];
  const minCount = Math.min(...remainingSkills.map(s => counts.get(s) ?? 0));
  const eligible = remaining.filter(q => (counts.get(categorySkill[q.category] ?? q.category) ?? 0) === minCount);
  const next = eligible[Math.floor(Math.random()*eligible.length)]!;
  selected.push(next); remaining.splice(remaining.indexOf(next),1);
 }
 return selected.sort((a,b) => a.difficulty-b.difficulty || a.id.localeCompare(b.id));
}
/** Reorders only the not-yet-seen items toward a slightly harder/easier next item after a response. */
export function adaptUpcomingQuestions(questionIds:string[],nextIndex:number,answers:DiagnosticAnswer[],bank:Question[]):string[] {
 const last=answers[answers.length-1];if(!last||nextIndex>=questionIds.length)return questionIds;
 const current=bank.find(q=>q.id===last.questionId);if(!current)return questionIds;
 const target=Math.max(1,Math.min(4,current.difficulty+(last.outcome==='correct'?1:last.outcome==='incorrect'?-1:0)));
 const prefix=questionIds.slice(0,nextIndex),upcoming=questionIds.slice(nextIndex);
 const lookup=new Map(bank.map(q=>[q.id,q]));
 upcoming.sort((a,b)=>Math.abs((lookup.get(a)?.difficulty??target)-target)-Math.abs((lookup.get(b)?.difficulty??target)-target)||a.localeCompare(b));
 return [...prefix,...upcoming];
}
export function scoreDiagnostic(session: DiagnosticSession, bank: Question[]): DiagnosticHistory {
 const questions = new Map(publishedQuestions(bank).map(q=>[q.id,q]));
 const bySkill = new Map<string,{answered:number;correct:number;skipped:number;subtopics:Set<string>;difficulty:number[]}>();
 for(const answer of session.answers){ const q=questions.get(answer.questionId); if(!q) continue; const skill=categorySkill[q.category]??q.category; const row=bySkill.get(skill)??{answered:0,correct:0,skipped:0,subtopics:new Set<string>(),difficulty:[]}; row.subtopics.add(q.subtopic); row.difficulty.push(q.difficulty); if(answer.outcome==='skipped') row.skipped++; else {row.answered++;if(answer.outcome==='correct')row.correct++;} bySkill.set(skill,row); }
 const skillResults: SkillResult[]=[...bySkill].map(([skill,r])=>{const ratio=r.answered?r.correct/r.answered:0; const sufficient=r.answered>=4&&r.subtopics.size>=2;const averageDifficulty=r.difficulty.length?r.difficulty.reduce((sum,value)=>sum+value,0)/r.difficulty.length:0;const evidenceScore=ratio*.5+(averageDifficulty/4)*.5;const complexity=sufficient?(evidenceScore>=.8?'Middle+':evidenceScore>=.62?'Junior+':evidenceScore>=.4?'Junior':'Intern'):'Недостаточно данных'; return{skillId:skill,label:labels[skill]??skill,answered:r.answered,correct:r.correct,skipped:r.skipped,level:complexity,sufficient,subtopics:r.subtopics.size,evidenceScore};});
 const known=skillResults.filter(x=>x.sufficient); const overall=known.length?known.reduce((n,x)=>n+x.evidenceScore,0)/known.length:0;
 const recommendedComplexity=known.length>=2?(overall>=.75?'Middle+':overall>=.55?'Junior+':overall>=.3?'Junior':'Intern'):'Недостаточно данных';
 const correct=session.answers.filter(a=>a.outcome==='correct').length; const skipped=session.answers.filter(a=>a.outcome==='skipped').length;
 const coverageSignature=[...session.questionIds].sort().join('|');
 return {id:session.id,date:new Date(session.startedAt).toISOString(),startedAt:session.startedAt,settings:session.settings,questionIds:session.questionIds,answers:session.answers,skillResults,recommendedComplexity,correct,skipped,elapsedMs:session.answers.reduce((n,a)=>n+a.elapsedMs,0),status:'complete',algorithmVersion:DIAGNOSTIC_ALGORITHM_VERSION,coverageSignature};
}
export function validDiagnosticSession(value: unknown): value is DiagnosticSession { if(!value||typeof value!=='object')return false; const x=value as DiagnosticSession;return typeof x.id==='string'&&Number.isFinite(x.startedAt)&&Array.isArray(x.questionIds)&&x.questionIds.length>0&&new Set(x.questionIds).size===x.questionIds.length&&Array.isArray(x.answers)&&Number.isInteger(x.index)&&x.index>=0&&x.index<x.questionIds.length&&x.answers.every(a=>x.questionIds.includes(a.questionId)&&['correct','incorrect','skipped'].includes(a.outcome)); }
export function appendDiagnostic(history: DiagnosticHistory[], result: DiagnosticHistory) { return [result,...history.filter(x=>x.id!==result.id)]; }
