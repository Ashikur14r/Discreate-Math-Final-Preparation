import type { PaperSolution } from "./types";

export const paperMeta = {
  university: "City University",
  department: "Department of Computer Science and Engineering",
  program: "B.Sc. in Computer Science and Engineering",
  exam: "Final Examination, Semester: Spring 2026",
  academic: "Academic Year: 2nd, Academic Semester: 1st",
  course: "CSE2117 — Discrete Mathematics",
  date: "21 / 06 / 2026",
  duration: "2 hours 30 minutes",
  totalMarks: 150,
  instructions: [
    "Use a separate script for each part.",
    "The figure in the margin indicates full marks.",
    "Symbols and abbreviations carry their standard meaning.",
    "Assume reasonable values for any missing data.",
    "Required graphs and tables will be issued separately.",
  ],
  partA: "Answer three questions including compulsory question no. 1.",
  partB: "Answer three questions including compulsory question no. 5.",
};

export const paperSolutions: PaperSolution[] = [
  {
    id: "q1a",
    ref: "1(a)",
    part: "A",
    question: 1,
    sub: "a",
    title: "Complete binary tree + height of 15 nodes",
    marks: 10,
    status: "solved",
    prompt:
      "Define a Complete Binary Tree and draw an example of a binary tree with 10 nodes. Explain how to calculate the height/level of a binary tree from the number of 15 nodes.",
    steps: [
      {
        label: "Definition (3 marks)",
        detail:
          "A complete binary tree is a binary tree in which every level, except possibly the last, is completely filled, and all nodes on the last level are as far left as possible. There are no gaps between the nodes of the last level.",
      },
      {
        label: "Drawing (3 marks)",
        detail:
          "Take 10 nodes and place them in level order: root 1; level 2 = 2, 3; level 3 = 4, 5, 6, 7; level 4 = 8, 9, 10 as the left children of 4 and 5. The shape is fixed by completeness.",
      },
      {
        label: "Height of 15 nodes (3 marks)",
        detail:
          "For a complete binary tree, height in edges = ⌊log₂ n⌋. Height = ⌊log₂ 15⌋ = 3, because 2³ = 8 ≤ 15 < 16 = 2⁴.",
      },
      {
        label: "Levels (1 mark)",
        detail:
          "Number of levels = height + 1 = 4. With 4 levels a perfect tree has exactly 2⁴ − 1 = 15 nodes, so the 15-node complete tree is actually perfect: 8 leaves and 7 internal nodes.",
      },
      {
        label: "Convention to write",
        detail:
          "State: root at level 1, height measured in edges. If your teacher counts the root as level 0, the levels are 0,1,2,3; the four-level structure is unchanged.",
      },
    ],
    final: "Definition + 10-node drawing (height 3 edges, levels 4). For n = 15, height = 3 edges and levels = 4. General complete-tree formula: height = ⌊log₂ n⌋, levels = ⌊log₂ n⌋ + 1.",
    professor:
      "A node count alone does not determine height for an arbitrary binary tree: 15 nodes can have height 3 only if complete, and up to 14 if it is a chain. The question ties part (a) to a complete tree, so state that assumption. The drawing must show the last level pushed left, not a random 10-node tree.",
    diagram: "completeTree10",
  },
  {
    id: "q1b",
    ref: "1(b)",
    part: "A",
    question: 1,
    sub: "b",
    title: "Preorder, inorder and postorder traversals",
    marks: 15,
    status: "solved",
    prompt:
      "Apply Preorder, Inorder, and Postorder traversal techniques to the obtained tree and show the resulting sequences.",
    steps: [
      {
        label: "Identify the tree",
        detail:
          "Use the 10-node complete tree from 1(a), labelled 1–10 in level order: root 1; 2 and 3; 4,5,6,7; 8,9 under 4 and 10 under 5.",
      },
      {
        label: "Preorder (root, left, right)",
        detail:
          "Write 1, descend left: 2, 4, 8, 9, then right of 4 is done; back to 2’s right: 5 then 10; then root’s right: 3, 6, 7. Sequence = 1, 2, 4, 8, 9, 5, 10, 3, 6, 7.",
      },
      {
        label: "Inorder (left, root, right)",
        detail:
          "Left subtree of 1: 8,4,9,2,10,5. Then 1. Right subtree: 6,3,7. Sequence = 8, 4, 9, 2, 10, 5, 1, 6, 3, 7.",
      },
      {
        label: "Postorder (left, right, root)",
        detail:
          "Left subtree: 8,9,4,10,5,2. Right subtree: 6,7,3. Root last: 1. Sequence = 8, 9, 4, 10, 5, 2, 6, 7, 3, 1.",
      },
      {
        label: "Verification",
        detail:
          "Each sequence has exactly 10 entries, one for each node. The preorder starts with the root; the postorder ends with it; the inorder has the root in the middle. This is a quick self-check.",
      },
    ],
    final:
      "Preorder: 1 2 4 8 9 5 10 3 6 7 · Inorder: 8 4 9 2 10 5 1 6 3 7 · Postorder: 8 9 4 10 5 2 6 7 3 1.",
    professor:
      "Q4(b) later asks for a heap built from ‘the postorder traversal sequence obtained in Question 1(b)’. Our sequence above is therefore also the input to Q4(b). If your Q1(b) tree is different, carry your own sequence forward and write a one-line note; the heapify method is unchanged.",
    diagram: "completeTree10",
  },
  {
    id: "q2a",
    ref: "2(a)",
    part: "A",
    question: 2,
    sub: "a",
    title: "Structural analysis of Fig 2(a)",
    marks: 10,
    status: "solved",
    prompt:
      "In a binary tree as shown in the given Figure 2(a), analyse its structural properties: (i) depth, (ii) total levels, (iii) internal nodes, (iv) nodes with exactly two children, (v) root node and leaf nodes.",
    diagram: "paperTree",
    steps: [
      {
        label: "Read the tree (assumption stated)",
        detail:
          "The 13 nodes are read as: root K; children F and G. F has D and I; D has L and M; I has O and P. G has J and R; J has Q; Q has S. The printed scan is faint; if a letter differs, the structure and method are unchanged.",
      },
      {
        label: "(i) Depth = 4",
        detail:
          "Depth = maximum number of edges from the root. The deepest path is K → G → J → Q → S = 4 edges (or K → F → D → L = 3). So the depth/height is 4.",
      },
      {
        label: "(ii) Total levels = 5",
        detail:
          "Counting the root as level 1: level 1 {K}; level 2 {F,G}; level 3 {D,I,J,R}; level 4 {L,M,O,P,Q}; level 5 {S}.",
      },
      {
        label: "(iii) Internal nodes = 7",
        detail:
          "An internal node has at least one child: K, F, G, D, I, J, Q. That is 7.",
      },
      {
        label: "(iv) Nodes with exactly two children = 5",
        detail:
          "K (F,G), F (D,I), G (J,R), D (L,M), I (O,P) each have two children. J has only Q, and Q has only S, so they are not counted.",
      },
      {
        label: "(v) Root and leaves",
        detail:
          "Root = K (no parent). Leaves = L, M, O, P, R, S (no children). Note R is on level 3 and is still a leaf.",
      },
      {
        label: "Cross-check",
        detail:
          "Total = internal + leaves = 7 + 6 = 13 ✓. One-child nodes J and Q = 2. Leaves = two-child nodes + 1 = 5 + 1 = 6 ✓. These identities make the answer defensible even if the examiner counts the levels slightly differently.",
      },
    ],
    final:
      "Depth = 4 edges; levels = 5; internal nodes = 7; exactly-two-child nodes = 5; root = K; leaves = L, M, O, P, R, S. One-child nodes = J, Q; total nodes = 13.",
    professor:
      "Write the convention (root level 1, depth in edges). Some textbooks count depth as levels, in which case the answer is 5. The cross-checks L = T₂ + 1 and n = L + T₁ + T₂ are worth writing; they prove the diagram was read consistently and protect partial marks.",
  },
  {
    id: "q2b",
    ref: "2(b)",
    part: "A",
    question: 2,
    sub: "b",
    title: "Build a BST and delete M",
    marks: 15,
    status: "solved",
    prompt:
      "Suppose the following list of letters is inserted into an empty Binary Search Tree: J, R, D, G, W, E, M, H, P. Find the final BST (T). Then delete node M and reconstruct the BST.",
    steps: [
      {
        label: "Insert J",
        detail: "The tree is empty, so J becomes the root.",
      },
      {
        label: "Insert R",
        detail: "R > J, so R becomes the right child of J.",
      },
      {
        label: "Insert D",
        detail: "D < J, so D becomes the left child of J.",
      },
      {
        label: "Insert G",
        detail: "G < J → left to D; G > D → right child of D.",
      },
      {
        label: "Insert W",
        detail: "W > J → right to R; W > R → right child of R.",
      },
      {
        label: "Insert E",
        detail: "E < J → D; E > D → right to G; E < G → left child of G.",
      },
      {
        label: "Insert M",
        detail: "M < J → D; M > D → G; M > G → right child of G.",
      },
      {
        label: "Insert H",
        detail: "H < J, H > D, H > G → right to M; H < M → left child of M.",
      },
      {
        label: "Insert P",
        detail: "P < J, P > D, P > G, P > M → right child of M.",
      },
      {
        label: "Check the final BST",
        detail:
          "Inorder traversal = D, E, G, H, J, M, P, R, W, which is increasing → valid BST. Left of J: D,G,E,M,H,P all < J. Right of J: R,W > J.",
      },
      {
        label: "Delete M — choose the case",
        detail:
          "M has two children H (left) and P (right), so this is the two-children case. Use the inorder successor: go to P, then left as far as possible. P has no left child, so the successor is P.",
      },
      {
        label: "Replace and remove",
        detail:
          "Copy P into M’s node position. Delete the original P leaf. H remains the left child of the new P. Nothing else moves.",
      },
      {
        label: "Final verification",
        detail:
          "New inorder = D, E, G, H, J, P, R, W, which is still sorted. The successor is larger than every key in M’s left subtree (H) and smaller than every key in its original right subtree; the BST rule holds.",
      },
    ],
    diagram: "bstDeleteStages",
    final:
      "Final BST before deletion: J with left D(·, G(E, M(H,P))) and right R(·,W). Delete M (two children) → replace by inorder successor P, keeping H as P’s left child. Final: J(D(·, G(E, P(H,·))), R(·, W)).",
    professor:
      "The alternative predecessor method (replace M by H and attach P as H’s right child) is also correct if named. Do not combine both methods. Show the before-and-after drawings — the question awards the reconstruction, not only the insertion table.",
    diagramAfter: "bstDeleted",
  },
  {
    id: "q3a",
    ref: "3(a)",
    part: "A",
    question: 3,
    sub: "a",
    title: "Prove A·A = |A|² and verify",
    marks: 10,
    status: "solved",
    prompt:
      "Prove that the dot product of vector A with itself is equal to the square of its magnitude, i.e. A·A = |A|². Verify this for A = 7î − 2ĵ + 3k̂.",
    steps: [
      {
        label: "Set up components",
        detail: "Let A = a₁î + a₂ĵ + a₃k̂, where a₁ = 7, a₂ = −2, a₃ = 3 in the verification.",
      },
      {
        label: "Expand the dot product",
        detail:
          "A·A = (a₁î + a₂ĵ + a₃k̂)·(a₁î + a₂ĵ + a₃k̂) = a₁²(î·î) + a₂²(ĵ·ĵ) + a₃²(k̂·k̂) + 2a₁a₂(î·ĵ) + 2a₂a₃(ĵ·k̂) + 2a₃a₁(k̂·î).",
      },
      {
        label: "Use the orthonormal basis",
        detail:
          "î·î = ĵ·ĵ = k̂·k̂ = 1 and î·ĵ = ĵ·k̂ = k̂·î = 0. Therefore A·A = a₁² + a₂² + a₃².",
      },
      {
        label: "Compare with magnitude",
        detail:
          "By definition |A| = √(a₁² + a₂² + a₃²). Squaring both sides gives |A|² = a₁² + a₂² + a₃².",
      },
      {
        label: "Conclusion",
        detail: "Both expressions equal a₁² + a₂² + a₃², so A·A = |A|² for every vector A. ∎",
      },
      {
        label: "Numeric verification",
        detail:
          "A·A = (7)(7) + (−2)(−2) + (3)(3) = 49 + 4 + 9 = 62. |A| = √(49+4+9) = √62, so |A|² = 62. Both sides match.",
      },
    ],
    final: "General proof: A·A = a₁² + a₂² + a₃² = |A|². For A = 7î − 2ĵ + 3k̂: A·A = 62, |A|² = (√62)² = 62 ✓.",
    professor:
      "Do not only substitute the numbers; the question asks for a proof, so the component expansion is required. Note that the cross terms vanish because the basis vectors are perpendicular. Include the ∎ / ‘proved’ line and the separate numeric check for full marks.",
  },
  {
    id: "q3b",
    ref: "3(b)",
    part: "A",
    question: 3,
    sub: "b",
    title: "Matrix multiplication conditions and AB",
    marks: 15,
    status: "solved",
    prompt:
      "Determine the conditions for multiplication of two matrices. Also check whether it is possible to compute AB and BA. If yes, then perform the multiplication.",
    given: "A is 3×3 and B is 3×2.",
    matrices: [
      {
        label: "A (3 × 3)",
        rows: [
          ["2", "3", "1"],
          ["4", "0", "−1"],
          ["1", "−2", "5"],
        ],
      },
      {
        label: "B (3 × 2)",
        rows: [
          ["1", "0"],
          ["−2", "4"],
          ["3", "−1"],
        ],
      },
    ],
    steps: [
      {
        label: "State the condition",
        detail:
          "The product of an m×n matrix and a p×q matrix is defined only when n = p (columns of the first equal rows of the second). The result is m×q. Write the dimensions before computing.",
      },
      {
        label: "Check AB",
        detail:
          "A is 3×3, B is 3×2. Columns of A = 3, rows of B = 3 → equal. AB is defined and has order 3×2.",
      },
      {
        label: "Check BA",
        detail:
          "B is 3×2, A is 3×3. Columns of B = 2, rows of A = 3 → not equal. BA is not defined. (Even if both existed, AB ≠ BA in general.)",
      },
      {
        label: "Compute AB row 1",
        detail:
          "A = [[2,3,1],[4,0,−1],[1,−2,5]]. Row₁(A) = [2,3,1]. Col₁(B) = [1,−2,3]: 2−6+3 = −1. Col₂(B) = [0,4,−1]: 0+12−1 = 11. First row = [−1, 11].",
      },
      {
        label: "Compute AB row 2",
        detail:
          "Row₂(A) = [4,0,−1]. With col 1 = [1,−2,3]: 4(1)+0(−2)+(−1)(3) = 1. With col 2 = [0,4,−1]: 4(0)+0(4)+(−1)(−1) = 1. Second row = [1, 1].",
      },
      {
        label: "Compute AB row 3",
        detail:
          "Row₃(A) = [1,−2,5]: with col 1 = 1+4+15 = 20; with col 2 = 0−8−5 = −13. Third row = [20, −13].",
      },
      {
        label: "Verify by dimensions",
        detail:
          "The result has three rows and two columns, exactly the declared 3×2 shape. Each entry is one row of A dotted with one column of B; there are 3×2 = 6 entries in total.",
      },
    ],
    final: "AB is defined and equals [[−1, 11], [1, 1], [20, −13]] (3×2). BA is not defined because 2 ≠ 3.",
    professor:
      "This part has a hidden mark for explicitly saying BA is undefined — do not try to force it. In row 2, the second entry is 4(0) + 0(4) + (−1)(−1) = 1, so the row is [1, 1]. Every entry is one row of A dotted with one column of B. A quick final dimension check: the answer must be 3×2.",
  },
  {
    id: "q4a",
    ref: "4(a)",
    part: "A",
    question: 4,
    sub: "a",
    title: "King–Queen pair given face cards",
    marks: 10,
    status: "solved",
    prompt:
      "From a standard deck of 52 cards, find the probability of drawing a King–Queen pair (marriage cards) given that the card drawn is a face card.",
    steps: [
      {
        label: "Fix the interpretation",
        detail:
          "A pair needs two cards. Read the condition as: two cards are drawn and both are face cards. Face cards = J, Q, K in four suits = 12 cards.",
      },
      {
        label: "Conditioned sample space",
        detail:
          "Given both cards are face cards, all unordered pairs of the 12 face cards are equally likely. |S| = C(12,2) = 66.",
      },
      {
        label: "Count favourable pairs",
        detail:
          "A King–Queen pair needs one of the 4 Kings and one of the 4 Queens: 4 × 4 = 16 unordered pairs. (Suits may differ unless the question specifies ‘marriage’ as same suit.)",
      },
      {
        label: "Compute",
        detail: "P = 16/66 = 8/33 ≈ 0.2424.",
      },
      {
        label: "Alternative ordered check",
        detail:
          "Ordered draws: 12 × 11 = 132 total. Favourable = 4 × 4 × 2 orders = 32. 32/132 = 8/33 ✓.",
      },
      {
        label: "Same-suit ‘marriage’ reading",
        detail:
          "If the question means K and Q of the same suit, there are only 4 favourable pairs → 4/66 = 2/33. State the interpretation clearly.",
      },
    ],
    diagram: "probTreeCards",
    final: "P(King–Queen pair | both cards are face cards) = 16/66 = 8/33 ≈ 0.242. Same-suit reading: 2/33.",
    professor:
      "The singular wording is a printing issue. The standard solution conditions on both draws being face cards. If the teacher intended ‘draw one card; find P(K or Q | face)’, the answer would be 8/12 = 2/3 — not a ‘pair’. Write your assumption; the checked pair probability is 8/33.",
  },
  {
    id: "q4b",
    ref: "4(b)",
    part: "A",
    question: 4,
    sub: "b",
    title: "Construct a max heap from the postorder sequence",
    marks: 15,
    status: "solved",
    prompt:
      "Construct a Max Heap from the postorder traversal sequence obtained in Question 1(b). Show the step-by-step procedure and illustrate the final Max Heap.",
    steps: [
      {
        label: "Input from Q1(b)",
        detail:
          "Postorder = 8, 9, 4, 10, 5, 2, 6, 7, 3, 1. Treat it as the level-order array [8,9,4,10,5,2,6,7,3,1] and apply bottom-up max-heapify.",
      },
      {
        label: "Set up",
        detail:
          "n = 10. The last internal node is ⌊n/2⌋ = 5. We sift down nodes 5, 4, 3, 2, 1 in that order.",
      },
      {
        label: "i = 5 (node 5, child at 10)",
        detail:
          "Children of index 5 is only index 10 = 1. 5 ≥ 1, so no swap. Array: [8,9,4,10,5,2,6,7,3,1].",
      },
      {
        label: "i = 4 (node 10, children 7 and 3)",
        detail: "10 is larger than both → no swap. Array unchanged.",
      },
      {
        label: "i = 3 (node 4, children 2 and 6)",
        detail:
          "Larger child = 6 at index 7. 4 < 6 → swap. Array: [8,9,6,10,5,2,4,7,3,1]. Index 7 is a leaf, so stop.",
      },
      {
        label: "i = 2 (node 9, children 10 and 5)",
        detail:
          "Larger child = 10 at index 4 → swap. Array: [8,10,6,9,5,2,4,7,3,1]. Sift 9 at index 4: children 7 and 3; 9 is larger → stop.",
      },
      {
        label: "i = 1 (node 8, children 10 and 6)",
        detail:
          "Swap with 10 → [10,8,6,9,5,2,4,7,3,1]. Sift 8 at index 2: children 9 and 5 → swap with 9 → [10,9,6,8,5,2,4,7,3,1]. Sift 8 at index 4: children 7 and 3; 8 is larger → stop.",
      },
      {
        label: "Final check",
        detail:
          "10 ≥ 9,6; 9 ≥ 8,5; 6 ≥ 2,4; 8 ≥ 7,3; 5 ≥ 1. Every parent is greater than or equal to its children. Valid max heap.",
      },
    ],
    final:
      "Final max heap array: 10, 9, 6, 8, 5, 2, 4, 7, 3, 1. Tree: root 10; children 9 and 6; 9 has 8 and 5; 6 has 2 and 4; 8 has 7 and 3; 5 has 1.",
    professor:
      "This question depends on your Q1(b) answer. There is no single universal heap unless the traversal sequence is fixed, which is why the paper’s cross-reference matters. Write the sequence you are using. If a different list is heapified, the method and the bottom-up order are still the marking targets.",
    diagram: "maxHeap",
  },
  {
    id: "q5a",
    ref: "5(a)",
    part: "B",
    question: 5,
    sub: "a",
    title: "Complete bipartite K₃,₅ with directions",
    marks: 15,
    status: "solved",
    prompt:
      "Construct a complete bipartite graph in which one partition has 3 vertices and the other has 5 vertices. Determine the in-degree and out-degree of each vertex if the graph is directed from the larger partition to the smaller partition.",
    steps: [
      {
        label: "Define partitions",
        detail: "Let A = {a₁, a₂, a₃} (3 vertices) and B = {b₁, b₂, b₃, b₄, b₅} (5 vertices).",
      },
      {
        label: "Construct the edges",
        detail:
          "Join every aᵢ to every bⱼ. There are 3 × 5 = 15 edges. No edge is inside A and none is inside B. This is K₃,₅.",
      },
      {
        label: "Orient the edges",
        detail:
          "The larger partition is B. Each edge becomes bⱼ → aᵢ. The graph is now a directed complete bipartite graph (a directed bipartite tournament).",
      },
      {
        label: "Degrees in the undirected version",
        detail:
          "Each aᵢ touches all 5 b-vertices → degree 5. Each bⱼ touches all 3 a-vertices → degree 3. Total degrees = 3×5 + 5×3 = 30 = 2×15 ✓.",
      },
      {
        label: "Directed degrees",
        detail:
          "For aᵢ: out-degree 0 (no arrow leaves A), in-degree 5 (one arrow from each bⱼ). For bⱼ: out-degree 3 (one arrow to each aᵢ), in-degree 0. Sum out = 5×3 = 15 and sum in = 3×5 = 15, matching |E|.",
      },
      {
        label: "Extra checks",
        detail:
          "The directed graph is acyclic. A valid topological order is b₁,b₂,b₃,b₄,b₅,a₁,a₂,a₃. There are no directed cycles, and the underlying graph is connected.",
      },
    ],
    final:
      "K₃,₅ has 15 edges. Directions larger (5) → smaller (3): each of the 5 b-vertices has out-degree 3, in-degree 0; each of the 3 a-vertices has out-degree 0, in-degree 5.",
    professor:
      "Draw both columns and label the 15 edges; a formula-only answer usually loses construction marks. State that all edges go from B to A. Do not assign an in-between degree: a vertex cannot simultaneously have both labels wrong.",
    diagram: "bipartite",
  },
  {
    id: "q5b",
    ref: "5(b)",
    part: "B",
    question: 5,
    sub: "b",
    title: "Sample spaces: one die and two coins",
    marks: 10,
    status: "solved",
    prompt: "Write down the sample space for a single die roll and for the tossing of two coins.",
    steps: [
      {
        label: "One die",
        detail: "The possible faces are 1, 2, 3, 4, 5, 6. S₁ = {1,2,3,4,5,6}, with |S₁| = 6.",
      },
      {
        label: "Two coins",
        detail:
          "Label the coins to keep outcomes distinguishable. S₂ = {(H,H), (H,T), (T,H), (T,T)}, |S₂| = 4. If coins are indistinguishable and only counts of heads matter, use {0,1,2} — state this convention.",
      },
      {
        label: "Probability model",
        detail:
          "For a fair die, each outcome has probability 1/6. For two fair coins, each of the 4 ordered outcomes has probability 1/4. A combined experiment (two coins + a die) has 4 × 6 = 24 outcomes.",
      },
      {
        label: "Event examples",
        detail:
          "‘Odd face’ = {1,3,5} → 3/6 = 1/2. ‘At least one head’ = {HH, HT, TH} → 3/4. ‘Both coins same’ = {HH, TT} → 1/2.",
      },
    ],
    final: "Die: {1,2,3,4,5,6}, 6 outcomes. Two coins: {HH, HT, TH, TT}, 4 outcomes. Combined with a die: 24 outcomes.",
    professor:
      "Write the sample space with ordered outcomes (HT ≠ TH) and state that all outcomes are equally likely. If you write {2 heads, 1 head, 0 heads}, the probabilities are not 1/3 each — they are 1/4, 1/2, 1/4.",
  },
  {
    id: "q6a",
    ref: "6(a)",
    part: "B",
    question: 6,
    sub: "a",
    title: "Pseudograph + rebuilding the min heap",
    marks: 10,
    status: "solved",
    prompt:
      "Define a Pseudograph. Then determine whether the given tree satisfies the Min Heap property. If it does not, rearrange the nodes to form a valid Min Heap and draw the final tree diagram.",
    diagram: "minHeapOriginal",
    steps: [
      {
        label: "Definition",
        detail:
          "A pseudograph is a graph that allows both loops (an edge from a vertex to itself) and multiple/parallel edges between the same pair of vertices. Undirected pseudograph degrees count a loop twice.",
      },
      {
        label: "Read the given heap",
        detail:
          "The 12 nodes in level order (best reading of the scan): 77, 53, 49, 45, 31, 76, 25, 10, 32, 58, 7, 17.",
      },
      {
        label: "Test the property",
        detail:
          "Min-heap condition: parent ≤ both children. At the root, 77 > 53 and 77 > 49. The property fails (one counterexample is enough to disprove). So the given tree is not a min heap.",
      },
      {
        label: "Build a valid min heap (bottom-up)",
        detail:
          "Start at i = ⌊12/2⌋ = 6. Sift 76 → swap with 17; sift 31 → swap with 7; sift 45 → swap with 10; sift 49 → swap with 17; sift 53 → swap with 7, then with 31; sift 77 → swap with 7, 10, then 32.",
      },
      {
        label: "Array after each family of swaps",
        detail:
          "After i=6: [77,53,49,45,31,17,25,10,32,58,7,76]. After i=5: [77,53,49,45,7,17,25,10,32,58,31,76]. After i=4: [77,53,49,10,7,17,25,45,32,58,31,76]. After i=3: [77,53,17,10,7,49,25,45,32,58,31,76]. After i=2: [77,7,17,10,31,49,25,45,32,58,53,76]. After i=1: [7,10,17,32,31,49,25,45,77,58,53,76].",
      },
      {
        label: "Verify",
        detail:
          "7≤10,17; 10≤32,31; 17≤49,25; 32≤45,77; 31≤58,53; 49≤76. All parent–child inequalities hold, and the shape is complete. Valid min heap.",
      },
    ],
    final:
      "Pseudograph = loops + parallel edges allowed. The given tree violates min-heap order (77 > 49 at the root). On the transcribed values, final min heap = 7, 10, 17, 32, 31, 49, 25, 45, 77, 58, 53, 76.",
    professor:
      "The printed values are low contrast; state the values you used, as done here. The ‘does it satisfy?’ mark is independent: one clear failing pair is enough. For the rebuild, show at least the array after each sift-down; a bare final tree rarely earns full marks.",
    diagramAfter: "minHeapFinal",
  },
  {
    id: "q6b",
    ref: "6(b)",
    part: "B",
    question: 6,
    sub: "b",
    title: "Inverse of C and conditions",
    marks: 15,
    status: "solved",
    prompt:
      "Find the inverse of matrix C. Also state the conditions for a matrix to have an inverse.",
    given: "C = [[1,2,3],[0,1,4],[5,6,0]].",
    matrices: [
      {
        label: "C",
        rows: [
          ["1", "2", "3"],
          ["0", "1", "4"],
          ["5", "6", "0"],
        ],
      },
    ],
    steps: [
      {
        label: "Conditions first",
        detail:
          "A matrix has an inverse only if it is square (number of rows = number of columns) and det(C) ≠ 0. A square matrix with det 0 is singular; a rectangular matrix has no two-sided inverse.",
      },
      {
        label: "Determinant — first row expansion",
        detail:
          "det C = 1·det[[1,4],[6,0]] − 2·det[[0,4],[5,0]] + 3·det[[0,1],[5,6]]. = 1(1·0 − 4·6) − 2(0·0 − 4·5) + 3(0·6 − 1·5) = −24 + 40 − 15 = 1.",
      },
      {
        label: "Cofactors",
        detail:
          "C₁₁ = +(1·0 − 4·6) = −24; C₁₂ = −(0·0 − 4·5) = 20; C₁₃ = +(0·6 − 1·5) = −5; C₂₁ = −(2·0 − 3·6) = 18; C₂₂ = +(1·0 − 3·5) = −15; C₂₃ = −(1·6 − 2·5) = 4; C₃₁ = +(2·4 − 3·1) = 5; C₃₂ = −(1·4 − 3·0) = −4; C₃₃ = +(1·1 − 2·0) = 1.",
      },
      {
        label: "Adjugate",
        detail:
          "Transpose the cofactor matrix: adj C = [[−24,18,5],[20,−15,−4],[−5,4,1]].",
      },
      {
        label: "Inverse",
        detail:
          "C⁻¹ = (1/det C)·adj C = (1/1)·adj C = [[−24,18,5],[20,−15,−4],[−5,4,1]].",
      },
      {
        label: "Verification",
        detail:
          "Row 1 of C times columns of C⁻¹: (−24+40−15, 18−30+12, 5−8+3) = (1,0,0). Row 2: (0+20−20, 0−15+16, 0−4+4) = (0,1,0). Row 3: (−120+120+0, 90−90+0, 25−24+0) = (0,0,1). So C·C⁻¹ = I ✓.",
      },
    ],
    final:
      "det C = 1 ≠ 0. C⁻¹ = [[−24, 18, 5], [20, −15, −4], [−5, 4, 1]]. Conditions: C is square and det(C) ≠ 0 (non-singular).",
    professor:
      "A single sign error in a cofactor destroys the answer; write the sign board + − + / − + − / + − + before computing. The determinant 1 is a friendly number — if you get a different determinant, recheck the expansion before proceeding. Our final multiplication check was done entry by entry.",
  },
  {
    id: "q7a",
    ref: "7(a)",
    part: "B",
    question: 7,
    sub: "a",
    title: "Random variable for the sum of two dice",
    marks: 10,
    status: "solved",
    prompt:
      "Consider the experiment of rolling two dice. Define a random variable representing the sum of the outcomes, and determine the event where the sum is less than 7.",
    steps: [
      {
        label: "Sample space",
        detail:
          "S = {(i,j) : i, j ∈ {1,…,6}}, with 36 equally likely ordered outcomes. If the dice are distinguishable, (1,2) and (2,1) are different outcomes.",
      },
      {
        label: "Define the random variable",
        detail:
          "X: S → {2,3,…,12}, X(i,j) = i + j. It is a discrete random variable because its values are finite and countable.",
      },
      {
        label: "Event A = {X < 7}",
        detail:
          "A = {X ∈ {2,3,4,5,6}}. Enumerate by first die: i=1 → j=1…5 (5 outcomes); i=2 → j=1…4 (4); i=3 → j=1…3 (3); i=4 → j=1…2 (2); i=5 → j=1 (1). Total 15.",
      },
      {
        label: "Assign probabilities",
        detail:
          "P(X=2)=1/36, P(X=3)=2/36, P(X=4)=3/36, P(X=5)=4/36, P(X=6)=5/36. Sum = 15/36 = 5/12.",
      },
      {
        label: "Distribution of X",
        detail:
          "Counts for X = 2…12: 1,2,3,4,5,6,5,4,3,2,1. Probabilities are those counts over 36. E[X] = 7 by symmetry.",
      },
    ],
    diagram: "diceSumGrid",
    final:
      "X(i,j) = i+j is a discrete random variable. Event {X < 7} contains 15 of the 36 outcomes, so P(X < 7) = 15/36 = 5/12 ≈ 0.4167.",
    professor:
      "Write the ordered-pair event as a set, not only the probability. The complement confirms it: P(X≥7)=21/36=7/12, and the two sum to 1. Do not write P(X<7) = 6/36 by counting 6 values — the sums are not equally likely.",
  },
  {
    id: "q7b",
    ref: "7(b)",
    part: "B",
    question: 7,
    sub: "b",
    title: "Two coins and a die",
    marks: 15,
    status: "solved",
    prompt:
      "Consider the experiment of tossing two coins and rolling a single die. Find the probability of: (i) getting Head–Head and an odd number on the die; (ii) getting the same outcome on both coins and a prime number on the die.",
    steps: [
      {
        label: "Total sample space",
        detail:
          "The coin outcomes and die outcomes are independent. |S| = (2 × 2) × 6 = 24 ordered outcomes; each has probability 1/24.",
      },
      {
        label: "(i) Favourable outcomes",
        detail:
          "Head–Head is one coin outcome. Odd faces = {1,3,5}, three outcomes. Favourable = 1 × 3 = 3: (HH,1), (HH,3), (HH,5).",
      },
      {
        label: "(i) Probability",
        detail: "P(HH and odd) = 3/24 = 1/8.",
      },
      {
        label: "(ii) Same outcome on both coins",
        detail:
          "Same coin outcomes = {HH, TT}: 2 possibilities. The question does not mean ‘and also H-heads’; it means both coins match.",
      },
      {
        label: "(ii) Prime faces",
        detail:
          "Prime numbers on a die = {2,3,5}: 3 outcomes. (1 is not prime.) Favourable = 2 × 3 = 6.",
      },
      {
        label: "(ii) Probability",
        detail: "P(same coins and prime) = 6/24 = 1/4.",
      },
      {
        label: "Independence check",
        detail:
          "The coin experiment and the die roll are independent, so P(HH and odd) = P(HH)·P(odd) = (1/4)(1/2) = 1/8. Likewise (1/2)(1/2) = 1/4.",
      },
    ],
    diagram: "probTreeCoins",
    final: "(i) 3/24 = 1/8. (ii) 6/24 = 1/4.",
    professor:
      "List the prime faces explicitly. A common error is treating 1 as prime, giving 2×4=8 → 1/3. Both coin and die events are independent here; the product rule is a legitimate alternative check.",
  },
  {
    id: "q8a",
    ref: "8(a)",
    part: "B",
    question: 8,
    sub: "a",
    title: "Kruskal’s algorithm and MST cost",
    marks: 15,
    status: "solved",
    prompt:
      "Using Kruskal’s Algorithm, construct the Minimum Spanning Tree (MST) for the graph shown in Figure 8(a). Also compute the total cost of the MST.",
    diagram: "kruskal",
    steps: [
      {
        label: "State the method",
        detail:
          "Sort all edges by weight. Add the cheapest edge whose endpoints lie in different components; reject an edge that would create a cycle. Stop after n−1 edges. For Fig 8(a), n = 9, so the MST must have 8 edges.",
      },
      {
        label: "Sorted edge list (transcribed)",
        detail:
          "6–7 = 1; 6–5 = 2; 2–8 = 2; 1–9 = 4; 3–8 = 4; 1–2 = 6; 8–6 = 6; 2–3 = 7; 8–7 = 7; 9–7 = 8; 3–4 = 9; 4–5 = 10; 2–7 = 11; 3–5 = 14. Check these labels against the issued figure; the photograph is low-contrast.",
      },
      {
        label: "Accept the first seven cheap edges",
        detail:
          "Keep 6–7 (1), 6–5 (2), 2–8 (2), 1–9 (4), 3–8 (4), 1–2 (6), 8–6 (6). The last one merges the component {5,6,7} with {1,2,3,8,9}.",
      },
      {
        label: "Apply the cycle test",
        detail:
          "2–3 (7): both already in {1,2,3,8,9} → reject. 8–7 (7): same component now → reject. 9–7 (8): same component → reject.",
      },
      {
        label: "Add the edge for vertex 4",
        detail:
          "3–4 (9) is the cheapest edge connecting the remaining vertex 4 → keep. This is the 8th edge, so stop. The later edges 4–5 (10), 2–7 (11), 3–5 (14) are rejected since they close cycles.",
      },
      {
        label: "Compute the cost and verify",
        detail:
          "Cost = 1 + 2 + 2 + 4 + 4 + 6 + 6 + 9 = 34. Eight accepted edges for nine vertices, all endpoints connected, no cycle → a spanning tree of minimum weight.",
      },
    ],
    final:
      "MST edges (on the transcribed weights): {6–7, 6–5, 2–8, 1–9, 3–8, 1–2, 8–6, 3–4}. Total cost = 34.",
    professor:
      "The photograph does not resolve every label. Our transcription and sorted list make the method fully auditable. In the exam, copy the issued graph’s weights into your sorted list first; if one differs, redo the affected step only. Also note there can be several MSTs with cost 34; naming one valid set is enough.",
    diagramAfter: "mst",
  },
  {
    id: "q8b",
    ref: "8(b)",
    part: "B",
    question: 8,
    sub: "b",
    title: "DFS visit order",
    marks: 10,
    status: "solved",
    prompt:
      "Using Depth-First Search (DFS), starting from vertex 1, determine the order in which the vertices are visited in Figure 8(b).",
    diagram: "dfs",
    steps: [
      {
        label: "Adjacency lists",
        detail:
          "Using increasing labels: 1:{2,3}, 2:{1,4}, 3:{1,4,5}, 4:{2,3,5}, 5:{3,4}. State this rule explicitly.",
      },
      {
        label: "Start",
        detail: "Visit 1. Mark it visited. Unvisited neighbours: 2 and 3; take the smaller, 2.",
      },
      {
        label: "Go deeper",
        detail:
          "Visit 2. Its neighbours: 1 (visited) and 4. Visit 4. From 4, unvisited neighbours are 3 and 5; take 3.",
      },
      {
        label: "Continue",
        detail:
          "Visit 3. Its neighbours: 1 (visited), 4 (visited), 5 (unvisited) → visit 5.",
      },
      {
        label: "Backtrack",
        detail:
          "From 5, neighbours 3 and 4 are both visited. Backtrack to 3 → 4 → 2 → 1. No unvisited neighbour remains; the DFS is complete.",
      },
      {
        label: "Record the search tree",
        detail:
          "Tree edges (the edge by which each vertex was discovered): 1–2, 2–4, 4–3, 3–5. This is a path in this graph, so the DFS order and tree are easy to read.",
      },
      {
        label: "Alternative convention",
        detail:
          "If at vertex 4 you visit 5 before 3, the order becomes 1, 2, 4, 5, 3. That is also a correct DFS trace under a different stated neighbour order.",
      },
    ],
    final:
      "DFS with increasing-label neighbours: 1 → 2 → 4 → 3 → 5. DFS tree edges: (1,2), (2,4), (4,3), (3,5). Alternative order 1,2,4,5,3 is valid if 5 is explored before 3 at vertex 4.",
    professor:
      "When a question does not fix the neighbour order, write your convention at the top. Mark visit times as a first-seen list; do not sort it later. A stack trace can be shown as 1 | 2,3 pushed with 2 popped, etc.",
  },
];

