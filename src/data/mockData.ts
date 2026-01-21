export interface Step {
  id: number;
  title: string;
  instruction: string;
  inputs: { label: string; placeholder: string }[];
}

export interface Question {
  id: number;
  stem: string;
  topic: string;
  steps: Step[];
  hasReference: boolean;
}

export interface SkillCluster {
  id: string;
  name: string;
  status: 'mastered' | 'reviewing' | 'locked';
  score?: number;
  prerequisites: string[];
}

export const questions: Question[] = [
  {
    id: 1,
    stem: 'Identify the slope and y-intercept for the line shown in the reference diagram.',
    topic: 'Linear Equations',
    hasReference: true,
    steps: [
      {
        id: 1,
        title: 'Identify Parameters',
        instruction: 'Find the slope (m) and y-intercept (b) from the graph.',
        inputs: [
          { label: 'Slope (m)', placeholder: 'Enter slope...' },
          { label: 'Y-intercept (b)', placeholder: 'Enter y-intercept...' },
        ],
      },
      {
        id: 2,
        title: 'Write Slope-Intercept Form',
        instruction: 'Write the equation in y = mx + b form.',
        inputs: [{ label: 'Equation', placeholder: 'y = ...' }],
      },
      {
        id: 3,
        title: 'Final Verification',
        instruction: 'Verify by substituting a point from the line.',
        inputs: [{ label: 'Verification', placeholder: 'Show your work...' }],
      },
    ],
  },
  {
    id: 2,
    stem: 'Simplify the following expression: 3(2x + 4) - 2(x - 1)',
    topic: 'Expressions & Structure',
    hasReference: false,
    steps: [
      {
        id: 1,
        title: 'Distribute',
        instruction: 'Apply the distributive property to each term.',
        inputs: [
          { label: 'First term', placeholder: '3(2x + 4) = ...' },
          { label: 'Second term', placeholder: '-2(x - 1) = ...' },
        ],
      },
      {
        id: 2,
        title: 'Combine Like Terms',
        instruction: 'Group and combine the x terms and constant terms.',
        inputs: [{ label: 'Combined', placeholder: 'Enter combined expression...' }],
      },
      {
        id: 3,
        title: 'Final Answer',
        instruction: 'Write the simplified expression.',
        inputs: [{ label: 'Simplified', placeholder: 'Enter final answer...' }],
      },
    ],
  },
  {
    id: 3,
    stem: 'Solve for x: 2x + 7 = 15',
    topic: 'Equations & Inverse Operations',
    hasReference: false,
    steps: [
      {
        id: 1,
        title: 'Isolate Variable Term',
        instruction: 'Subtract 7 from both sides.',
        inputs: [{ label: 'Result', placeholder: '2x = ...' }],
      },
      {
        id: 2,
        title: 'Solve for x',
        instruction: 'Divide both sides by 2.',
        inputs: [{ label: 'x =', placeholder: 'Enter value...' }],
      },
      {
        id: 3,
        title: 'Verify Solution',
        instruction: 'Substitute back to check.',
        inputs: [{ label: 'Check', placeholder: '2(...) + 7 = 15' }],
      },
    ],
  },
];

export const skillClusters: SkillCluster[] = [
  {
    id: 'algebra-foundations',
    name: 'Algebra Foundations',
    status: 'mastered',
    score: 94,
    prerequisites: [],
  },
  {
    id: 'linear-equations',
    name: 'Linear Equations',
    status: 'reviewing',
    score: 68,
    prerequisites: ['algebra-foundations'],
  },
  {
    id: 'quadratic-functions',
    name: 'Quadratic Functions',
    status: 'locked',
    prerequisites: ['linear-equations'],
  },
  {
    id: 'trigonometry',
    name: 'Trigonometry',
    status: 'locked',
    prerequisites: ['quadratic-functions'],
  },
];

export const modules = [
  { id: '1', name: 'Algebra Foundations', questions: 20, duration: '25-30m' },
  { id: '2', name: 'Linear Equations', questions: 18, duration: '20-25m' },
  { id: '3', name: 'Quadratic Functions', questions: 22, duration: '30-35m' },
  { id: '4', name: 'Geometry Proofs', questions: 15, duration: '25-30m' },
];
