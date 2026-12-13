import type { Definition, DifferenceTable, FormulaGroup, PlanDay } from "./types";

export const definitions: Definition[] = [
  {
    id: "tree",
    group: "Structures",
    term: "Tree",
    definition:
      "A connected undirected graph with no cycle. Equivalently, a graph where any two vertices are joined by exactly one simple path.",
    example: "A folder hierarchy; a family tree; a diagram with 7 nodes and 6 edges in one piece.",
    exam: "A tree with n vertices has n − 1 edges. Adding any edge creates a cycle; removing any edge disconnects it.",
  },
  {
    id: "binary-tree",
    group: "Structures",
    term: "Binary tree",
    definition:
      "A rooted tree in which every node has at most two children, distinguished as left child and right child.",
    example: "A knockout bracket; an expression tree with '+' at the root.",
    exam: "Left and right are part of the structure. A node may have 0, 1 or 2 children.",
  },
  {
    id: "full-binary",
    group: "Structures",
    term: "Full binary tree",
    definition:
      "A binary tree in which every node has either zero or two children. No node has exactly one child.",
    example: "A single root; or a root with two leaves.",
    exam: "For L leaves, number of nodes n = 2L − 1 and two-child nodes = L − 1.",
  },
  {
    id: "complete-binary",
    group: "Structures",
    term: "Complete binary tree",
    definition:
      "A binary tree in which every level except possibly the last is completely filled, and the last level is filled from left to right with no gap.",
    example: "The 10-node tree with root 1 and level-order labels 1…10.",
    exam: "Height = ⌊log₂ n⌋ edges, levels = ⌊log₂ n⌋ + 1. It is the shape used by a heap.",
  },
  {
    id: "bst-def",
    group: "Structures",
    term: "Binary Search Tree (BST)",
    definition:
      "A binary tree in which, for every node, all keys in the left subtree are smaller than its key and all keys in the right subtree are larger.",
    example: "Insert 50, 30, 70, 20, 40 → inorder is 20, 30, 40, 50, 70.",
    exam: "The inorder traversal is sorted. Search/insert/delete cost O(h).",
  },
  {
    id: "heap",
    group: "Structures",
    term: "Heap (min / max)",
    definition:
      "A complete binary tree in which each parent is ≤ its children (min heap) or ≥ its children (max heap).",
    example: "Min heap array 1, 3, 5, 7, 9.",
    exam: "Parent/child array formulas: parent ⌊i/2⌋, children 2i and 2i+1. Build cost O(n).",
  },
  {
    id: "graph",
    group: "Graphs",
    term: "Graph",
    definition: "A pair G = (V, E) where V is a non-empty set of vertices and E is a set of edges joining pairs of vertices.",
    example: "Cities as vertices, roads as edges.",
    exam: "A graph need not be connected and may have cycles — unlike a tree.",
  },
  {
    id: "null-graph",
    group: "Graphs",
    term: "Null graph",
    definition: "A graph with no edges. The null graph on n vertices consists of n isolated vertices and is written Nₙ.",
    example: "5 people with no friendship links among them.",
    exam: "Do not confuse ‘empty graph’ (no vertices) with ‘null graph’ (no edges). State which convention your course uses.",
  },
  {
    id: "multigraph",
    group: "Graphs",
    term: "Multigraph",
    definition:
      "A graph in which more than one edge may join the same pair of vertices (parallel edges). Some books also allow loops; our course distinguishes a pseudograph when loops are allowed.",
    example: "Three different flights between the same two cities.",
    exam: "Parallel edges count separately in the degree. A multigraph is not simple.",
  },
  {
    id: "simple-graph",
    group: "Graphs",
    term: "Simple graph",
    definition: "An undirected graph with no loops and no parallel edges; at most one edge between any two distinct vertices.",
    example: "A friendship network where each pair is either friends or not.",
    exam: "A simple graph on n vertices has at most ⁿC₂ edges.",
  },
  {
    id: "pseudograph",
    group: "Graphs",
    term: "Pseudograph",
    definition: "A graph that may contain both loops and multiple (parallel) edges.",
    example: "A road from a city to itself (loop) and two roads between two other cities.",
    exam: "A loop adds 2 to the undirected degree. Every pseudograph is a multigraph, but not conversely under the loop-free convention.",
  },
  {
    id: "directed",
    group: "Graphs",
    term: "Directed & undirected graph",
    definition:
      "An undirected graph has edges with no direction. A directed graph (digraph) has ordered edges (u,v), drawn with an arrow from u to v.",
    example: "Undirected: two-way road. Directed: one-way road.",
    exam: "Digraph degree splits into in-degree and out-degree; Σin = Σout = |E|.",
  },
  {
    id: "isomorphism",
    group: "Graphs",
    term: "Graph isomorphism",
    definition:
      "A bijection f: V(G) → V(H) such that two vertices are adjacent in G exactly when their images are adjacent in H. The graphs have the same structure.",
    example: "A hexagon and a graph drawn as a 6-cycle with different labels.",
    exam: "Preserved properties: |V|, |E|, degree sequence, connectedness, cycle lengths. Different values prove non-isomorphism.",
  },
  {
    id: "euler",
    group: "Graphs",
    term: "Euler path & Euler circuit",
    definition:
      "An Euler path visits every edge exactly once. An Euler circuit is a closed Euler path — it starts and ends at the same vertex.",
    example: "Drawing a house-shaped graph in one stroke without lifting the pen or retracing.",
    exam: "Euler circuit ⇔ all non-isolated vertices have even degree. Euler path ⇔ exactly 0 or 2 odd-degree vertices, with connected non-isolated part.",
  },
  {
    id: "hamilton",
    group: "Graphs",
    term: "Hamiltonian path & circuit",
    definition:
      "A Hamiltonian path visits every vertex exactly once. A Hamiltonian circuit visits every vertex once and returns to the start.",
    example: "A travelling-salesman tour; the boundary of a pentagon is a Hamiltonian cycle.",
    exam: "No simple iff degree test. Dirac: n ≥ 3 and deg(v) ≥ n/2 for every vertex ⇒ Hamiltonian.",
  },
  {
    id: "path-cycle",
    group: "Graphs",
    term: "Path, walk, trail, circuit",
    definition:
      "Walk: may repeat vertices/edges. Trail: no repeated edge. Path: no repeated vertex. Circuit: closed trail. Cycle: closed path with ≥ 3 vertices.",
    example: "A–B–C–A is a cycle; A–B–A is a closed walk using the same edge twice.",
    exam: "‘Circuit’ may repeat vertices in some textbooks but not edges. Always say which definition you use.",
  },
  {
    id: "probability",
    group: "Probability",
    term: "Probability",
    definition:
      "A function P from events of a sample space to [0,1], with P(S)=1 and countable additivity for mutually exclusive events.",
    example: "P(head) = P(tail) = 1/2 for a fair coin.",
    exam: "Classical rule P(A)=|A|/|S| applies only to equally likely outcomes.",
  },
  {
    id: "conditional",
    group: "Probability",
    term: "Conditional probability",
    definition: "The probability of A given that B has occurred: P(A|B) = P(A∩B)/P(B), provided P(B) > 0.",
    example: "Drawing a second ace from a shuffled deck given the first card was an ace: 3/51.",
    exam: "Conditioning changes the denominator to B. If A and B are independent, P(A|B)=P(A).",
  },
  {
    id: "dependent",
    group: "Probability",
    term: "Dependent & independent events",
    definition:
      "A and B are independent if P(A∩B)=P(A)P(B). Otherwise they are dependent. Mutually exclusive events are not independent (unless one has probability zero).",
    example: "Independent: a coin and a die. Dependent: two draws without replacement.",
    exam: "Independence is about probability, not about whether the practical actions happen at the same time.",
  },
  {
    id: "function",
    group: "Functions",
    term: "Function, domain, codomain, range",
    definition:
      "A function f: A → B assigns each element of A exactly one element of B. A is the domain, B is the codomain, and the set {f(x) : x ∈ A} is the range.",
    example: "f: ℝ → ℝ, f(x)=x²: domain ℝ, codomain ℝ, range [0,∞).",
    exam: "Range may be smaller than codomain. Domain is not always all real numbers — check square roots and denominators.",
  },
  {
    id: "image-preimage",
    group: "Functions",
    term: "Image & pre-image",
    definition: "The image of x is f(x). A pre-image of y is any x in the domain with f(x) = y.",
    example: "For f(x)=x², image of 3 is 9; pre-images of 9 are 3 and −3.",
    exam: "A point can have several pre-images; that is exactly why the function is not injective.",
  },
  {
    id: "injective",
    group: "Functions",
    term: "Injective, surjective, bijective",
    definition:
      "Injective (one-to-one): f(a)=f(b) ⇒ a=b. Surjective (onto): every codomain element has a pre-image. Bijective: both; an inverse exists.",
    example: "f: ℝ→ℝ, 2x+1 is bijective. g: ℝ→ℝ, x² is neither. h: ℝ→[0,∞), x² is surjective only.",
    exam: "For finite sets of the same size, injective ⇔ surjective ⇔ bijective.",
  },
  {
    id: "inverse-fn",
    group: "Functions",
    term: "Inverse function",
    definition:
      "f⁻¹ reverses f: f⁻¹(y) = x exactly when f(x) = y. It exists if and only if f is bijective.",
    example: "f(x)=2x+3 ⇒ f⁻¹(x)=(x−3)/2.",
    exam: "To find it, write y=f(x), solve for x in terms of y, swap names, then check f(f⁻¹(x))=x.",
  },
  {
    id: "vector-def",
    group: "Vectors",
    term: "Vector, magnitude & dot product",
    definition:
      "A vector is a quantity with magnitude and direction, written a₁î + a₂ĵ + a₃k̂. Its magnitude is √(a₁²+a₂²+a₃²). The dot product is A·B = a₁b₁+a₂b₂+a₃b₃ = |A||B|cos θ.",
    example: "A = 7î − 2ĵ + 3k̂ has |A| = √62 and A·A = 62.",
    exam: "A·A = |A|². Dot = 0 means perpendicular (for non-zero vectors); A × B = 0 means parallel.",
  },
  {
    id: "matrix-def",
    group: "Matrices",
    term: "Matrix, determinant & inverse",
    definition:
      "An m×n matrix has m rows and n columns. The determinant is a scalar defined for square matrices; the inverse A⁻¹ satisfies AA⁻¹ = A⁻¹A = I.",
    example: "C = [[1,2,3],[0,1,4],[5,6,0]] has det C = 1 and C⁻¹ = [[−24,18,5],[20,−15,−4],[−5,4,1]].",
    exam: "AB is defined only when columns(A) = rows(B). A⁻¹ exists exactly when A is square and det(A) ≠ 0.",
  },
];

