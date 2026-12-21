export type HistorySession={startedAt:number;status:'active'|'complete';questionIds:string[];config:{levels:string[]}};
export type HistoryQuestion={id:string;category:string;level:string};
export type HistoryFilters={period:'today'|'7d'|'30d'|'90d'|'all'|'custom';category:string;level:string;status:'all'|'complete'|'active';from:string;to:string};
export function filterHistory<S extends HistorySession>(sessions:S[],questions:HistoryQuestion[],filters:HistoryFilters,now=Date.now(),toDate:(value:string)=>Date|null=(value)=>new Date(`${value}T00:00:00`)):S[]{
 const date=(s:string)=>s?toDate(s):null;
 const today=new Date(now);today.setHours(0,0,0,0);let start:number|null=null;
 if(filters.period==='today')start=today.getTime();else if(['7d','30d','90d'].includes(filters.period)){const d=new Date(today);d.setDate(d.getDate()-(Number.parseInt(filters.period,10)-1));start=d.getTime()}
 const from=filters.period==='custom'?date(filters.from)?.getTime()??null:start;
 let to=filters.period==='custom'?(date(filters.to)?.getTime()??null):null;if(to!==null){const end=new Date(to);end.setHours(23,59,59,999);to=end.getTime()}
 return sessions.filter(session=>{if(from!==null&&session.startedAt<from)return false;if(to!==null&&session.startedAt>to)return false;if(filters.status!=='all'&&session.status!==filters.status)return false;const items=session.questionIds.map(id=>questions.find(q=>q.id===id)).filter((q):q is HistoryQuestion=>!!q);if(filters.category!=='all'&&!items.some(q=>q.category===filters.category))return false;if(filters.level!=='all'&&!items.some(q=>q.level===filters.level))return false;return true}).sort((a,b)=>b.startedAt-a.startedAt)
}
