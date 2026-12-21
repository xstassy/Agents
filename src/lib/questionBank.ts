import sql from '../../content/questions/sql/questions.json';
import python from '../../content/questions/python/questions.json';
import pandas from '../../content/questions/pandas/questions.json';
import numpy from '../../content/questions/numpy/questions.json';
import statistics from '../../content/questions/statistics/questions.json';
import probability from '../../content/questions/probability/questions.json';
import abTesting from '../../content/questions/ab-testing/questions.json';
import productAnalytics from '../../content/questions/product-analytics/questions.json';
import machineLearning from '../../content/questions/machine-learning/questions.json';
import type { Question } from '../types/content';

/** Single application entrypoint for the normalized, category-partitioned question bank. */
export const questionBank: Question[] = [
  ...sql, ...python, ...pandas, ...numpy, ...statistics, ...probability,
  ...abTesting, ...productAnalytics, ...machineLearning,
] as Question[];
export default questionBank;