export const differences: DifferenceTable[] = [
  {
    id: "diff-tree-graph",
    topic: "Graphs",
    title: "Tree vs Graph",
    head: ["Tree", "Graph"],
    rows: [
      ["Connected and acyclic.", "May be connected or disconnected, may contain cycles."],
      ["n vertices always have exactly n − 1 edges.", "A simple graph can have anywhere from 0 to n(n−1)/2 edges."],
      ["Unique path between any two vertices.", "May be several paths, or none."],
      ["Has a root in its usual hierarchical drawing.", "No root is required."],
      ["Removing an edge always disconnects it.", "An edge can be removed without disconnecting if it lies on a cycle."],
    ],
    memory: "A tree is the simplest possible connected graph: just enough edges to hold it together, and no loops.",
  },
  {
    id: "diff-complete-full",
    topic: "Structures",
    title: "Complete vs Full Binary Tree",
    head: ["Complete binary tree", "Full binary tree"],
    rows: [
      ["All levels filled except possibly the last; last filled left to right.", "Every node has 0 or 2 children."],
      ["Shape is compact and determined by n.", "Shape may be extremely crooked and tall."],
      ["Can have exactly one child (the last parent with one child).", "Cannot have a one-child node."],
      ["Used to store heaps in arrays.", "Used in full expression trees and Huffman coding."],
      ["A complete tree need not be full.", "A full tree need not be complete."],
    ],
    memory: "Complete = full levels, left-packed shape. Full = no node with exactly one child. They are different promises.",
  },
  {
    id: "diff-bst-bt",
    topic: "Structures",
    title: "BST vs Binary Tree",
    head: ["Binary Search Tree", "General binary tree"],
    rows: [
      ["Left subtree < node < right subtree for every node.", "No ordering requirement."],
      ["Inorder traversal produces sorted order.", "Inorder order has no special meaning."],
      ["Search/insert/delete cost O(h).", "No efficient ordered search in general."],
      ["The tree shape depends on the insertion order.", "Any shape with at most two children is allowed."],
      ["Duplicate handling needs a stated policy.", "Duplicates are just nodes."],
    ],
    memory: "Every BST is a binary tree; not every binary tree is a BST.",
  },
  {
    id: "diff-dot-cross",
    topic: "Mathematics",
    title: "Dot vs Cross Product",
    head: ["Dot product", "Cross product"],
    rows: [
      ["A·B = |A||B| cos θ. A scalar.", "A×B = |A||B| sin θ n̂. A vector."],
      ["Commutative: A·B = B·A.", "Anti-commutative: A×B = −B×A."],
      ["0 when perpendicular (non-zero vectors).", "0 vector when parallel."],
      ["Used for angles, work, projections.", "Used for torque, normal vectors, parallelogram area."],
      ["No direction from a dot product.", "Direction follows the right-hand rule."],
    ],
    memory: "Dot = double (scalar number). Cross = arrow (vector). Cos ↔ dot, sin ↔ cross.",
  },
  {
    id: "diff-dependent-independent",
    topic: "Probability",
    title: "Dependent vs Independent Events",
    head: ["Dependent events", "Independent events"],
    rows: [
      ["One event changes the probability of the other.", "Knowing one event does not change the other’s probability."],
      ["P(A∩B) = P(A)P(B|A).", "P(A∩B) = P(A)P(B)."],
      ["Example: drawing without replacement.", "Example: separate coin toss and die roll."],
      ["P(A|B) ≠ P(A) in general.", "P(A|B) = P(A)."],
      ["May be mutually exclusive.", "Cannot be mutually exclusive if both have positive probability."],
    ],
    memory: "Independent means ‘the information does not help’. Dependent means ‘the information changes the chance’.",
  },
  {
    id: "diff-path-circuit",
    topic: "Graphs",
    title: "Path vs Circuit (and graph)",
    head: ["Path", "Circuit"],
    rows: [
      ["No vertex and no edge is repeated.", "Closed trail: no edge repeated, starts and ends at the same vertex."],
      ["Endpoints are usually different.", "Endpoints are the same vertex."],
      ["Does not loop back.", "Loops back to the start."],
      ["A path can be part of a larger graph.", "A circuit is a closed route inside the graph."],
      ["Example: A–B–C in a triangle.", "Example: A–B–C–A around the triangle."],
    ],
    memory: "A path is an open walk. A circuit is a round trip without reusing an edge.",
  },
  {
    id: "diff-hamilton-euler",
    topic: "Graphs",
    title: "Hamilton vs Euler",
    head: ["Hamiltonian", "Eulerian"],
    rows: [
      ["Visits every vertex exactly once.", "Visits every edge exactly once."],
      ["Path may start/end anywhere; circuit returns to start.", "Circuit returns to the start after using every edge."],
      ["No simple degree-based iff test.", "Circuit iff all degrees even; path iff 0 or 2 odd."],
      ["Every Cₙ (n ≥ 3) is Hamiltonian.", "Every connected all-even graph is Eulerian."],
      ["K₄ has a Hamilton circuit but no Euler circuit (all four degrees are 3).", "The path graph P₄ has an Euler path (two odd endpoints) but no Hamilton circuit."],
    ],
    memory: "Hamilton counts vertices; Euler counts edges. Degrees decide Euler, but not Hamilton.",
  },
  {
    id: "diff-heap-bst",
    topic: "Structures",
    title: "Heap vs BST (bonus)",
    head: ["Heap", "BST"],
    rows: [
      ["Always a complete binary tree.", "Shape depends on insertion order."],
      ["Parent ≤ children (min) or ≥ children (max).", "Whole left subtree < node < whole right subtree."],
      ["Root is the global min/max.", "Minimum is the leftmost node; maximum the rightmost."],
      ["Good for priority queues.", "Good for sorted search, range queries."],
      ["Search is generally O(n).", "Search is O(h) in the worst case."],
    ],
    memory: "A heap is lazy about ordering: only parent–child. A BST is strict about ordering: whole subtrees.",
  },
];

