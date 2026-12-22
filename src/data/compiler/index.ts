import type { Problem } from './types';
import { LEVEL05_FUNCTIONS } from './level05-functions';
import { LEVEL06_STRINGS } from './level06-strings';
import { LEVEL07_LISTS } from './level07-lists';
import { LEVEL08_NUMBER_PUZZLES } from './level08-number-puzzles';
import { LEVEL09_ALGORITHMS } from './level09-algorithms';
import { LEVEL10_ADVANCED } from './level10-advanced';

export interface LessonLevelSpec {
  id: number;
  title: string;
  shortTitle: string;
  problems: Problem[];
}

export const CURRICULUM_LEVELS: LessonLevelSpec[] = [
  { id: 4, title: 'Functions', shortTitle: 'Functions', problems: LEVEL05_FUNCTIONS },
  { id: 5, title: 'Strings', shortTitle: 'Strings', problems: LEVEL06_STRINGS },
  { id: 6, title: 'Lists and Arrays', shortTitle: 'Lists & Arrays', problems: LEVEL07_LISTS },
  { id: 7, title: 'Classic Number Puzzles', shortTitle: 'Number Puzzles', problems: LEVEL08_NUMBER_PUZZLES },
  { id: 8, title: 'Recursion and Algorithms', shortTitle: 'Algorithms', problems: LEVEL09_ALGORITHMS },
  { id: 9, title: 'Challenge Problems', shortTitle: 'Challenges', problems: LEVEL10_ADVANCED },
];

export function mapProblemToChallenge(p: Problem, subId: number) {
  const examplesText = p.examples
    .map((ex, i) => `Example ${i + 1}:\nInput:\n${ex.input}\nOutput:\n${ex.output}${ex.note ? `\nNote: ${ex.note}` : ''}`)
    .join('\n\n');

  return {
    subId,
    problemId: p.id,
    title: p.title,
    difficulty: p.difficulty,
    topic: p.topic,
    instruction: `${p.statement}\n\nInput Format:\n${p.inputFormat}\n\nOutput Format:\n${p.outputFormat}${examplesText ? `\n\n${examplesText}` : ''}`,
    successCriteria: `${p.tests.length} test cases`,
    validate: () => false,
    tests: p.tests,
    hints: p.hints,
    templates: p.starter,
    solution: p.solution,
    explanation: p.explanation,
    breakdown: p.breakdown ?? { python: p.explanation, c: p.explanation, cpp: p.explanation },
    analogy: p.analogy ?? p.explanation,
  };
}
