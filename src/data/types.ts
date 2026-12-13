export type DiagramName =
  | "completeTree10"
  | "completeTree15"
  | "paperTree"
  | "bstFinal"
  | "bstDeleted"
  | "maxHeap"
  | "minHeapOriginal"
  | "minHeapFinal"
  | "kruskal"
  | "mst"
  | "dfs"
  | "bipartite"
  | "euler"
  | "hamilton"
  | "treeVsGraph"
  | "probTreeCards"
  | "probTreeCoins"
  | "diceSumGrid"
  | "vennKingHeart"
  | "urnTree"
  | "matrixWorkflow"
  | "inversePipeline"
  | "crossProduct3D"
  | "dotAngle"
  | "functionMap"
  | "bstDeleteStages"
  | "traversalPaths"
  | "heapIndexMap";

export type Block =
  | { t: "p"; text: string }
  | { t: "list"; items: string[]; ordered?: boolean }
  | { t: "steps"; title?: string; items: string[] }
  | { t: "formula"; text: string; caption?: string }
  | { t: "table"; head: string[]; rows: string[][]; caption?: string }
  | { t: "example"; title: string; q: string; steps: string[]; answer: string }
  | { t: "note"; variant: "tip" | "warn" | "exam" | "prof"; title: string; text: string }
  | { t: "diagram"; name: DiagramName; caption?: string }
  | { t: "matrix"; label: string; rows: string[][]; rowNames?: string[]; colNames?: string[] }
  | { t: "compare"; head: [string, string]; rows: [string, string][] }
  | { t: "qa"; items: { q: string; marks: number; answer: string[] }[] };

export interface Section {
  id: string;
  title: string;
  blocks: Block[];
}

export interface Topic {
  id: string;
  unit: "Structures" | "Graphs" | "Mathematics";
  title: string;
  kicker: string;
  priority: "Must-do" | "High" | "Medium";
  expectedMarks: string;
  hours: number;
  summary: string;
  examFocus: string[];
  sections: Section[];
}

export interface BankQuestion {
  id: string;
  topic: string;
  topicLabel: string;
  marks: number;
  type: "Definition" | "Difference" | "Worked" | "Proof" | "Algorithm";
  difficulty: "Easy" | "Medium" | "Hard";
  prompt: string;
  answer: string[];
  examTag?: string;
}

export interface Definition {
  id: string;
  group: "Structures" | "Graphs" | "Functions" | "Probability" | "Vectors" | "Matrices";
  term: string;
  definition: string;
  example: string;
  exam: string;
}

export interface DifferenceTable {
  id: string;
  topic: string;
  title: string;
  head: [string, string];
  rows: [string, string][];
  memory: string;
}

export interface FormulaGroup {
  id: string;
  title: string;
  tone: "forest" | "gold" | "clay" | "sage";
  formulas: { name: string; formula: string; note: string }[];
}

export interface PlanDay {
  id: string;
  day: string;
  label: string;
  hours: string;
  focus: string[];
  outcome: string;
  kind: "study" | "practice" | "revision";
}

export type PaperStatus = "solved" | "review";

export interface PaperSolution {
  id: string;
  ref: string;
  part: "A" | "B";
  question: number;
  sub: string;
  title: string;
  marks: number;
  prompt: string;
  given?: string;
  steps: { label: string; detail: string }[];
  final: string;
  professor: string;
  diagram?: DiagramName;
  diagramAfter?: DiagramName;
  matrices?: { label: string; rows: string[][] }[];
  status: PaperStatus;
}