export const formulas: FormulaGroup[] = [
  {
    id: "formula-trees",
    title: "Trees, BST & heaps",
    tone: "forest",
    formulas: [
      { name: "Edges of a tree", formula: "|E| = n − 1", note: "A connected graph with n − 1 edges and no cycle." },
      { name: "Leaf relation", formula: "L = T₂ + 1", note: "For any binary tree; T₂ = nodes with exactly two children." },
      { name: "Complete-tree height", formula: "h = ⌊log₂ n⌋", note: "Measured in edges; levels = h + 1." },
      { name: "Perfect-tree nodes", formula: "n = 2^(h+1) − 1", note: "Leaves = 2^h; maximum nodes at level ℓ is 2^(ℓ−1)." },
      { name: "Heap index map (1-based)", formula: "parent = ⌊i/2⌋, children = 2i, 2i+1", note: "Root is index 1. Shift formulas for 0-based arrays." },
      { name: "BST inorder", formula: "inorder(T) is sorted", note: "Fastest validity check for a BST." },
    ],
  },
  {
    id: "formula-graphs",
    title: "Graphs & algorithms",
    tone: "gold",
    formulas: [
      { name: "Handshaking lemma", formula: "Σ deg(v) = 2|E|", note: "The number of odd-degree vertices is even." },
      { name: "Complete graph edges", formula: "|E(Kₙ)| = n(n−1)/2", note: "Every pair of distinct vertices is joined." },
      { name: "Complete bipartite edges", formula: "|E(Kₘ,ₙ)| = mn", note: "Degrees: m on one side, n on the other." },
      { name: "Planar bound", formula: "|E| ≤ 3|V| − 6", note: "For a simple planar graph with |V| ≥ 3." },
      { name: "Euler circuit/ path", formula: "all even degrees / exactly 0 or 2 odd", note: "Non-isolated vertices must be connected." },
      { name: "MST edge count", formula: "n − 1 edges", note: "A spanning tree on n vertices; total cost is unique, tree may not be." },
      { name: "Dirac condition", formula: "n ≥ 3 and δ(G) ≥ n/2 ⇒ Hamiltonian", note: "Sufficient, not necessary." },
    ],
  },
  {
    id: "formula-probability",
    title: "Probability",
    tone: "clay",
    formulas: [
      { name: "Classical probability", formula: "P(A) = |A| / |S|", note: "Only for equally likely outcomes." },
      { name: "Complement", formula: "P(A′) = 1 − P(A)", note: "Best for ‘at least one’ questions." },
      { name: "Addition rule", formula: "P(A∪B) = P(A)+P(B)−P(A∩B)", note: "Remove double counting." },
      { name: "Conditional probability", formula: "P(A|B) = P(A∩B)/P(B)", note: "P(B) > 0; the sample space shrinks to B." },
      { name: "Multiplication", formula: "P(A∩B) = P(A)·P(B|A)", note: "For independent events: P(A)P(B)." },
      { name: "Combinations", formula: "C(n,r) = n!/(r!(n−r)!)", note: "Order does not matter. Permutations: nPr = n!/(n−r)!." },
      { name: "Two dice", formula: "|S| = 36; P(sum = k) = count(k)/36", note: "Counts 1,2,3,4,5,6,5,4,3,2,1 for k = 2…12." },
    ],
  },
  {
    id: "formula-matrices",
    title: "Matrices",
    tone: "sage",
    formulas: [
      { name: "Multiplication condition", formula: "(m×n)(n×p) = m×p", note: "Inner dimensions must match." },
      { name: "2×2 determinant", formula: "det [[a,b],[c,d]] = ad − bc", note: "Non-zero determinant ⇒ inverse exists." },
      { name: "2×2 inverse", formula: "A⁻¹ = (1/det A) [[d,−b],[−c,a]]", note: "Swap the diagonal, negate the off-diagonal, divide by det." },
      { name: "General inverse", formula: "A⁻¹ = (1/det A) · adj(A)", note: "adj(A) = transpose of the cofactor matrix." },
      { name: "Inverse identity", formula: "AA⁻¹ = A⁻¹A = I", note: "Use it to verify an answer." },
      { name: "Singular matrix", formula: "det(A) = 0 ⇒ no A⁻¹", note: "Rows are linearly dependent; the matrix collapses space." },
    ],
  },
  {
    id: "formula-vectors",
    title: "Vectors",
    tone: "forest",
    formulas: [
      { name: "Magnitude", formula: "|A| = √(a₁²+a₂²+a₃²)", note: "Length of the arrow." },
      { name: "Unit vector", formula: "Â = A/|A|", note: "Same direction, length 1." },
      { name: "Dot product", formula: "A·B = a₁b₁+a₂b₂+a₃b₃", note: "Equals |A||B|cos θ." },
      { name: "Self-dot", formula: "A·A = |A|²", note: "Because cos 0 = 1, or by direct expansion." },
      { name: "Cross product", formula: "A×B = (a₂b₃−a₃b₂, a₃b₁−a₁b₃, a₁b₂−a₂b₁)", note: "Determinant expansion with î, ĵ, k̂." },
      { name: "Area", formula: "parallelogram = |A×B|; triangle = ½|A×B|", note: "Geometric meaning of the cross magnitude." },
      { name: "Angle", formula: "cos θ = (A·B)/(|A||B|)", note: "Dot = 0 ⇒ θ = 90°." },
    ],
  },
  {
    id: "formula-functions",
    title: "Functions",
    tone: "gold",
    formulas: [
      { name: "Function", formula: "f: A → B, one output per input", note: "Every input in the domain has exactly one image." },
      { name: "Injective", formula: "f(a)=f(b) ⇒ a=b", note: "Horizontal line test: at most one intersection." },
      { name: "Surjective", formula: "range(f) = codomain", note: "Every element of B has a pre-image." },
      { name: "Bijective", formula: "injective + surjective", note: "Exactly one intersection for every horizontal line; inverse exists." },
      { name: "Inverse", formula: "f(f⁻¹(x)) = f⁻¹(f(x)) = x", note: "Solve y=f(x) for x and swap variables." },
      { name: "Composition", formula: "(f∘g)(x) = f(g(x))", note: "Order matters; g acts first." },
    ],
  },
];

