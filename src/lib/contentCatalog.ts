import questionBank from './questionBank';
import type {Question} from '../types/content';
/** The sole source for questions visible to learners. Pending review content stays out of all learner-facing counts and practice. */
export const publishedQuestions:Question[]=questionBank.filter(question=>question.reviewStatus==='verified');
export const publishedQuestionIds=new Set(publishedQuestions.map(question=>question.id));
export const questionInventory={total:questionBank.length,published:publishedQuestions.length,pending:questionBank.filter(question=>question.reviewStatus==='pending').length,directions:new Set(publishedQuestions.map(question=>question.category)).size};
export function countPublishedQuestions(category?:string,topic?:string){return publishedQuestions.filter(question=>(!category||question.category===category)&&(!topic||question.topic===topic)).length}
