import type { Topic } from "./types";

export const treeTopics: Topic[] = [
  {
    id: "trees",
    unit: "Structures",
    title: "Trees & Binary Trees",
    kicker: "The backbone of Q1 and Q2",
    priority: "Must-do",
    expectedMarks: "10–25 marks",
    hours: 3,
    summary:
      "Every year the paper starts here. Learn the vocabulary, the complete/full distinction, the two height formulas, and the three depth-first traversals until they are automatic.",
    examFocus: [
      "Define a complete binary tree, draw one with 10 nodes",
      "Height/levels from the number of nodes (15-node version)",
      "Preorder, inorder and postorder traversals",
      "Depth, levels, internal nodes, two-child nodes, leaves from a diagram",
    ],
    sections: [
      {
        id: "tree-basics",
        title: "1. Start from zero: what is a tree?",
        blocks: [
          {
            t: "p",
            text: `A **tree** is a connected, undirected graph with **no cycle**. Think of a family tree: there is one top person, and every other person is reached by exactly one path from the top. If you can go around a loop and return to a node, it is not a tree.`,
          },
          {
            t: "p",
            text: `A **binary tree** is a tree in which every node has at most **two** children, called the **left child** and the **right child**. The left/right position matters. A node with no child is a **leaf**.`,
          },
          {
            t: "table",
            head: ["Term", "Easy meaning", "Exam-safe definition"],
            rows: [
              ["Root", "The top node", "The unique node with no parent."],
              ["Parent / child", "One step up / one step down", "If there is an edge u – v and u is above v, u is the parent of v."],
              ["Sibling", "Same parent", "Two distinct nodes with the same parent."],
              ["Degree", "How many children", "Number of children of a node (not edges)."],
              ["Leaf", "A dead end", "A node with degree 0."],
              ["Internal node", "Any hurdle on a path", "A node with at least one child."],
              ["Level", "A horizontal row", "Root is level 1 (some books use 0). A child’s level = parent’s level + 1."],
              ["Depth", "How far down a node is", "Number of edges from the root to that node. Root depth = 0."],
              ["Height", "Longest drop in the tree", "The maximum depth of any node. A one-node tree has height 0."],
              ["Subtree", "A smaller tree inside", "A node together with all its descendants."],
            ],
            caption: "Use the same numbering convention in your script. I use root = level 1, and height = number of edges on the longest downward path.",
          },
          {
            t: "formula",
            text: "A tree with n nodes has exactly n − 1 edges.  In any binary tree: n = L + T₁ + T₂ and L = T₂ + 1.",
            caption: "T₁ = nodes with one child, T₂ = nodes with two children, L = leaves. This is the perfect cross-check for diagram questions.",
          },
          {
            t: "note",
            variant: "exam",
            title: "Two counts that save marks",
            text: "A tree with n nodes has n − 1 edges. In a binary tree, the total number of children over all nodes equals the number of edges = n − 1. For the 13-node Fig 2(a), the 7 internal nodes have 12 children in total, and 12 = 13 − 1. Also n = L + T₁ + T₂ and L = T₂ + 1.",
          },
        ],
      },
      {
        id: "tree-types",
        title: "2. Full, complete and perfect: stop confusing them",
        blocks: [
          {
            t: "compare",
            head: ["Full binary tree", "Complete binary tree"],
            rows: [
              ["Every node has either 0 or 2 children.", "All levels are completely filled except, possibly, the last level."],
              ["No node is allowed to have exactly one child.", "The last level is filled from left to right with no gaps."],
              ["A full tree can be very crooked and tall.", "A complete tree is as compact as possible for its node count."],
              ["Example: a single node; or a node with two children.", "Example: the first 10 positions of a level-order array."],
              ["n = 2L − 1 when L leaves.", "Height = ⌊log₂ n⌋ (edge count), levels = ⌊log₂ n⌋ + 1."],
            ],
          },
          {
            t: "p",
            text: `A **perfect binary tree** is both full and complete and has all leaves on the same last level. A **degenerate / skewed** binary tree has every internal node with only one child; it looks like a linked list.`,
          },
          {
            t: "formula",
            text: "Perfect tree with height h (edges): nodes = 2^(h+1) − 1, leaves = 2^h.\nLevel ℓ (with root at level 1) can hold at most 2^(ℓ−1) nodes.",
          },
          { t: "diagram", name: "completeTree10", caption: "A complete binary tree with 10 nodes, labelled in level order. The last level has 3 nodes (8, 9, 10), pushed to the left." },
          {
            t: "example",
            title: "Definition + drawing (Q1a pattern)",
            q: "Define a complete binary tree and draw an example with 10 nodes. Explain how to calculate the height/level of a binary tree from the number of 15 nodes.",
            steps: [
              "Definition: a binary tree in which every level except possibly the deepest is full, and the deepest level is filled from left to right.",
              "Draw 10 nodes in level order 1, 2, 3 then 4, 5 then 6, 7 then 8, 9, 10 — put children in exact left-to-right order as shown above.",
              "Height is measured in edges: for a complete tree, keep taking the floor of log₂. Height = ⌊log₂ 15⌋ = ⌊3.906⌋ = 3.",
              "The number of levels is height + 1 = 3 + 1 = 4. So a complete tree with 15 nodes fits exactly as a perfect tree with 4 levels.",
            ],
            answer: "Height = 3 edges; levels = 4. For n = 10, height = ⌊log₂ 10⌋ = 3 and levels = 4 as well. The last level simply has fewer nodes.",
          },
          {
            t: "note",
            variant: "prof",
            title: "Professor’s audit note",
            text: "The paper says ‘height/level of a binary tree from the number of 15 nodes’. A number of nodes alone does not fix height unless the tree is complete (or we want the minimum height). State that assumption in your answer. For a complete tree the result is height 3, levels 4; for an arbitrary 15-node binary tree the minimum height is 3 and the maximum is 14 (a chain).",
          },
        ],
      },
      {
        id: "tree-traversal",
        title: "3. Traversals: the three lines you must memorise",
        blocks: [
          {
            t: "p",
            text: `A traversal is a systematic way of visiting every node exactly once. The only difference between the three depth-first traversals is **where the root is written**:`,
          },
          {
            t: "table",
            head: ["Traversal", "Rule", "Memory hook", "Best used for"],
            rows: [
              ["Preorder", "Root → Left subtree → Right subtree", "Root first", "Copying a tree, prefix expressions"],
              ["Inorder", "Left subtree → Root → Right subtree", "Root in between", "A BST comes out sorted"],
              ["Postorder", "Left subtree → Right subtree → Root", "Root last", "Deleting a tree, postfix expressions"],
              ["Level order", "Visit level 1, then 2, then 3…", "Row by row", "Array representation, complete trees"],
            ],
          },
          {
            t: "diagram",
            name: "traversalPaths",
            caption: "The three sequences for the same 10-node tree, side by side. Notice the root: first in preorder, middle in inorder, last in postorder. That single rule is the whole method.",
          },
          {
            t: "steps",
            title: "Safe method for any traversal",
            items: [
              "Draw the tree large and mark L and R labels on edges if they are missing.",
              "For each node, do the same three-step dance; never jump ahead.",
              "Write the root at the required moment, then finish the whole left subtree, then the right subtree.",
              "Use the 10-node tree and compare with the answers below. Recompute a second time from a clean page.",
            ],
          },
          { t: "diagram", name: "completeTree10", caption: "Use this tree for the traversal example: root 1; children 2 and 3; 2 has 4 and 5; 4 has 8 and 9; 5 has 10; 3 has 6 and 7." },
          {
            t: "example",
            title: "Traverse the 10-node complete tree",
            q: "Write the preorder, inorder, postorder and level-order sequences of the tree in Q1.",
            steps: [
              "Preorder: visit 1. Go left to 2 → 4 → 8, 9, back to 4; then 5 → 10; then right subtree 3 → 6, 7. Result: 1, 2, 4, 8, 9, 5, 10, 3, 6, 7.",
              "Inorder: finish left of 1 first. Left subtree gives 8, 4, 9, 2, 10, 5. Write 1. Right subtree gives 6, 3, 7. Result: 8, 4, 9, 2, 10, 5, 1, 6, 3, 7.",
              "Postorder: left side 8, 9, 4, 10, 5, 2; right side 6, 7, 3; root last. Result: 8, 9, 4, 10, 5, 2, 6, 7, 3, 1.",
              "Level order: read top to bottom, left to right: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10.",
            ],
            answer: "Preorder = 1 2 4 8 9 5 10 3 6 7 · Inorder = 8 4 9 2 10 5 1 6 3 7 · Postorder = 8 9 4 10 5 2 6 7 3 1 · Level order = 1 2 3 4 5 6 7 8 9 10.",
          },
          { t: "diagram", name: "paperTree", caption: "The Q2(a) tree. The scan is faint — this redrawn version uses Q and S on the deepest branch. If your printed copy has different letters, the method and counts do not change." },
          {
            t: "example",
            title: "Traversals of the Q2(a) tree (possible part b)",
            q: "Using Fig 2(a), write preorder, inorder and postorder. Confirm every node appears exactly once.",
            steps: [
              "Preorder follows Root–Left–Right: K, F, D, L, M, I, O, P, G, J, Q, S, R.",
              "Inorder follows Left–Root–Right: L, D, M, F, O, I, P, K, Q, S, J, G, R.",
              "Postorder follows Left–Right–Root: L, M, D, O, P, I, F, S, Q, J, R, G, K.",
              "Count: each sequence has 13 letters. That is a quick check that no node was skipped or repeated.",
            ],
            answer: "Pre = K F D L M I O P G J Q S R. In = L D M F O I P K Q S J G R. Post = L M D O P I F S Q J R G K. Level = K F G D I J R L M O P Q S.",
          },
          {
            t: "note",
            variant: "tip",
            title: "Inorder of a BST is a free check",
            text: "If a question gives a binary search tree, its inorder traversal must be in alphabetical/numerical order. Use this to catch a mistake instantly.",
          },
        ],
      },
      {
        id: "tree-metrics",
        title: "4. Reading a tree diagram for marks",
        blocks: [
          {
            t: "steps",
            title: "A repeatable procedure for structural questions",
            items: [
              "Mark the root. Its depth is 0 and its level is 1.",
              "Write the level number beside every node; the largest level is the number of levels.",
              "Height = (number of levels − 1) when height is counted in edges.",
              "Internal nodes: anything with at least one child. Leaves: degree 0.",
              "Two-child nodes: only count nodes that have both a left and a right child.",
              "Check with L = T₂ + 1 and L + T₁ + T₂ = n. If they fail, re-read the edges.",
            ],
          },
          {
            t: "table",
            head: ["Question on Fig 2(a)", "Answer", "How to see it"],
            rows: [
              ["i. Depth of the tree", "4", "Longest edge path K–G–J–Q–S or K–F–D–L (4 edges)."],
              ["ii. Total number of levels", "5", "Rows: K | F,G | D,I,J,R | L,M,O,P,Q | S."],
              ["iii. Internal nodes", "7", "K, F, G, D, I, J, Q."],
              ["iv. Nodes with exactly two children", "5", "K, F, G, D, I. J has only Q; Q has only S."],
              ["v. Root and leaves", "Root K; leaves L, M, O, P, R, S", "Leaves have no children. R sits on level 3 with none."],
              ["Extra: one-child nodes", "2", "J and Q."],
              ["Extra: total nodes", "13", "7 internal + 6 leaves = 13."],
            ],
            caption: "This is the full solution used later for Q2(a). Verify the letters against your own printed figure.",
          },
          {
            t: "note",
            variant: "exam",
            title: "Write the convention",
            text: "Start the answer with ‘taking the root at level 1 and measuring height in edges’. That one line protects you if the examiner uses a 0-based convention, and it makes every later number easy to justify.",
          },
        ],
      },
      {
        id: "trees-qa",
        title: "5. All likely tree questions",
        blocks: [
          {
            t: "qa",
            items: [
              {
                q: "Define a binary tree. Give one real-life example.",
                marks: 3,
                answer: [
                  "A binary tree is a rooted tree where every node has at most two children, called left and right.",
                  "Example: a knockout tournament bracket, where each match has at most two feeder matches.",
                  "Extra mark: a node may have 0, 1 or 2 children; the order of left and right is part of the structure.",
                ],
              },
              {
                q: "How many edges does a tree with 15 nodes have? If it is complete, find its height and number of levels.",
                marks: 5,
                answer: [
                  "Edges = n − 1 = 15 − 1 = 14.",
                  "Use height = ⌊log₂ n⌋ for a complete tree: ⌊log₂ 15⌋ = 3 edges.",
                  "Levels = height + 1 = 4 (root at level 1).",
                  "Check: 4 levels hold at most 2⁴ − 1 = 15 nodes, so the tree is exactly perfect.",
                ],
              },
              {
                q: "What is the maximum and minimum number of nodes in a binary tree of height h?",
                marks: 4,
                answer: [
                  "Maximum = 2^(h+1) − 1 when every level is full.",
                  "Minimum = h + 1, a single chain from root to deepest leaf.",
                  "For h = 4: maximum 31 nodes, minimum 5 nodes.",
                ],
              },
              {
                q: "A full binary tree has 20 leaves. How many nodes does it have?",
                marks: 3,
                answer: [
                  "In a full binary tree, L = T₂ + 1, so T₂ = 19.",
                  "There are no one-child nodes, so n = L + T₂ = 20 + 19 = 39.",
                  "Shortcut: n = 2L − 1 = 40 − 1 = 39.",
                ],
              },
              {
                q: "Can a tree have 8 edges and 8 vertices? Justify.",
                marks: 3,
                answer: [
                  "No. A tree on n vertices always has n − 1 edges.",
                  "8 vertices would require 7 edges; 8 edges would create a cycle or require a disconnected structure.",
                  "This is checked instantly by the edge formula.",
                ],
              },
              {
                q: "Reconstruct a binary tree from preorder and inorder: pre = 1 2 4 5 3 6; in = 4 2 5 1 6 3.",
                marks: 5,
                answer: [
                  "First preorder item 1 is the root. In inorder, 4 2 5 is left of 1 and 6 3 is right.",
                  "Left subtree preorder = 2 4 5, inorder = 4 2 5 → 2 is root, 4 left, 5 right.",
                  "Right subtree preorder = 3 6, inorder = 6 3 → 3 is root, 6 is its left child.",
                  "Final: root 1 with left 2(4,5) and right 3(6, left).",
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bst",
    unit: "Structures",
    title: "Binary Search Trees",
    kicker: "Insert, search, delete",
    priority: "Must-do",
    expectedMarks: "15 marks",
    hours: 2,
    summary:
      "A BST is not just a binary tree. The left-smaller/right-larger rule makes searching fast. Master insertion, the three deletion cases, and drawing the final tree.",
    examFocus: [
      "Build the BST for J, R, D, G, W, E, M, H, P",
      "Delete M and redraw using the successor rule",
      "State the BST property and complexity",
      "Use inorder to prove the tree is a valid BST",
    ],
    sections: [
      {
        id: "bst-rules",
        title: "1. The one rule that controls everything",
        blocks: [
          {
            t: "p",
            text: `A **Binary Search Tree (BST)** is a binary tree with the ordering rule: for every node, **every key in the left subtree is smaller**, and **every key in the right subtree is larger**. Duplicate keys are usually not allowed (or are fixed by a stated convention).`,
          },
          {
            t: "formula",
            text: "left subtree keys  <  node key  <  right subtree keys   (for every node, not just the parent)",
          },
          {
            t: "compare",
            head: ["Binary tree", "Binary search tree"],
            rows: [
              ["Any arrangement of at most two children.", "Must satisfy the left < root < right rule at every node."],
              ["No ordering is required.", "Inorder traversal gives sorted keys."],
              ["Search may need all nodes, O(n).", "Search is O(h), where h is the height."],
              ["Example: P with left R and right A is a valid binary tree, but not a BST.", "Example: the tree built from J, R, D, … is a BST."],
            ],
          },
          {
            t: "note",
            variant: "warn",
            title: "The check must include the whole subtree",
            text: "‘Left child < parent < right child’ is not enough. Each key must be inside a valid interval. The inorder traversal test — left, root, right gives increasing order — catches every violation.",
          },
        ],
      },
      {
        id: "bst-build",
        title: "2. Build the paper’s BST step by step",
        blocks: [
          {
            t: "p",
            text: `Insertion: compare with the current node. If the new letter is **smaller**, go left; if **larger**, go right. When the path is empty, put the new node there. Never move an existing node.`,
          },
          {
            t: "table",
            head: ["Step", "Insert", "Path of comparisons", "Placement"],
            rows: [
              ["1", "J", "—", "Root = J."],
              ["2", "R", "R > J → right of J", "Right child of J."],
              ["3", "D", "D < J → left of J", "Left child of J."],
              ["4", "G", "G < J, G > D", "Right child of D."],
              ["5", "W", "W > J, W > R", "Right child of R."],
              ["6", "E", "E < J, E > D, E < G", "Left child of G."],
              ["7", "M", "M < J, M > D, M > G", "Right child of G."],
              ["8", "H", "H < J, H > D, H > G, H < M", "Left child of M."],
              ["9", "P", "P < J, P > D, P > G, P > M", "Right child of M."],
            ],
            caption: "Alphabetical order used for comparison: D < E < G < H < J < M < P < R < W.",
          },
          { t: "diagram", name: "bstFinal", caption: "Final BST after inserting J, R, D, G, W, E, M, H, P. Inorder = D E G H J M P R W (sorted ✓)." },
          {
            t: "example",
            title: "Explain why the tree is a valid BST",
            q: "Find the final BST (T) for the given letters.",
            steps: [
              "Each insertion followed comparisons and was attached as a leaf; no existing order was changed.",
              "The left subtree of J contains D, G, E, M, H, P — all < J. The right contains R, W — all > J.",
              "Inside D: G is right and is > D. Inside G: E is left (<G), M is right (>G).",
              "Inorder gives D, E, G, H, J, M, P, R, W, which is increasing. Therefore it is a valid BST.",
            ],
            answer: "Root J; J→D(left), R(right); D→G(right); G→E(left), M(right); R→W(right); M→H(left), P(right).",
          },
        ],
      },
      {
        id: "bst-delete",
        title: "3. Delete M: the two-children case",
        blocks: [
          {
            t: "table",
            head: ["Case", "What you see", "What to do"],
            rows: [
              ["A. Leaf", "0 children", "Remove it and set the parent’s pointer to null."],
              ["B. One child", "Exactly one child", "Replace the node by its only child."],
              ["C. Two children", "Left and right exist", "Replace its key with the inorder successor (smallest key in the right subtree), then delete that successor."],
            ],
          },
          {
            t: "steps",
            title: "Deleting M from the final BST",
            items: [
              "M has two children: H (left) and P (right), so we are in case C.",
              "Find the inorder successor: go right to P, then as far left as possible. P has no left child, so the successor is P.",
              "Copy P into M’s position: the node becomes P.",
              "Delete the old P node (it was a leaf). H remains the left child of the new P.",
              "Check inorder again: D, E, G, H, J, P, R, W is increasing. BST rule preserved.",
            ],
          },
          { t: "diagram", name: "bstDeleted", caption: "After deleting M: P replaces M, and H stays P's left child. No other node changes." },
          {
            t: "diagram",
            name: "bstDeleteStages",
            caption: "Deletion in three visible stages: M has two children, P is the inorder successor (leftmost in the right subtree), P replaces M, and the old P leaf disappears. The inorder result must stay sorted.",
          },
          {
            t: "note",
            variant: "tip",
            title: "Which successor?",
            text: "Use the inorder successor for the method above. The inorder predecessor (largest in the left subtree, i.e. H) is also valid. State which one you use; both produce a correct BST. Do not do both.",
          },
          {
            t: "example",
            title: "Alternative deletion (predecessor)",
            q: "Delete M by using the inorder predecessor instead.",
            steps: [
              "M’s left subtree contains only H (H < M and H has no right child), so the inorder predecessor is H.",
              "Replace M by H, then attach M’s right subtree P as the right child of H.",
              "The new subtree is G → H, with P as H’s right child. The old H position disappears as a separate node.",
              "Inorder remains D, E, G, H, J, P, R, W — sorted. Both successor and predecessor answers are acceptable if the rule is named.",
            ],
            answer: "Successor method gives G→P (left H). Predecessor method gives G→H (right P). Use one; the successor method is the one used in the paper solution.",
          },
        ],
      },
      {
        id: "bst-qa",
        title: "4. Possible BST questions",
        blocks: [
          {
            t: "qa",
            items: [
              {
                q: "Define a BST and state its search algorithm.",
                marks: 4,
                answer: [
                  "A binary tree in which all keys in the left subtree of a node are smaller and all keys in the right subtree are larger.",
                  "Search: compare the target with the current node; go left if smaller, right if larger, stop if equal or null.",
                  "Worst-case time O(h); balanced h ≈ log₂ n, but a skewed BST can be O(n).",
                ],
              },
              {
                q: "Insert 50, 30, 70, 20, 40, 60, 80. Draw the tree and write its inorder traversal.",
                marks: 5,
                answer: [
                  "50 is root. 30 goes left, 70 goes right.",
                  "20 and 40 become children of 30; 60 and 80 become children of 70.",
                  "Inorder = 20, 30, 40, 50, 60, 70, 80.",
                  "The tree is perfect: height 2, levels 3, leaves 4.",
                ],
              },
              {
                q: "What are the three deletion cases in a BST?",
                marks: 4,
                answer: [
                  "Leaf: remove it directly.",
                  "One child: replace the node with its only child.",
                  "Two children: replace with the inorder successor or predecessor, then delete that replacement node.",
                ],
              },
              {
                q: "Find the minimum and maximum key in a BST.",
                marks: 3,
                answer: [
                  "Minimum: keep going left from the root until there is no left child.",
                  "Maximum: keep going right until there is no right child.",
                  "Both take O(h) time and need no extra storage.",
                ],
              },
              {
                q: "Delete 30 from the BST 50(30(20,40),70(60,80)).",
                marks: 4,
                answer: [
                  "30 has two children (20 and 40). Its inorder successor is 40.",
                  "Replace 30 by 40 and remove the old 40 node.",
                  "50’s left child becomes 40, with 20 as its left child.",
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "heaps",
    unit: "Structures",
    title: "Heaps & Heap Building",
    kicker: "Min heap and max heap",
    priority: "High",
    expectedMarks: "10–15 marks",
    hours: 2,
    summary:
      "A heap is a complete binary tree with a priority rule. It is stored in an array, so parent and child positions have fixed index formulas. Learn bottom-up heapify and you can rebuild any heap.",
    examFocus: [
      "Test the min-heap property on a given tree",
      "Rebuild the tree into a valid min heap",
      "Construct a max heap from a sequence",
      "Insert and delete the root (extract-min / extract-max)",
    ],
    sections: [
      {
        id: "heap-rules",
        title: "1. Heap property + array indexing",
        blocks: [
          {
            t: "p",
            text: `A **min heap** is a complete binary tree in which every parent is ≤ both of its children. A **max heap** is the same with ≥. The rule is local: each parent must beat its own children; it does not mean the whole tree is sorted.`,
          },
          {
            t: "formula",
            text: "If stored in an array with the root at index 1:\nparent(i) = ⌊i / 2⌋,  left(i) = 2i,  right(i) = 2i + 1.\nWith the root at index 0: parent(i) = ⌊(i−1)/2⌋, left = 2i + 1, right = 2i + 2.",
          },
          {
            t: "p",
            text: `The **shape rule is always complete**: fill level by level, left to right. This is why a heap can be stored in an array with no gaps and why the array index arithmetic works.`,
          },
          {
            t: "table",
            head: ["Operation", "Idea", "Cost"],
            rows: [
              ["Insert", "Place at the next array slot, then bubble up while it beats its parent.", "O(log n)"],
              ["Extract root", "Swap root with the last node, remove the last slot, then bubble the new root down.", "O(log n)"],
              ["Build heap", "Start at index ⌊n/2⌋ and sift down each node, moving backward to 1.", "O(n)"],
              ["Peek min/max", "Read the root.", "O(1)"],
            ],
          },
          {
            t: "diagram",
            name: "heapIndexMap",
            caption: "The heap’s completeness is what makes the array formulas possible. With the root at index 1, parent(i) = ⌊i/2⌋ and the children sit at 2i and 2i + 1. Node 3 has children 6 and 7 — visible in both the tree and the array.",
          },
          {
            t: "note",
            variant: "exam",
            title: "Answer format that earns marks",
            text: "For ‘is this a min heap?’ show one parent–child pair that fails, not just ‘no’. For a rebuild, show the array after each sift-down step. Draw the final tree and re-check every parent.",
          },
        ],
      },
      {
        id: "min-heap-rebuild",
        title: "2. The paper’s min-heap question",
        blocks: [
          { t: "diagram", name: "minHeapOriginal", caption: "Fig 6(a), redrawn from the scan. Root 77 is greater than its children 53 and 49, so the min-heap property is violated immediately." },
          {
            t: "p",
            text: `**Read the values from your own printed figure.** The scan is low-contrast; this solution uses the level-order reading **77, 53, 49, 45, 31, 76, 25, 10, 32, 58, 7, 17**. The method is identical if a number in your copy is different.`,
          },
          {
            t: "steps",
            title: "Bottom-up rebuild (Floyd’s method)",
            items: [
              "Write the array: [77, 53, 49, 45, 31, 76, 25, 10, 32, 58, 7, 17], n = 12.",
              "The last internal node is at ⌊12/2⌋ = 6. Start at index 6 and move backward to 1.",
              "i = 6 (76, child 17): swap → [77, 53, 49, 45, 31, 17, 25, 10, 32, 58, 7, 76].",
              "i = 5 (31, children 58 and 7): swap with 7 → [77, 53, 49, 45, 7, 17, 25, 10, 32, 58, 31, 76].",
              "i = 4 (45, children 10 and 32): swap with 10 → [77, 53, 49, 10, 7, 17, 25, 45, 32, 58, 31, 76].",
              "i = 3 (49, children 17 and 25): swap with 17 → [77, 53, 17, 10, 7, 49, 25, 45, 32, 58, 31, 76]. Check child 76: 49 < 76, so stop.",
              "i = 2 (53, children 10 and 7): swap with 7 → [77, 7, 17, 10, 53, 49, 25, 45, 32, 58, 31, 76]; then swap 53 with 31 → [77, 7, 17, 10, 31, 49, 25, 45, 32, 58, 53, 76].",
              "i = 1 (77, children 7 and 17): swap with 7 → [7, 77, 17, 10, 31, 49, 25, 45, 32, 58, 53, 76]; swap 77 with 10 → [7, 10, 17, 77, 31, 49, 25, 45, 32, 58, 53, 76]; swap 77 with 32 → [7, 10, 17, 32, 31, 49, 25, 45, 77, 58, 53, 76].",
              "Final check for every parent: 7≤10,17; 10≤32,31; 17≤49,25; 32≤45,77; 31≤58,53; 49≤76. All pass.",
            ],
          },
          {
            t: "formula",
            text: "Final min-heap array: 7, 10, 17, 32, 31, 49, 25, 45, 77, 58, 53, 76",
            caption: "Root 7; left 10, right 17. 10 has 32 and 31. 17 has 49 and 25. 32 has 45 and 77. 31 has 58 and 53. 49 has 76.",
          },
          { t: "diagram", name: "minHeapFinal", caption: "Final valid min heap. The shape is complete, and every parent is no greater than its children." },
        ],
      },
      {
        id: "max-heap-build",
        title: "3. Max heap from the Q1 postorder sequence",
        blocks: [
          {
            t: "p",
            text: `Q4(b) asks for a max heap from the **postorder traversal obtained in Q1(b)**. The postorder of our 10-node complete tree is **8, 9, 4, 10, 5, 2, 6, 7, 3, 1**. A traversal sequence is just a list: build a heap from it exactly like any array.`,
          },
          {
            t: "steps",
            title: "Build a max heap (bottom-up)",
            items: [
              "Array: [8, 9, 4, 10, 5, 2, 6, 7, 3, 1]. First internal node: ⌊10/2⌋ = 5.",
              "i = 5: node 5, child 1. Parent already larger → no swap.",
              "i = 4: node 10, children 7 and 3 → 10 is largest → no swap.",
              "i = 3: node 4, children 2 and 6 → swap with 6. Array → [8, 9, 6, 10, 5, 2, 4, 7, 3, 1].",
              "i = 2: node 9, children 10 and 5 → swap with 10. Array → [8, 10, 6, 9, 5, 2, 4, 7, 3, 1]. Sift 9 at index 4: children 7 and 3; 9 is larger → stop.",
              "i = 1: node 8, children 10 and 6 → swap with 10. Array → [10, 8, 6, 9, 5, 2, 4, 7, 3, 1]. Sift 8 at index 2: children 9 and 5 → swap with 9 → [10, 9, 6, 8, 5, 2, 4, 7, 3, 1]. Sift 8 at index 4: children 7 and 3; 8 is larger → stop.",
              "Every parent is now ≥ its children. The heap is valid.",
            ],
          },
          { t: "diagram", name: "maxHeap", caption: "Final max heap from the Q1(b) postorder list. Array = 10, 9, 6, 8, 5, 2, 4, 7, 3, 1." },
          {
            t: "note",
            variant: "prof",
            title: "Paper inconsistency — how to answer",
            text: "Question 4(b) refers to ‘the postorder traversal sequence obtained in Question 1(b)’. That is unusual but solvable: a list of values can always be heapified. If your Q1(b) traversal is different, use your own sequence and follow the same steps. Do not silently invent a new list. Mention that you are using your Q1(b) answer.",
          },
          {
            t: "example",
            title: "Insert 12 into the final max heap",
            q: "Show the array and tree after inserting 12 into 10, 9, 6, 8, 5, 2, 4, 7, 3, 1.",
            steps: [
              "Place 12 at the next slot, index 11: [10, 9, 6, 8, 5, 2, 4, 7, 3, 1, 12].",
              "Compare with parent at index 5: 12 > 5 → swap.",
              "Compare with parent at index 2: 12 > 9 → swap. Compare with root: 12 > 10 → swap.",
              "12 is now the root. Bubble-up is complete.",
            ],
            answer: "New max heap array: 12, 10, 6, 9, 5, 2, 4, 8, 3, 1, 7.",
          },
        ],
      },
      {
        id: "heaps-qa",
        title: "4. Possible heap questions",
        blocks: [
          {
            t: "qa",
            items: [
              {
                q: "Is a sorted array a heap?",
                marks: 2,
                answer: [
                  "An ascending sorted array is a valid min heap and a descending sorted array is a valid max heap.",
                  "The heap property only compares parent and child; it does not require the array to be sorted.",
                ],
              },
              {
                q: "Where are the minimum and maximum elements in a min heap?",
                marks: 3,
                answer: [
                  "Minimum is always at the root, index 1 (or 0).",
                  "Maximum has no fixed position; it must be somewhere among the leaves.",
                  "Leaves are indices ⌊n/2⌋ + 1 through n, so finding the max can cost O(n).",
                ],
              },
              {
                q: "Build a min heap from 25, 14, 16, 13, 10, 8, 12.",
                marks: 5,
                answer: [
                  "Start at index 3: 16 > 8, swap → [25, 14, 8, 13, 10, 16, 12].",
                  "Index 2: 14 > 10, swap → [25, 10, 8, 13, 14, 16, 12]; compare 14 with children 16? Already fine.",
                  "Index 1: 25 > 8, swap → [8, 10, 25, 13, 14, 16, 12]; 25 > 16? Yes, swap with the smaller child 16 → [8, 10, 16, 13, 14, 25, 12].",
                  "Final level order: 8, 10, 16, 13, 14, 25, 12. Check: 10<13,14; 16<25,12.",
                ],
              },
              {
                q: "Differentiate a heap from a BST.",
                marks: 4,
                answer: [
                  "A heap is always complete and orders only parent–child; a BST orders every node’s whole left and right subtree.",
                  "Heap searching is not efficient in general; BST search is O(h).",
                  "Heaps are used for priority queues and sorting; BSTs for ordered dictionaries.",
                  "The heap’s root is the global min/max; the BST’s minimum is the leftmost node.",
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];