export const plan: PlanDay[] = [
  {
    id: "d1-morning",
    day: "Day 1 · AM",
    label: "Trees — the compulsory Q1",
    hours: "2.5 h",
    focus: [
      "Read Trees §1–3 once, slowly",
      "Draw the 10-node complete tree from memory",
      "Preorder, inorder, postorder — twice",
      "Height/levels for 15 and 31 nodes",
    ],
    outcome: "You can answer a complete-tree definition + traversal question even under pressure. This is 25 marks of Q1.",
    kind: "study",
  },
  {
    id: "d1-afternoon",
    day: "Day 1 · PM",
    label: "BST + the tree diagram + heaps",
    hours: "2.5 h",
    focus: [
      "Insert J,R,D,G,W,E,M,H,P; delete M",
      "Fig 2(a) counts: depth 4, levels 5, internal 7, two-child 5, leaves 6",
      "Min-heap test and bottom-up rebuild",
      "Max heap from the Q1 postorder list",
    ],
    outcome: "Q2(a), Q2(b) and Q4(b) become answerable. That is 40 more marks of structures.",
    kind: "study",
  },
  {
    id: "d1-evening",
    day: "Day 1 · Eve",
    label: "Graph definitions + K₃,₅ + Euler/Hamilton",
    hours: "1.5 h",
    focus: [
      "All definitions from the handwritten list",
      "K₃,₅ construction and in/out degrees",
      "Euler vs Hamilton difference table",
      "Sample spaces for a die and two coins",
    ],
    outcome: "Q5 (compulsory, 25 marks) is secure and the short definition questions are covered.",
    kind: "study",
  },
  {
    id: "d1-night",
    day: "Day 1 · Night",
    label: "Kruskal + DFS — the predictable algorithm question",
    hours: "2 h",
    focus: [
      "Write the sorted-edge table for Fig 8(a)",
      "Accept/reject with the cycle check, total cost 34",
      "DFS order 1,2,4,3,5 and the traversal tree",
      "Skim Prim and BFS as backups",
    ],
    outcome: "Q8 is answerable with full method marks. Stop after this — no new topic tonight.",
    kind: "study",
  },
  {
    id: "d2-morning",
    day: "Day 2 · AM",
    label: "Probability — sample space first",
    hours: "2.5 h",
    focus: [
      "Two dice: 36 outcomes, sums 2–12, P(X<7)=5/12",
      "Two coins + die: 24 outcomes, paper Q7(b)",
      "Face-card pair 8/33, aces and coloured balls",
      "Do 8 probability drills in the maths lab",
    ],
    outcome: "You never start a probability question without |S|. Q4(a) and Q7 become mark banks.",
    kind: "study",
  },
  {
    id: "d2-midday",
    day: "Day 2 · Mid",
    label: "Matrices + vectors — the guaranteed methods",
    hours: "2.5 h",
    focus: [
      "AB conditions; AB = [[−1,11],[1,1],[20,−13]]",
      "det C = 1 and C⁻¹ from the adjugate",
      "A·A = |A|² proof, verify 7î−2ĵ+3k̂ → 62",
      "10 matrix drills + 6 vector drills",
    ],
    outcome: "Q3(a) and Q3(b) are fully prepared, and Q6(b) is a method you can reproduce.",
    kind: "study",
  },
  {
    id: "d2-afternoon",
    day: "Day 2 · PM",
    label: "Functions + definitions sweep + audit",
    hours: "1.5 h",
    focus: [
      "Injective / surjective / bijective with examples",
      "Domain, codomain, range, image, pre-image",
      "All 8 difference tables out loud",
      "Read the professor’s audit and the low-contrast figures",
    ],
    outcome: "Unseen definition and function questions stop being a gamble.",
    kind: "revision",
  },
  {
    id: "d2-evening",
    day: "Day 2 · Eve",
    label: "Closed-book paper, then repair",
    hours: "2.5 h",
    focus: [
      "Answer Q1, Q5 + one from Part A + one from Part B, timed",
      "Mark against the solved paper, not your memory",
      "Redo every step you lost a mark on",
      "Read the final-hour plan, pack, sleep — no all-nighter",
    ],
    outcome: "A real score baseline, a short repair list, and a calm start tomorrow.",
    kind: "practice",
  },
];

