import { treeTopics } from "./topics-structures";
import { graphTopics } from "./topics-graphs";
import { mathTopics } from "./topics-math";
import type { Topic } from "./types";

export const topics: Topic[] = [...treeTopics, ...graphTopics, ...mathTopics];

export const topicById = (id: string): Topic | undefined => topics.find((t) => t.id === id);

export const unitMeta = {
  Structures: { label: "Trees & heaps", color: "forest" },
  Graphs: { label: "Graphs & algorithms", color: "gold" },
  Mathematics: { label: "Matrix, vector & probability", color: "clay" },
} as const;
