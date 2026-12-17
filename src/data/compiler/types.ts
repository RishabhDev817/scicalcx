import type { TestCase } from '../../lib/grader';

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Problem {
  id: string;
  title: string;
  difficulty: Difficulty;
  topic: string;
  statement: string;
  inputFormat: string;
  outputFormat: string;
  examples: { input: string; output: string; note?: string }[];
  hints: string[];
  tests: TestCase[];
  starter: Record<'python' | 'c' | 'cpp', string>;
  solution: Record<'python' | 'c' | 'cpp', string>;
  explanation: string;
  breakdown?: Record<'python' | 'c' | 'cpp', string>;
  analogy?: string;
  kind?: 'problem' | 'teaser';
  story?: string;
  thinkFirst?: string;
  stars?: 1 | 2 | 3;
  aha?: string;
}
