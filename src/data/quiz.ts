export interface QuizItem {
  id: string;
  topic: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export const quizQuestions: QuizItem[] = [
  {
    id: "qz1",
    topic: "Trees",
    question: "A complete binary tree has 15 nodes. What are its height (in edges) and number of levels?",
    options: ["4 and 5", "3 and 4", "3 and 3", "15 and 4"],
    correct: 1,
    explanation: "Height = ⌊log₂ 15⌋ = 3. Levels = height + 1 = 4. A perfect 15-node tree has 8 leaves on level 4.",
  },
  {
    id: "qz2",
    topic: "Trees",
    question: "A full binary tree has 20 leaves. How many nodes does it have?",
    options: ["20", "40", "39", "41"],
    correct: 2,
    explanation: "In a full binary tree n = 2L − 1 = 2(20) − 1 = 39. Equivalently 20 leaves + 19 two-child nodes.",
  },
  {
    id: "qz3",
    topic: "Traversal",
    question: "Which traversal writes the root last?",
    options: ["Preorder", "Inorder", "Postorder", "Level order"],
    correct: 2,
    explanation: "Postorder is Left → Right → Root, so the root is always the final item. Preorder writes it first; inorder writes it between the subtrees.",
  },
  {
    id: "qz4",
    topic: "BST",
    question: "The inorder traversal of a valid BST always gives…",
    options: ["A random order", "Sorted (increasing) keys", "Only leaves", "A postfix expression"],
    correct: 1,
    explanation: "Left subtree < node < right subtree, recursively, so the inorder sequence is increasing. Use it as a validity check.",
  },
  {
    id: "qz5",
    topic: "BST",
    question: "Deleting a node with two children normally replaces it with…",
    options: ["Its parent", "A random leaf", "Its inorder successor or predecessor", "The root"],
    correct: 2,
    explanation: "The inorder successor is the smallest key in the right subtree. Copy it into the node, then delete that successor. The predecessor (largest in the left subtree) is also valid.",
  },
  {
    id: "qz6",
    topic: "Heaps",
    question: "Which array cannot represent a min heap?",
    options: ["[1,2,3,4,5,6]", "[1,3,2,5,4,6]", "[77,53,49,45,31,17]", "[7,10,17,32,31,49]"],
    correct: 2,
    explanation: "In [77,53,49,45,31,17] the root 77 is greater than its children 53 and 49, so the min-heap property fails. The other arrays satisfy every parent ≤ child comparison.",
  },
  {
    id: "qz7",
    topic: "Heap",
    question: "When building a heap in place, the first index to sift down is…",
    options: ["1", "n", "⌊n/2⌋", "The root"],
    correct: 2,
    explanation: "Indices after ⌊n/2⌋ are leaves, so they are already heaps. Start at ⌊n/2⌋ and move up to index 1.",
  },
  {
    id: "qz8",
    topic: "Algorithms",
    question: "Kruskal’s algorithm stops when the accepted edge count is…",
    options: ["n", "n − 1", "2n", "The number of odd vertices"],
    correct: 1,
    explanation: "A spanning tree on n vertices has exactly n − 1 edges. At that point all vertices are connected and no cycle exists.",
  },
  {
    id: "qz9",
    topic: "Graphs",
    question: "A connected graph has exactly two odd-degree vertices. It has…",
    options: ["An Euler circuit but no Euler path", "An Euler path but no Euler circuit", "Neither", "Both"],
    correct: 1,
    explanation: "Two odd vertices means an Euler path exists (start at one odd vertex, finish at the other). An Euler circuit needs all degrees even.",
  },
  {
    id: "qz10",
    topic: "Bipartite",
    question: "In K₃,₅ directed from the 5-vertex side to the 3-vertex side, a vertex on the 5-vertex side has…",
    options: ["in 3, out 5", "in 5, out 0", "out 3, in 0", "out 5, in 3"],
    correct: 2,
    explanation: "Each of the 5 vertices connects to all 3 on the other side, and all arrows leave it. So out-degree = 3, in-degree = 0.",
  },
  {
    id: "qz11",
    topic: "Probability",
    question: "Two fair dice are rolled. What is P(sum < 7)?",
    options: ["5/12", "1/6", "7/12", "1/2"],
    correct: 0,
    explanation: "Favourable sums 2 to 6 have 1+2+3+4+5 = 15 outcomes. P = 15/36 = 5/12.",
  },
  {
    id: "qz12",
    topic: "Probability",
    question: "Two cards are drawn from face cards only. What is P(one King and one Queen)?",
    options: ["4/33", "8/33", "2/3", "16/33"],
    correct: 1,
    explanation: "C(12,2) = 66 conditioned outcomes. Kings × Queens = 4 × 4 = 16 unordered pairs. 16/66 = 8/33.",
  },
  {
    id: "qz13",
    topic: "Matrices",
    question: "A is 3×3 and B is 3×2 (paper matrices). Which products are defined?",
    options: ["AB only", "BA only", "Both AB and BA", "Neither"],
    correct: 0,
    explanation: "AB: columns of A (3) = rows of B (3), defined and 3×2. BA: columns of B (2) ≠ rows of A (3), undefined.",
  },
  {
    id: "qz14",
    topic: "Vectors",
    question: "For A = 7î − 2ĵ + 3k̂, what is A·A?",
    options: ["√62", "62", "12", "58"],
    correct: 1,
    explanation: "A·A = 49 + 4 + 9 = 62 = |A|². |A| = √62, but the question asks for A·A, a number (the square of the magnitude).",
  },
  {
    id: "qz15",
    topic: "Functions",
    question: "f: ℝ → ℝ, f(x)=x² is…",
    options: ["Injective only", "Surjective only", "Bijective", "Neither injective nor surjective"],
    correct: 3,
    explanation: "f(2)=f(−2)=4, so it is not injective. No negative number is in the range, so it is not surjective onto ℝ.",
  },
  {
    id: "qz16",
    topic: "Matrix inverse",
    question: "A square matrix has an inverse exactly when…",
    options: ["All entries are non-zero", "Its determinant is non-zero", "It is symmetric", "It is 3×3"],
    correct: 1,
    explanation: "Square + det ≠ 0 (non-singular) is the condition. A matrix with determinant 0 cannot be inverted.",
  },
];
