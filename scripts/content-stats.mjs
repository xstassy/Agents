import { readJsonFiles } from './content-lib.mjs';
const questions=readJsonFiles('content/questions');const theories=readJsonFiles('content/theory');
const group=(key,rows=questions)=>Object.fromEntries([...new Set(rows.map(x=>x[key]||'(missing)'))].sort().map(value=>[value,rows.filter(x=>(x[key]||'(missing)')===value).length]));
console.log(JSON.stringify({totalQuestions:questions.length,published:questions.filter(x=>x.reviewStatus==='verified').length,pending:questions.filter(x=>x.reviewStatus==='pending').length,byDirection:group('category'),byLevel:group('level'),byFormat:group('type'),theoryMaterials:theories.length,withRelatedTheory:questions.filter(q=>q.relatedTheory?.length).length,withoutSource:questions.filter(q=>!q.sources?.length).length},null,2));
