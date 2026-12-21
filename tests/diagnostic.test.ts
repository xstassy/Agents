import {describe,it,expect} from 'vitest';
import bank from '../src/lib/questionBank';
import type {Question} from '../src/types/content';
import {publishedQuestions,selectDiagnosticQuestions,scoreDiagnostic,type DiagnosticSession,type DiagnosticSettings} from '../src/lib/diagnostic';
const settings:DiagnosticSettings={specialization:'general',selfLevel:'senior',targetLevel:'senior',mode:'quick'};
const questions=bank as Question[];
describe('entrance diagnostic',()=>{
 it('uses only published unique questions and balances a compact quick set',()=>{const picked=selectDiagnosticQuestions(questions,settings);expect(picked).toHaveLength(12);expect(new Set(picked.map(q=>q.id)).size).toBe(12);expect(picked.every(q=>q.reviewStatus==='verified')).toBe(true);expect(publishedQuestions(questions)).toHaveLength(35)});
 it('uses all currently available published material for detailed mode, without fabricating repeats',()=>{const picked=selectDiagnosticQuestions(questions,{...settings,mode:'detailed'});expect(picked).toHaveLength(33);expect(new Set(picked.map(q=>q.id)).size).toBe(33)});
 it('does not infer a senior level from very few correct responses',()=>{const qs=publishedQuestions(questions).slice(0,2);const session:DiagnosticSession={id:'d1',startedAt:1,updatedAt:2,status:'complete',settings,questionIds:qs.map(q=>q.id),index:2,answers:qs.map(q=>({questionId:q.id,version:q.version,answer:q.correctAnswers[0]??null,outcome:'correct',elapsedMs:1000}))};const result=scoreDiagnostic(session,questions);expect(result.skillResults.every(s=>s.level==='Недостаточно данных')).toBe(true);expect(result.recommendedComplexity).toBe('Недостаточно данных');expect(result.algorithmVersion).toBe(1)});
 it('counts skips and creates skill-level coverage from real answered questions',()=>{const qs=publishedQuestions(questions).filter(q=>q.category==='sql').slice(0,4);const session:DiagnosticSession={id:'d2',startedAt:1,updatedAt:2,status:'complete',settings,questionIds:qs.map(q=>q.id),index:4,answers:qs.map((q,i)=>({questionId:q.id,version:q.version,answer:null,outcome:i===0?'skipped':'incorrect',elapsedMs:250}))};const result=scoreDiagnostic(session,questions);expect(result.skipped).toBe(1);expect(result.skillResults[0]?.skillId).toBe('sql');expect(result.skillResults[0]?.sufficient).toBe(false)});
});
