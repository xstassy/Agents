import { readJsonFiles } from './content-lib.mjs';
const questions=readJsonFiles('content/questions');
const theories=readJsonFiles('content/theory');
const types=new Set(['single-choice','multiple-choice','true-false','numeric','short-text','fill-blank','matching','ordering','code-output','code-error']);
const levels=new Set(['intern','junior','junior-plus','middle','middle-plus','senior']);
const ids=new Set(); const errors=[];
for(const q of questions){
 const id=q.id||'<missing id>';
 if(!q.id||ids.has(q.id))errors.push(`${q.__file}: missing/duplicate id ${id}`);ids.add(q.id);
 for(const key of ['version','skillId','category','topic','subtopic','level','difficulty','type','question','options','correctAnswers','explanation','optionExplanations','hint','typicalError','relatedTheory','sources','estimatedSeconds','reviewStatus'])if(q[key]===undefined||q[key]===null||q[key]==='')errors.push(`${id}: missing ${key}`);
 if(!Number.isInteger(q.version)||q.version<1)errors.push(`${id}: invalid version`);
 if(!levels.has(q.level))errors.push(`${id}: unsupported level ${q.level}`);
 if(!types.has(q.type))errors.push(`${id}: unsupported type ${q.type}`);
 if(!Array.isArray(q.options)||!Array.isArray(q.correctAnswers)||!Array.isArray(q.sources)||!Array.isArray(q.relatedTheory))errors.push(`${id}: expected options, correctAnswers, sources and relatedTheory arrays`);
 if(q.type==='numeric'&&(typeof q.expectedNumeric!=='number'||typeof q.tolerance!=='number'||q.tolerance<0))errors.push(`${id}: numeric requires expectedNumeric and non-negative tolerance`);
 if(['short-text','fill-blank'].includes(q.type)&&!q.correctAnswers.length&&!q.acceptedAnswers?.length)errors.push(`${id}: text format requires accepted answer`);
 if(!['numeric','short-text','fill-blank'].includes(q.type)&&!q.correctAnswers.length)errors.push(`${id}: missing correct answer`);
 if(['single-choice','multiple-choice','true-false','code-output','code-error','matching','ordering'].includes(q.type)&&q.options.length<2)errors.push(`${id}: choice format requires at least 2 options`);
 for(const option of q.options||[])if(!option.id||!option.text)errors.push(`${id}: malformed option`);
 for(const answer of q.correctAnswers||[]){if(q.type==='matching'){const [left,right]=String(answer).split(':');if(!q.options.some(o=>o.id===left)||!q.options.some(o=>o.id===right))errors.push(`${id}: invalid matching pair ${answer}`)}else if(!['numeric','short-text','fill-blank'].includes(q.type)&&!q.options.some(o=>o.id===answer))errors.push(`${id}: invalid answer option ${answer}`)}
 if(q.reviewStatus==='verified'&&(!q.verifiedAt||!/^\d{4}-\d{2}-\d{2}$/.test(q.verifiedAt)||!q.sources.length))errors.push(`${id}: verified question needs source and verification date`);
 for(const src of q.sources||[])if(!src.title||!/^https:\/\//.test(src.url||''))errors.push(`${id}: source missing title/https URL`);
 for(const theoryId of q.relatedTheory||[])if(!theories.some(t=>t.id===theoryId))errors.push(`${id}: broken theory link ${theoryId}`);
}
for(const t of theories){if(!t.id||!t.title||!t.sources?.length||!t.definition||!t.example||!t.typicalError)errors.push(`${t.__file}: incomplete theory record`)}
if(errors.length){console.error(errors.join('\n'));process.exit(1)}
console.log(`${questions.length} questions structurally valid (${questions.filter(q=>q.reviewStatus==='verified').length} verified; ${questions.filter(q=>q.reviewStatus==='pending').length} pending), ${theories.length} linked theory materials.`);
