export function accuracy(attempts: {correct:boolean}[]): number { return attempts.length ? Math.round(attempts.filter(x=>x.correct).length/attempts.length*100) : 0 }
export function completedPercent(done: string[], total: number): number { return total > 0 ? Math.min(100,Math.round(new Set(done).size/total*100)) : 0 }