export interface SprintBlock {
  id: string;
  minutes: number;
  title: string;
  goal: string;
  actions: string[];
  to: string;
  linkLabel: string;
}

export const lastHourPlan: SprintBlock[] = [
  {
    id: "sprint-1",
    minutes: 6,
    title: "Choose your six questions",
    goal: "Decide before you write anything. Panic comes from deciding mid-paper.",
    actions: [
      "Part A: Q1 plus two of Q2, Q3, Q4. Choose only the three you can finish.",
      "Part B: Q5 plus two of Q6, Q7, Q8. Q8 then Q7 is the safest order for most students.",
      "Read the marks: 25 per question. Write the plan on the top of your script.",
    ],
    to: "/suggestion",
    linkLabel: "Answer strategy",
  },
  {
    id: "sprint-2",
    minutes: 14,
    title: "Trees: definitions + traversals",
    goal: "The compulsory Q1 must be started first and finished cleanly.",
    actions: [
      "Recite: complete = levels full, last level left to right. Full = 0 or 2 children.",
      "Write the three traversal sequences for the 10-node tree, from memory.",
      "Say the rule aloud: pre (root first), in (root between), post (root last).",
    ],
    to: "/topics/trees",
    linkLabel: "Trees notes",
  },
  {
    id: "sprint-3",
    minutes: 12,
    title: "BST delete + heap rebuild",
    goal: "Q2(b) and the heap question are method marks, not inspiration.",
    actions: [
      "Two-child delete: inorder successor = leftmost of the right subtree.",
      "Heap test: check one parent–child pair. Rebuild bottom-up from ⌊n/2⌋.",
      "Recall the final max heap 10, 9, 6, 8, 5, 2, 4, 7, 3, 1.",
    ],
    to: "/paper",
    linkLabel: "Solved Q2(b) & Q4(b)",
  },
  {
    id: "sprint-4",
    minutes: 10,
    title: "Kruskal + DFS",
    goal: "One sorted list and one visit order can carry 25 marks.",
    actions: [
      "Kruskal: sort edges, keep the safe cheapest, reject cycles, stop at n−1.",
      "Cost on the paper’s transcribed weights = 34.",
      "DFS from 1 with ascending neighbours: 1, 2, 4, 3, 5. State your convention.",
    ],
    to: "/topics/algorithms",
    linkLabel: "Algorithm notes",
  },
  {
    id: "sprint-5",
    minutes: 8,
    title: "Probability formulas + the paper’s answers",
    goal: "Write |S| and the event set before every calculation.",
    actions: [
      "P(A|B) = P(A∩B)/P(B); independent = multiply.",
      "Two dice: 36 outcomes; P(sum < 7) = 15/36 = 5/12.",
      "Face-card K–Q pair = 8/33. ‘At least one’ → complement.",
    ],
    to: "/math",
    linkLabel: "Probability drills",
  },
  {
    id: "sprint-6",
    minutes: 6,
    title: "Matrix + vector essentials",
    goal: "Two formulas can rescue a whole subpart.",
    actions: [
      "Dimensions: (m×n)(n×p) = m×p. BA may be undefined.",
      "A⁻¹ = adj(A)/det(A); check A·A⁻¹ = I. det C = 1 for the paper’s C.",
      "A·A = |A|²; for 7î−2ĵ+3k̂ the value is 62.",
    ],
    to: "/formulas",
    linkLabel: "Formula sheet",
  },
  {
    id: "sprint-7",
    minutes: 4,
    title: "Final logistics, not new theory",
    goal: "Close the notes. Reduce avoidable losses.",
    actions: [
      "Calculator, pens, pencil, ruler, admit card, watch.",
      "Write your convention lines: root level 1, DFS neighbour order, card interpretation.",
      "Breathe. You have practised the exact methods on the paper.",
    ],
    to: "/plan",
    linkLabel: "Back to the plan",
  },
];

