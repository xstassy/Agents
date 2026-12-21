export type ClockState={startedAt:number;questionStartedAt:number|null;questionPausedBaselineMs:number;pausedAt:number|null;pausedTotalMs:number;questionElapsedMs:number|null;questionLimitMs:number|null;sessionLimitMs:number|null;};
export type ClockSnapshot={questionMs:number;sessionMs:number;questionRemainingMs:number|null;sessionRemainingMs:number|null;questionExpired:boolean;sessionExpired:boolean;};
const clamp=(n:number)=>Math.max(0,n);
export function snapshotClock(s:ClockState,now=Date.now()):ClockSnapshot{
 const end=s.pausedAt??now;
 const sessionMs=clamp(end-s.startedAt-s.pausedTotalMs);
 const currentQuestion=s.questionStartedAt===null?0:clamp(end-s.questionStartedAt-(s.pausedTotalMs-s.questionPausedBaselineMs));
 const questionMs=s.questionElapsedMs===null?currentQuestion:s.questionElapsedMs;
 const questionRemainingMs=s.questionLimitMs===null?null:clamp(s.questionLimitMs-questionMs);
 const sessionRemainingMs=s.sessionLimitMs===null?null:clamp(s.sessionLimitMs-sessionMs);
 return{questionMs,sessionMs,questionRemainingMs,sessionRemainingMs,questionExpired:questionRemainingMs===0&&s.questionLimitMs!==null,sessionExpired:sessionRemainingMs===0&&s.sessionLimitMs!==null};
}
export function startQuestion(s:ClockState,now=Date.now()):ClockState{return{...s,questionStartedAt:now,questionPausedBaselineMs:s.pausedTotalMs,questionElapsedMs:null}}
export function pauseClock(s:ClockState,now=Date.now()):ClockState{return s.pausedAt===null?{...s,pausedAt:now}:s}
export function resumeClock(s:ClockState,now=Date.now()):ClockState{return s.pausedAt===null?s:{...s,pausedTotalMs:s.pausedTotalMs+clamp(now-s.pausedAt),pausedAt:null}}
export function freezeQuestion(s:ClockState,now=Date.now()):ClockState{return s.questionElapsedMs!==null?s:{...s,questionElapsedMs:snapshotClock(s,now).questionMs}}
export function fmtDuration(ms:number):string{const total=Math.floor(clamp(ms)/1000),h=Math.floor(total/3600),m=Math.floor(total%3600/60),s=total%60;return h?`${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`:`${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`}
