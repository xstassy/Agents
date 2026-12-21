export const achievements = [
  {id:'hello-data',ru:'Hello, Data!',en:'Hello, Data!',descriptionRu:'Ответь на первый вопрос.',descriptionEn:'Answer your first question.',goal:1,icon:'sparkles',metric:'attempts'},
  {id:'first-ability',ru:'Первая абилка',en:'First ability',descriptionRu:'Реши первое задание правильно.',descriptionEn:'Solve your first question correctly.',goal:1,icon:'target',metric:'correct'},
  {id:'non-null',ru:'Не NULLевой',en:'Not NULL anymore',descriptionRu:'Правильно ответь на вопрос про NULL.',descriptionEn:'Correctly answer the NULL question.',goal:1,icon:'database',metric:'sql-null-001'}
] as const;