export const survivalRoute = {
  minimum: [
    ["Q1 · compulsory", "25 marks", "Complete tree, drawing and traversals. Do this first — it is the most practised question in the paper."],
    ["Q5 · compulsory", "25 marks", "K₃,₅ in/out degrees plus the sample spaces. Short, constructed marks."],
    ["One full Part A choice", "25 marks", "Q2 or Q3 — whichever you finished more cleanly in the closed-book attempt."],
    ["One full Part B choice", "25 marks", "Q7 or Q8 — probability or the algorithm table. Do not attempt both until these four are secure."],
    ["If time remains", "+50 marks", "Add the third question in each part. Four full questions can reach 100; six can reach 150."],
  ],
  cut: [
    "Deep Prim proofs and planarity/Kuratowski arguments",
    "Isomorphism proofs beyond the degree/connectedness filter",
    "Advanced permutation-vs-combination word problems",
    "Every optional reading in the topic notes",
    "New topics not on the handout — there is no time to learn them safely",
  ],
  scoreboard: [
    ["Pass safely", "50–60", "Q1 and Q5 answered with the definitions and traversals correct"],
    ["Respectable", "90–110", "The four survival-route questions finished, plus partials"],
    ["Strong", "130+", "Three questions in each part finished and checked"],
  ],
};