export const answerChoice = {
  recommended: [
    { q: "Part A — Q1 (compulsory)", why: "Complete-tree definitions and traversals are almost guaranteed. Q1 is compulsory, so treat it as secured 25." },
    { q: "Part A — Q4", why: "Probability + heap. Both are self-contained and show working easily; fewer drawing risks than Q2." },
    { q: "Part A — Q3", why: "Dot-product proof is short, and AB is a mechanical multiplication. Good if you want two smaller topics." },
    { q: "Part A — Q2 (choose instead)", why: "Choose Q2 if tree diagrams and BST deletion are your strength; 25 marks come from one structure." },
    { q: "Part B — Q5 (compulsory)", why: "K₃,₅ degrees plus sample spaces — quick, high-confidence marks, and a strong way to start Part B." },
    { q: "Part B — Q8", why: "Kruskal + DFS: the method marks are predictable. Show sorted edges and the visit order." },
    { q: "Part B — Q7", why: "Probability with dice and coins is the safest alternative to Q8; set up the 24/36 sample spaces." },
    { q: "Part B — Q6", why: "Use Q6 if you have practised the inverse. The heap values are slightly ambiguous; matrix inverse is not." },
  ],
  timing: [
    "0–10 min: read all questions, mark your 3 + 3 choices, write compulsory Q1 and Q5 in your plan.",
    "10–40 min: Q1 (tree definition + traversals) — do the diagram first, then the sequences.",
    "40–70 min: Q2 or Q4; do the part you are fastest at first.",
    "70–100 min: your third Part-A question (Q3 is often quickest).",
    "100–130 min: Part B Q5 + your best second question.",
    "130–145 min: last Part-B question and the highest-marks unfinished subpart.",
    "145–150 min: check units, dimensions, traversals, and that each answer has a final line.",
  ],
  rules: [
    "Part A: Q1 is compulsory; choose two of Q2, Q3, Q4. Part B: Q5 is compulsory; choose two of Q6, Q7, Q8.",
    "25 marks per full question; the paper has no negative marking for extra attempts, but extra answers can waste time. Do not attempt four questions per part.",
    "For a proof, write ‘Proof’ and finish with a conclusion. For a matrix, write dimensions. For a graph algorithm, show rejected edges. For probability, show the sample space.",
    "Draw every tree/heap/graph in pencil first, then ink it. Label nodes plainly; a correct sequence without a clear drawing loses marks.",
  ],
};

export const predictedQuestions = [
  {
    id: "p1",
    pattern: "Q1(a) pattern",
    prompt: "Define a complete binary tree. Draw one with 12 nodes and find the height/levels for a complete tree with 31 nodes.",
    prep: "Trees → §2 + question bank tree-q1, tree-q3",
    trap: "31 nodes = 5 levels; height 4. A 12-node complete tree has 4 levels (height 3).",
    answer:
      "A complete tree fills every level except possibly the last, left to right. A 12-node drawing has node 12 as the left child of 6. For n = 31: h = ⌊log₂31⌋ = 4 edges; levels = 5, and it is a perfect tree with 31 = 2⁵−1 nodes.",
  },
  {
    id: "p2",
    pattern: "Q1(b) pattern",
    prompt: "For a complete tree with nodes 1–12, write preorder, inorder, postorder and level order.",
    prep: "Trees → §3 traversals",
    trap: "Node 12 sits as the left child of 6, not under 7. Left-pack the last level.",
    answer:
      "Preorder: 1,2,4,8,9,5,10,11,3,6,12,7. Inorder: 8,4,9,2,10,5,11,1,12,6,3,7. Postorder: 8,9,4,10,11,5,2,12,6,7,3,1. Level order: 1–12 in order. Check every list has 12 entries exactly once.",
  },
  {
    id: "p3",
    pattern: "Q2(a) pattern",
    prompt: "Given a binary tree diagram, find depth, levels, root, leaves, internal nodes and one-child nodes.",
    prep: "Trees → §4 + paper Q2(a)",
    trap: "Do not confuse level with depth; write your convention and cross-check with L = T₂ + 1.",
    answer:
      "Procedure: root depth 0, level 1; maximum depth = height; levels = height + 1; internal = has ≥1 child; leaves = has 0; one-child = exactly one child. Check n = L + T₁ + T₂ and L = T₂ + 1. On Fig 2(a): depth 4, levels 5, internal 7, two-child 5, one-child 2, leaves 6, root K.",
  },
  {
    id: "p4",
    pattern: "Q2(b) pattern",
    prompt: "Insert Q, B, N, A, C, M, Z into an empty BST, draw it, then delete N.",
    prep: "BST → §§2–3 + question bank bst-q1, bst-q2",
    trap: "Two-children deletion: successor = leftmost of the right subtree. Redraw the whole tree, not only the local change.",
    answer:
      "Final BST: Q with left B(A,C) and right N(M,Z). N has children M and Z, so delete by the inorder successor: Z has no left child, so Z replaces N and M remains Z’s left child. Result: Q(B(A,C), Z(M,·)). Inorder stays A,B,C,Q,M,Z.",
  },
  {
    id: "p5",
    pattern: "Q3(a) pattern",
    prompt: "Prove A·A = |A|² and verify for A = 3î + 4ĵ − 2k̂. Or find the angle between two vectors.",
    prep: "Vectors → §2",
    trap: "For the new vector: 9 + 16 + 4 = 29 = |A|². Do the general proof, not only the substitute.",
    answer:
      "Let A = a₁î+a₂ĵ+a₃k̂. Expanding A·A and using î·î=ĵ·ĵ=k̂·k̂=1 and mixed products 0 gives a₁²+a₂²+a₃² = |A|². For A = (3,4,−2): A·A = 9+16+4 = 29; |A| = √29, so |A|² = 29 ✓. For an angle, use cos θ = A·B/(|A||B|).",
  },
  {
    id: "p6",
    pattern: "Q3(b) pattern",
    prompt: "For A = [[1,2],[3,4]] and B = [[0,1],[1,0]], compute AB and BA and state the dimension rule.",
    prep: "Matrices → §1–2 + question bank mat-q1, mat-q4",
    trap: "Check inner dimensions first. BA may be impossible even when AB is possible.",
    answer:
      "Both are 2×2, so both products exist: (2×2)(2×2) = 2×2. AB = [[2,1],[4,3]], BA = [[3,4],[1,2]]. They are different, showing matrix multiplication is not commutative. General rule: (m×n)(p×q) exists only if n = p, and the result is m×q.",
  },
  {
    id: "p7",
    pattern: "Q4(a) pattern",
    prompt: "Two cards are drawn without replacement. Find P(both are red) and P(second is a King | first is a King).",
    prep: "Probability → §2 + question bank prob-q3, prob-q6",
    trap: "After a card is removed, the denominator is 51, not 52.",
    answer:
      "P(both red) = (26/52)(25/51) = 25/102. Given the first is a King, 51 cards remain with 3 Kings, so P(second King | first King) = 3/51 = 1/17. Without replacement changes the second denominator.",
  },
  {
    id: "p8",
    pattern: "Q4(b) / Q6(a) pattern",
    prompt: "Build a max heap from 4, 10, 3, 5, 1, 8 and show every sift-down.",
    prep: "Heaps → §§2–3",
    trap: "Start at ⌊n/2⌋ for building; start at the inserted slot for insertion. Do not sort the array.",
    answer:
      "Array [4,10,3,5,1,8]. i=3: 3<8 → [4,10,8,5,1,3]. i=2: 10≥5,1 no swap. i=1: 4<10 → [10,4,8,5,1,3]; sift 4 with 5 → [10,5,8,4,1,3]. Final max heap: 10,5,8,4,1,3; every parent ≥ its children.",
  },
  {
    id: "p9",
    pattern: "Q5(a) pattern",
    prompt: "Construct K₂,₅ and direct all edges from the larger to the smaller partition. Find all in/out degrees.",
    prep: "Graphs → §4",
    trap: "K₂,₅ = 10 edges; small side degree 5, out-degree 0, in-degree 5; large side out-degree 2.",
    answer:
      "K₂,₅ has 2×5 = 10 edges. Undirected: the 2 small-side vertices each have degree 5; the 5 large-side vertices each have degree 2. Directed larger→smaller: each of the 5 large vertices has out 2, in 0; each of the 2 small vertices has out 0, in 5. Σout = 10 = Σin ✓.",
  },
  {
    id: "p10",
    pattern: "Q5(b) pattern",
    prompt: "Write the sample space for three coin tosses and find P(all heads).",
    prep: "Probability → §1 + question bank prob-q1",
    trap: "Three coins → 8 ordered outcomes; all-heads has probability 1/8, not 1/4.",
    answer:
      "S = {HHH, HHT, HTH, THH, HTT, THT, TTH, TTT}, |S| = 8. P(all heads) = 1/8. P(exactly one head) = 3/8 because HHT, HTH, THH are the favourable outcomes.",
  },
  {
    id: "p11",
    pattern: "Q6(b) pattern",
    prompt: "Find the inverse of D = [[4,7],[2,6]] and verify D·D⁻¹ = I.",
    prep: "Matrices → §2 + question bank mat-q2, mat-q5",
    trap: "A determinant of 0 means no inverse — do not continue and invent one.",
    answer:
      "det D = 4·6 − 7·2 = 24 − 14 = 10 ≠ 0. For 2×2, D⁻¹ = (1/10)[[6,−7],[−2,4]] = [[3/5,−7/10],[−1/5,2/5]]. Multiplying by D gives [[1,0],[0,1]], so the inverse is correct.",
  },
  {
    id: "p12",
    pattern: "Q7(a) pattern",
    prompt: "Roll two dice and let Y be the product of the faces. Find P(Y is even) and P(Y = 6).",
    prep: "Probability → §3",
    trap: "There are 36 ordered outcomes. Sums are not equally likely; count pairs.",
    answer:
      "Y is odd only when both faces are odd: 3×3 = 9 outcomes. So P(even) = 1 − 9/36 = 27/36 = 3/4. Y = 6 from (1,6),(2,3),(3,2),(6,1): 4 outcomes → 4/36 = 1/9.",
  },
  {
    id: "p13",
    pattern: "Q7(b) pattern",
    prompt: "Toss two coins and roll a die. Find P(exactly one head and a composite die).",
    prep: "Probability → §3 + paper Q7(b)",
    trap: "Prime faces are {2,3,5}; 1 is not prime. ‘Same outcome’ = HH or TT.",
    answer:
      "Total = 4×6 = 24. Exactly one head: {HT, TH} = 2 ways. Composite die faces: {4,6} = 2 ways. Independent → 2×2 = 4 favourable. P = 4/24 = 1/6.",
  },
  {
    id: "p14",
    pattern: "Q8(a) pattern",
    prompt: "Run Kruskal on a six-to-nine-vertex weighted graph; list accepted/rejected edges and the cost.",
    prep: "Algorithms → §1 + Kruskal table",
    trap: "Reject cycles. Exactly n−1 edges. Re-add the weights, not the edge count.",
    answer:
      "Sort all edges; accept the cheapest edge whose endpoints are in different components, reject if they are already connected. Stop at n−1 accepted edges. Sum those weights for the cost. Always show the rejections; they are the proof that the greedy choice was safe.",
  },
  {
    id: "p15",
    pattern: "Q8(b) pattern",
    prompt: "Using the paper’s Fig 8(b), write the DFS and BFS orders from vertex 1, with the traversal trees.",
    prep: "Algorithms → §3",
    trap: "State the neighbour order. 'First seen' is the visit order; do not sort afterwards.",
    answer:
      "Ascending neighbours: 1:{2,3}, 2:{1,4}, 3:{1,4,5}, 4:{2,3,5}, 5:{3,4}. DFS = 1,2,4,3,5 with tree edges 1–2,2–4,4–3,3–5. BFS = 1,2,3,4,5 with parent edges 1–2,1–3,2–4,3–5.",
  },
  {
    id: "p16",
    pattern: "Part B unseen definition",
    prompt: "Define pseudograph, isomorphism, Euler/Hamilton graph, and give the difference between Euler and Hamilton.",
    prep: "Definitions & differences",
    trap: "Definitions carry their own marks. Learn the exact wording and one example.",
    answer:
      "Pseudograph: loops + parallel edges allowed. Isomorphism: a bijection of vertices preserving adjacency and non-adjacency. Euler graph: has an Euler circuit (every edge once, closed). Hamilton graph: has a Hamilton cycle (every vertex once, closed). Euler is edge-based with degree conditions; Hamilton is vertex-based with no simple iff degree test.",
  },
  {
    id: "p17",
    pattern: "Suggestion highlight",
    prompt: "Classify f: ℝ→ℝ, f(x)=4x−3 as injective/surjective/bijective, then find f⁻¹.",
    prep: "Functions → §2",
    trap: "Injective and surjective are independent. State the domain and codomain before classifying.",
    answer:
      "Injective: 4a−3 = 4b−3 ⇒ a=b. Surjective: for any real y, x=(y+3)/4 is real and f(x)=y. Hence bijective, and f⁻¹(y)=(y+3)/4. Domain and codomain are both ℝ; range is ℝ.",
  },
];