export const professorAudit = [
  {
    id: "audit-depth",
    severity: "Assumption",
    title: "Q1(a): a node count alone does not fix height",
    detail:
      "For an arbitrary 15-node binary tree, height can be anywhere from 3 to 14. The answer 3/4 levels assumes the tree is complete. The wording asks about a complete binary tree in the first sentence, so this is defensible — but write the assumption explicitly.",
    verdict: "Solution gives complete-tree height = 3, levels = 4, and states the general range.",
  },
  {
    id: "audit-traversal",
    severity: "Wording",
    title: "Q1(b) and Q4(b) reference an ‘obtained’ or ‘postorder’ tree",
    detail:
      "Q1(b) says ‘the obtained tree’ after Q1(a) asks for a 10-node example and a 15-node height. We consistently use the 10-node tree. Q4(b) then asks to heapify the postorder from Q1(b): that is an unusual list but mathematically valid.",
    verdict: "Our solution labels the assumption and uses postorder 8,9,4,10,5,2,6,7,3,1. Use your own Q1(b) if it differs.",
  },
  {
    id: "audit-cards",
    severity: "Wording",
    title: "Q4(a): singular card but pair probability",
    detail:
      "A pair needs two cards. The phrase ‘given that the card drawn is a face card’ should read ‘given that both drawn cards are face cards’. We solve the two-card version; the checked result is 8/33. Mention the interpretation in your answer.",
    verdict: "16 favourable face-card pairs out of C(12,2)=66 → 8/33.",
  },
  {
    id: "audit-kruskal",
    severity: "Figure quality",
    title: "Fig 8(a): tiny, low-contrast edge labels",
    detail:
      "Some weights are difficult to read from the photograph. We transcribe the edges used in the solution and show the sorted-edge table so every step can be rechecked against the printed figure. The issued exam figure is authoritative.",
    verdict: "MST on transcribed weights = 34, 8 edges. If one label differs, only the affected edge changes.",
  },
  {
    id: "audit-heap",
    severity: "Figure quality",
    title: "Fig 6(a): min-heap labels",
    detail:
      "We read the level order as 77, 53, 49, 45, 31, 76, 25, 10, 32, 58, 7, 17. The violation (root 77 > children) is unambiguous; the exact rearrangement depends on the printed values.",
    verdict: "Final min heap on this reading: 7, 10, 17, 32, 31, 49, 25, 45, 77, 58, 53, 76.",
  },
  {
    id: "audit-tree2",
    severity: "Figure quality",
    title: "Fig 2(a): faint node labels",
    detail:
      "The tree is drawn with 13 nodes. We use Q for the node under J and S for its child; some scans look like a repeated O. The counts (depth 4, 5 levels, 7 internal, 5 two-child nodes, 6 leaves) are checked by L = T₂ + 1.",
    verdict: "Method is figure-independent; verify the letters from your own copy.",
  },
  {
    id: "audit-matrix",
    severity: "Checked",
    title: "Q3(b): BA is not defined",
    detail:
      "B is 3×2 and A is 3×3, so AB is 3×2 while BA would need columns of B (2) to equal rows of A (3), which is false. We also computed AB twice and verified A·A⁻¹ = I for C.",
    verdict: "AB = [[−1,11],[1,1],[20,−13]]; BA undefined; C⁻¹ = [[−24,18,5],[20,−15,−4],[−5,4,1]].",
  },
  {
    id: "audit-vector",
    severity: "Checked",
    title: "Q3(a): A·A proof and numeric verification",
    detail:
      "The general proof expands the dot product using orthonormal basis vectors. For 7î−2ĵ+3k̂, 49+4+9=62 and |A|²=(√62)²=62. Both routes match.",
    verdict: "62 = 62 ✓. Units are not required here.",
  },
  {
    id: "audit-paper-number",
    severity: "Transcription",
    title: "Page 3 has no visible question number",
    detail:
      "The Kruskal/DFS part appears after Q7 on page 3, so it is almost certainly Q8 of Part B. We label it Q8; the marking pattern (15 + 10) fits a 25-mark question.",
    verdict: "Treat as Q8. If your copy says Q3 of Part B, only the label changes.",
  },
  {
    id: "audit-dfs",
    severity: "Convention",
    title: "Q8(b): DFS neighbour order is not stated",
    detail:
      "The paper does not state whether to visit the smaller or larger neighbour first. We use increasing label order and show the adjacency lists. Any stated order with a correct trace earns the method marks.",
    verdict: "DFS = 1,2,4,3,5. Alternative with 5 before 3 at vertex 4: 1,2,4,5,3.",
  },
];

export const paperPattern = [
  { part: "Part A", count: "Choose 3 of 4", compulsory: "Q1 compulsory", marksEach: "25", total: "75" },
  { part: "Part B", count: "Choose 3 of 4", compulsory: "Q5 compulsory", marksEach: "25", total: "75" },
];

export const questionMix = [
  { topic: "Trees, BST, heaps", share: 35, note: "Q1, Q2, Q4(b); diagram + traversal + delete + heap" },
  { topic: "Graphs & algorithms", share: 25, note: "Q5, Q8; bipartite + Kruskal + DFS" },
  { topic: "Probability", share: 15, note: "Q4(a), Q7; dice, cards, coins, conditional" },
  { topic: "Matrix & vector", share: 15, note: "Q3; conditions, AB, inverse, dot proof" },
  { topic: "Definitions & functions", share: 10, note: "Unseen short items; definitions + 8 difference tables" },
];
