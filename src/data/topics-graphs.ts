import type { Topic } from "./types";

export const graphTopics: Topic[] = [
  {
    id: "graphs",
    unit: "Graphs",
    title: "Graph Fundamentals",
    kicker: "Definitions, degrees, Euler, Hamilton",
    priority: "Must-do",
    expectedMarks: "10–15 marks",
    hours: 3,
    summary:
      "Most graph marks are definition and recognition marks. Learn the graph family trees, the handshaking lemma, and the exact difference between Euler and Hamilton. Then K3,5 becomes easy.",
    examFocus: [
      "Graph, null graph, multigraph, simple graph, pseudograph",
      "In-degree and out-degree in a directed complete bipartite graph",
      "Euler path/circuit conditions and Hamilton path/circuit",
      "Isomorphism: show two graphs are or are not the same",
    ],
    sections: [
      {
        id: "graph-vocab",
        title: "1. The graph family, in plain words",
        blocks: [
          {
            t: "p",
            text: `A **graph** G = (V, E) is a set of vertices V and a set of edges E joining pairs of vertices. Think of cities as vertices and roads as edges. Unlike a tree, a graph may contain cycles and may be disconnected.`,
          },
          {
            t: "table",
            head: ["Graph", "Simple rule", "Tiny example"],
            rows: [
              ["Undirected graph", "Edges have no direction.", "A—B means you may travel both ways."],
              ["Directed graph / digraph", "Every edge has an arrow.", "A→B means one-way traffic."],
              ["Simple graph", "No loops and no repeated edge between the same two vertices.", "Maximum one road between any pair."],
              ["Multigraph", "Repeated edges between the same vertices are allowed; loops may or may not be.", "Two parallel flights between Dhaka and Dubai."],
              ["Pseudograph", "Both multiple edges and loops are allowed.", "A road that starts and ends in the same city."],
              ["Null graph", "No edges at all (Nₙ); usually n isolated vertices.", "n islands with no bridges."],
              ["Complete graph Kₙ", "Every pair of distinct vertices is joined by exactly one edge.", "4 people all shake hands."],
              ["Bipartite graph", "Vertices split into two parts; every edge crosses the cut.", "Students ↔ courses they take."],
              ["Complete bipartite Kₘ,ₙ", "Every vertex in part A joins every vertex in part B.", "3 customers × 5 products, all pairs allowed."],
              ["Regular graph", "Every vertex has the same degree.", "A triangle (2-regular)."],
              ["Weighted graph", "Every edge carries a number called a weight.", "Roads labelled with distances or costs."],
              ["Planar graph", "Can be drawn in the plane without crossing edges.", "A road map drawn flat with bridges handled separately."],
              ["Cycle graph Cₙ", "n vertices joined in one closed ring.", "A pentagon boundary (n = 5)."],
              ["Subgraph", "Choose some vertices and edges from a graph.", "A smaller road map inside the full map."],
              ["Connected graph", "A path exists between every pair of vertices.", "One single road network."],
            ],
          },
          {
            t: "note",
            variant: "warn",
            title: "Pseudograph ≠ multigraph",
            text: "Every pseudograph is a multigraph, but a multigraph may forbid loops. In this course, the safe definition is: pseudograph = multiple edges + loops allowed. Always write the loop condition in your definition.",
          },
          { t: "diagram", name: "treeVsGraph", caption: "A tree (left) is connected with no cycle. The graph on the right has a cycle and a disconnected vertex — still a graph, not a tree." },
        ],
      },
      {
        id: "degrees",
        title: "2. Degrees and the handshaking lemma",
        blocks: [
          {
            t: "p",
            text: `The **degree** deg(v) is the number of edge-ends touching v. For an undirected graph, a **loop adds 2** to the degree, because both ends of the loop are at the same vertex.`,
          },
          {
            t: "p",
            text: `For a directed graph, **in-degree** counts arrows entering a vertex and **out-degree** counts arrows leaving. A loop contributes 1 to each.`,
          },
          {
            t: "formula",
            text: "Handshaking Lemma: Σ deg(v) = 2|E|.\nIn a digraph: Σ in-deg(v) = Σ out-deg(v) = |E|.",
            caption: "Every undirected edge has two ends, so it is counted twice. Consequence: the number of odd-degree vertices is always even.",
          },
          {
            t: "steps",
            title: "Degree-counting method",
            items: [
              "Write each vertex and tick one mark per edge-end.",
              "Count loops twice (undirected) or count them once in each of in/out (directed).",
              "Add the marks to get Σ deg.",
              "Divide by 2 to get the number of edges. Compare with the picture — this detects a missed edge.",
            ],
          },
          {
            t: "example",
            title: "Degree check on K₃,₅",
            q: "For the complete bipartite graph with partitions of sizes 3 and 5, find the edges and the degree of every vertex.",
            steps: [
              "Complete bipartite means every vertex in the 3-side joins every vertex in the 5-side.",
              "Number of edges = 3 × 5 = 15.",
              "Each of the 3 vertices has degree 5 (one edge to each of the 5 on the other side).",
              "Each of the 5 vertices has degree 3 (one edge to each of the 3).",
              "Check sum of degrees: 3×5 + 5×3 = 30 = 2×15 ✓.",
            ],
            answer: "Edges = 15. Degrees: 5, 5, 5 on the small side; 3, 3, 3, 3, 3 on the large side.",
          },
          {
            t: "example",
            title: "Can a graph have these degrees?",
            q: "Is there a simple graph with degree sequence 4, 4, 3, 2, 1?",
            steps: [
              "Handshake test: the sum is 14, which is even, so the parity condition passes.",
              "A simple graph on 5 vertices has maximum degree 4, so two vertices of degree 4 must each be joined to every other vertex.",
              "The other three vertices therefore each receive at least 2 edges already, so their degrees cannot include 1.",
              "By Havel–Hakimi: after removing the first 4, the residual sequence is 3,2,1,0; removing the next 3 gives a negative degree. It fails.",
              "Therefore no simple graph has this exact sequence. (A multigraph might.)",
            ],
            answer: "No. The sum is even, but Havel–Hakimi fails; two degree-4 vertices would both need to connect to every vertex, forcing the others to have degree at least 2.",
          },
        ],
      },
      {
        id: "paths-euler-hamilton",
        title: "3. Paths, circuits, Euler and Hamilton",
        blocks: [
          {
            t: "table",
            head: ["Word", "What may repeat?", "Endpoints"],
            rows: [
              ["Walk", "Vertices and edges may repeat", "Any start, any end"],
              ["Trail", "Edges may not repeat (vertices can)", "Any start, any end"],
              ["Path", "No vertex may repeat (so no edge can repeat either)", "Any two distinct endpoints"],
              ["Closed walk / closed trail", "Starts and ends at the same vertex", "Same vertex"],
              ["Circuit", "A closed trail: no repeated edge", "Same vertex"],
              ["Cycle", "A closed path with ≥ 3 distinct vertices", "Same vertex"],
            ],
          },
          {
            t: "formula",
            text: "Euler PATH: uses every EDGE exactly once. Conditions: at most one connected component with edges, and exactly 0 or 2 odd-degree vertices.\nEuler CIRCUIT: uses every edge once and returns. Condition: every vertex has even degree (and the non-isolated part is connected).",
            caption: "Odd vertices are the ‘doors’ of your drawing. Two odd vertices = start at one and finish at the other. Zero odd vertices = finish where you started.",
          },
          {
            t: "formula",
            text: "Hamilton PATH: visits every VERTEX exactly once.\nHamilton CIRCUIT: visits every vertex once and returns to the start.\nDirac sufficient test: if n ≥ 3 and every degree ≥ n/2, a Hamilton circuit exists.",
            caption: "Hamilton has no simple iff degree rule. Dirac/Ore are sufficient, not necessary; a graph can be Hamiltonian without passing them.",
          },
          { t: "diagram", name: "euler", caption: "Every vertex here has even degree, so an Euler circuit exists. A Hamiltonian cycle also exists in this example — but that is not always true." },
          { t: "diagram", name: "hamilton", caption: "K₄ has a Hamiltonian cycle 1–2–3–4–1, but all four vertices have degree 3 (odd), so it has no Euler circuit. This shows why the two properties are independent." },
          {
            t: "compare",
            head: ["Euler", "Hamilton"],
            rows: [
              ["Visits every edge exactly once.", "Visits every vertex exactly once."],
              ["Degree conditions give a complete test.", "No simple iff degree test; Dirac/Ore only guarantee."],
              ["Shortest route for a postman / street sweeper.", "Shortest tour for a delivery person visiting stops."],
              ["A connected graph where all degrees are even has an Euler circuit.", "All cycle graphs Cₙ are Hamiltonian; a star is not."],
            ],
          },
          {
            t: "note",
            variant: "tip",
            title: "Cₙ is a safe positive example",
            text: "For every cycle graph Cₙ with n ≥ 3, each vertex has degree 2. So Cₙ always has an Euler circuit, and it always has a Hamiltonian cycle. Use it when a question asks for one graph with both properties.",
          },
          {
            t: "note",
            variant: "exam",
            title: "How to answer an Euler/Hamilton identification",
            text: "State the degrees first. If 0 or 2 odd → name the Euler path/circuit and say where to start. If more than 2 odd → say Euler is impossible and justify with the parity theorem. For Hamilton, either exhibit the sequence (proof it exists) or give a structural obstruction (a cut vertex or a vertex of degree 1 forcing a repeat).",
          },
        ],
      },
      {
        id: "bipartite-paper",
        title: "4. Complete bipartite graph: the compulsory Q5 topic",
        blocks: [
          {
            t: "diagram",
            name: "bipartite",
            caption: "K₃,₅: every one of the 3 vertices is joined to all 5 on the other side. Then orient every edge from the larger side (5) to the smaller side (3).",
          },
          {
            t: "p",
            text: `**Construction:** draw two columns, 3 vertices in one and 5 in the other. Join every vertex on the left to every vertex on the right. This uses 3 × 5 = 15 edges and is named K₃,₅.`,
          },
          {
            t: "table",
            head: ["Vertex group", "Original degree", "Out-degree after directing 5 → 3", "In-degree after directing"],
            rows: [
              ["3 vertices (smaller partition)", "5 each", "0 (no arrow leaves them)", "5 each"],
              ["5 vertices (larger partition)", "3 each", "3 each", "0 (no arrow enters them)"],
            ],
            caption: "Σ out = 3×0 + 5×3 = 15; Σ in = 3×5 + 5×0 = 15. Both equal the edge count, as they must.",
          },
          {
            t: "example",
            title: "Full Q5(a) answer",
            q: "Construct a complete bipartite graph with partitions of 3 and 5 vertices. Determine the in-degree and out-degree of each vertex if the graph is directed from the larger to the smaller partition.",
            steps: [
              "Take A = {a₁, a₂, a₃} and B = {b₁, …, b₅}.",
              "Draw all 15 edges aᵢ—bⱼ.",
              "Replace every edge by the arrow bⱼ → aᵢ, because the larger partition is the tail.",
              "For each aᵢ: out-degree 0, in-degree 5. For each bⱼ: out-degree 3, in-degree 0.",
              "Check: total out = 5 vertices × 3 = 15 = total in = 3 vertices × 5. The directed graph is acyclic; a topological order puts the 5-side first.",
            ],
            answer: "K₃,₅ has 15 edges. Arrows largest → smallest: b-vertices (5 of them) have out-degree 3, in-degree 0; a-vertices (3 of them) have out-degree 0, in-degree 5.",
          },
        ],
      },
      {
        id: "isomorphism",
        title: "5. Isomorphism without panic",
        blocks: [
          {
            t: "p",
            text: `Two graphs are **isomorphic** if one can be renamed into the other while keeping the same edge connections. Same structure, different drawing or labels. You need a one-to-one correspondence between vertices that preserves adjacency (and non-adjacency).`,
          },
          {
            t: "steps",
            title: "Checklist to prove or disprove isomorphism",
            items: [
              "Count vertices and edges. If different, they cannot be isomorphic.",
              "Compare degree sequences (sorted). Different sequence → not isomorphic.",
              "Compare connectedness, number of components, and existence of cycles of each length.",
              "Find a mapping and verify every edge. If you claim isomorphism, show the mapping.",
              "If two vertices of the same degree are not symmetric in one graph but are in the other, use that structural witness to disprove.",
            ],
          },
          {
            t: "example",
            title: "Two 6-vertex graphs",
            q: "Are C₆ (a 6-cycle) and two disjoint triangles 2C₃ isomorphic?",
            steps: [
              "Both have 6 vertices and 6 edges.",
              "Both are 2-regular, so the degree sequences are identical: 2,2,2,2,2,2.",
              "C₆ is connected; 2C₃ is disconnected. Connectedness is preserved by isomorphism.",
              "Different number of components → not isomorphic.",
            ],
            answer: "No. The degree sequence alone is a weak test here; connectedness separates them.",
          },
          {
            t: "note",
            variant: "tip",
            title: "Necessary vs sufficient",
            text: "Equal degree sequences are usually not enough to prove isomorphism; they are only filters. The proof needs an explicit vertex mapping (or a theorem). For a negative answer, one preserved property that differs is enough.",
          },
        ],
      },
      {
        id: "graphs-qa",
        title: "6. Possible graph questions",
        blocks: [
          {
            t: "qa",
            items: [
              {
                q: "Define simple graph, multigraph, pseudograph and null graph.",
                marks: 6,
                answer: [
                  "Simple graph: no loops, no multiple edges.",
                  "Multigraph: multiple edges allowed (loops as the course defines).",
                  "Pseudograph: both loops and multiple edges allowed.",
                  "Null graph: no edges, usually n isolated vertices.",
                ],
              },
              {
                q: "Can a graph have exactly 5 vertices of odd degree?",
                marks: 2,
                answer: [
                  "No. The handshaking lemma says Σ deg = 2|E|, which is even.",
                  "Odd-degree vertices occur in pairs, so their count must be even.",
                ],
              },
              {
                q: "What is the difference between a walk, a trail and a path?",
                marks: 3,
                answer: [
                  "Walk: may repeat vertices and edges.",
                  "Trail: no repeated edge; vertices may repeat.",
                  "Path: no repeated vertex (so no repeated edge).",
                ],
              },
              {
                q: "Draw K₃,₃ and find its degrees and edges.",
                marks: 4,
                answer: [
                  "Two sets of 3, all cross edges: 3 × 3 = 9 edges.",
                  "Every vertex has degree 3.",
                  "It is 3-regular and bipartite. It contains a Hamilton cycle but no Euler circuit? Check: all degrees 3 (odd), with 6 odd vertices → no Euler circuit.",
                ],
              },
              {
                q: "Why is K₅ non-planar?",
                marks: 4,
                answer: [
                  "K₅ has n = 5 and |E| = 10; a simple planar graph with n ≥ 3 needs |E| ≤ 3n − 6 = 9.",
                  "10 > 9, so K₅ cannot be drawn without crossings.",
                  "Kuratowski’s theorem gives the same conclusion: it contains K₅ as a subdivision.",
                ],
              },
              {
                q: "Show that a tree with 9 vertices has a Hamiltonian path only if it is a path graph.",
                marks: 4,
                answer: [
                  "A Hamiltonian path in a tree cannot skip a vertex: it would have to revisit a vertex to branch, because there is no alternate route.",
                  "If any vertex has degree ≥ 3, the three branches would require revisiting that vertex.",
                  "Thus the tree must have maximum degree ≤ 2, i.e. it is a path.",
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "algorithms",
    unit: "Graphs",
    title: "Kruskal, Prim, DFS & BFS",
    kicker: "The guaranteed algorithm question",
    priority: "Must-do",
    expectedMarks: "15–25 marks",
    hours: 3,
    summary:
      "Kruskal and DFS appeared in the previous paper; Prim and BFS are the obvious next pattern. Every answer should show the sorted candidate edges or the stack/queue — not just the final tree.",
    examFocus: [
      "Kruskal MST with a union-find style cycle check and total cost",
      "DFS visit order from a stated start vertex",
      "Prim MST and comparison with Kruskal",
      "BFS order and traversal tree",
    ],
    sections: [
      {
        id: "kruskal",
        title: "1. Kruskal’s algorithm (edge-first)",
        blocks: [
          {
            t: "p",
            text: `Goal: connect all n vertices with the cheapest total edge weight, using exactly n − 1 edges. Kruskal looks at the cheapest edge in the whole graph and keeps it unless it would close a cycle. This is a **greedy** algorithm, and greedy is proved optimal for MSTs.`,
          },
          {
            t: "steps",
            title: "The five-step template",
            items: [
              "List every edge with its weight, sorted from smallest to largest.",
              "Start with an empty forest: every vertex is its own set.",
              "Take the next cheapest edge.",
              "If its endpoints are in different sets, keep it and merge the sets. If they are already in the same set, the edge would create a cycle — discard it.",
              "Stop after n − 1 edges have been accepted. Add the weights. Draw the final tree.",
            ],
          },
          {
            t: "note",
            variant: "prof",
            title: "Figure 8(a) transcription warning",
            text: "The photographed graph has low-contrast labels. This solution uses the best reading: 7–6 (1), 6–5 (2), 2–8 (2), 1–9 (4), 3–8 (4), 1–2 (6), 8–6 (6), 2–3 (7), 8–7 (7), 9–7 (8), 3–4 (9), 4–5 (10), 2–7 (11), 3–5 (14). Check two labels against the issued figure before memorising the cost. The steps and the sorting method are what the examiner awards.",
          },
          { t: "diagram", name: "kruskal", caption: "Fig 8(a) redrawn with 9 vertices. Kruskal works from the cheapest edge upward." },
          {
            t: "diagram",
            name: "kruskal",
            caption: "Read the weights off this redrawn Fig 8(a). Kruskal scans from the cheapest edge upward; the next diagram shows which eight edges survive.",
          },
          {
            t: "table",
            head: ["Order", "Edge", "Weight", "End sets / check", "Decision"],
            rows: [
              ["1", "6–7", "1", "different", "KEEP"],
              ["2", "5–6", "2", "different", "KEEP"],
              ["3", "2–8", "2", "different", "KEEP"],
              ["4", "1–9", "4", "different", "KEEP"],
              ["5", "3–8", "4", "different", "KEEP"],
              ["6", "1–2", "6", "{1,9} and {2,8,3}", "KEEP"],
              ["7", "6–8", "6", "{5,6,7} and {1,2,3,8,9}", "KEEP — merges the two components"],
              ["8", "2–3", "7", "same component", "REJECT (cycle)"],
              ["9", "7–8", "7", "same component", "REJECT (cycle)"],
              ["10", "7–9", "8", "same component", "REJECT (cycle)"],
              ["11", "3–4", "9", "different", "KEEP — 8th edge"],
              ["12", "4–5", "10", "same component", "STOP / reject"],
              ["13", "2–7", "11", "same component", "REJECT"],
              ["14", "3–5", "14", "same component", "REJECT"],
            ],
          },
          {
            t: "formula",
            text: "MST edges: (7,6), (6,5), (2,8), (1,9), (3,8), (1,2), (8,6), (3,4)\nTotal cost = 1 + 2 + 2 + 4 + 4 + 6 + 6 + 9 = 34.",
            caption: "9 vertices → exactly 8 edges. That count is the quickest final check. If a change in one printed label drops the 8–6 edge, the next cheapest safe edge may be 8–7 (7), giving a different cost — follow the printed graph.",
          },
          { t: "diagram", name: "mst", caption: "One valid MST drawing for the transcribed weights. Redraw it with your own selected edges; there can be more than one MST of the same cost." },
          {
            t: "note",
            variant: "exam",
            title: "Write the rejections too",
            text: "Most students lose half the marks by listing only the accepted edges. The examiner wants to see the cycle check. A compact table with ‘rejected because both endpoints are in the same component’ is enough.",
          },
        ],
      },
      {
        id: "prim",
        title: "2. Prim’s algorithm (vertex-growing)",
        blocks: [
          {
            t: "p",
            text: `Prim starts from one vertex and grows a tree. At every step, choose the **cheapest edge that leaves the current tree** and reaches a new vertex. Never choose an edge whose two endpoints are already inside the tree.`,
          },
          {
            t: "steps",
            title: "Prim in five lines",
            items: [
              "Choose a start vertex; put it in the tree.",
              "List all edges from the tree to vertices outside it.",
              "Pick the minimum weight; add that edge and its new vertex.",
              "Repeat until all vertices are in the tree.",
              "Add the chosen weights; compare with the Kruskal cost as a check.",
            ],
          },
          {
            t: "example",
            title: "Prim on Figure 8(b) (the DFS graph)",
            q: "Using Prim from vertex 1, find an MST of the weighted graph with edges 1–2 (4), 1–3 (5), 2–4 (2), 4–3 (6), 4–5 (3), 3–5 (1).",
            steps: [
              "Tree = {1}. Cut edges: 1–2 (4), 1–3 (5). Pick 1–2 (4).",
              "Tree = {1,2}. Cut edges: 1–3 (5), 2–4 (2). Pick 2–4 (2).",
              "Tree = {1,2,4}. Cut edges: 1–3 (5), 4–3 (6), 4–5 (3). Pick 4–5 (3).",
              "Tree = {1,2,4,5}. Cut edges: 5–3 (1), 4–3 (6), 1–3 (5). Pick 5–3 (1).",
              "All 5 vertices are included, with 4 edges. This is the minimum spanning tree.",
            ],
            answer: "Edges {1–2, 2–4, 4–5, 5–3}; total = 4 + 2 + 3 + 1 = 10. Kruskal gives the same cost, so the result is consistent.",
          },
          {
            t: "compare",
            head: ["Kruskal", "Prim"],
            rows: [
              ["Global: sort all edges, then pick the cheapest safe one.", "Local: pick the cheapest edge leaving the current tree."],
              ["Uses a disjoint-set (union–find) structure.", "Uses a priority queue / edge list with a ‘visited’ set."],
              ["Often better for sparse graphs.", "Often better for dense graphs."],
              ["Can produce different MSTs when weights tie.", "Can produce different MSTs when weights tie."],
              ["Both are greedy; both give a minimum total weight.", "The total MST cost is always the same."],
            ],
          },
        ],
      },
      {
        id: "dfs-bfs",
        title: "3. DFS and BFS: order is not guesswork",
        blocks: [
          {
            t: "p",
            text: `**DFS** goes as deep as possible before backing up. **BFS** uses a queue and visits all neighbours at distance 1, then distance 2, and so on. If neighbours can be chosen in any order, state your convention (for example, “in increasing vertex label”).`,
          },
          {
            t: "steps",
            title: "DFS on Figure 8(b) from vertex 1",
            items: [
              "Adjacency lists (ascending): 1 → 2,3; 2 → 1,4; 3 → 1,4,5; 4 → 2,3,5; 5 → 3,4.",
              "Visit 1. Its smallest unvisited neighbour is 2 → visit 2.",
              "From 2, unvisited neighbours: 4 → visit 4.",
              "From 4, unvisited neighbours: 3 and 5. Choose the smaller label 3 → visit 3.",
              "From 3, unvisited neighbours: 5 → visit 5. From 5, all neighbours are visited; backtrack — every vertex is done.",
            ],
          },
          {
            t: "formula",
            text: "DFS order (ascending neighbour rule): 1 → 2 → 4 → 3 → 5\nDFS tree edges: (1,2), (2,4), (4,3), (3,5).\nAlternative convention (visit 5 before 3 at vertex 4): 1 → 2 → 4 → 5 → 3 — full credit if you state the rule.",
          },
          {
            t: "steps",
            title: "BFS from vertex 1 on the same graph",
            items: [
              "Queue: [1]. Visit 1, enqueue neighbours 2, 3 → queue [2,3].",
              "Dequeue 2; enqueue its unvisited neighbour 4 → [3,4].",
              "Dequeue 3; neighbour 5 is unvisited → [4,5].",
              "Dequeue 4; its neighbours 2,3,5 are already visited.",
              "Dequeue 5; done.",
            ],
          },
          {
            t: "formula",
            text: "BFS order = 1, 2, 3, 4, 5. BFS tree parent edges: 1–2, 1–3, 2–4, 3–5.",
          },
          {
            t: "note",
            variant: "warn",
            title: "The number-one DFS mistake",
            text: "Do not sort the visited list at the end. The first time a vertex is seen is its visit time. Write the stack and pop trace if you are unsure. For DFS, push neighbours in reverse order if you want the smallest one popped first.",
          },
        ],
      },
      {
        id: "algo-qa",
        title: "4. Possible algorithm questions",
        blocks: [
          {
            t: "qa",
            items: [
              {
                q: "Why does Kruskal stop after n − 1 edges?",
                marks: 3,
                answer: [
                  "A spanning tree on n vertices has exactly n − 1 edges.",
                  "Each accepted edge reduces the number of components by 1.",
                  "Once n − 1 edges are accepted, all vertices are connected and the forest is a tree.",
                ],
              },
              {
                q: "Do Kruskal and Prim always give the same spanning tree?",
                marks: 3,
                answer: [
                  "The total cost is always the same (both are minimum).",
                  "The actual edge set can differ when there are equal weights.",
                  "Example: a triangle with all weights 1 has three different MSTs, each with two edges.",
                ],
              },
              {
                q: "Find BFS and DFS order from A in a graph A–B, A–C, B–D, C–D, D–E.",
                marks: 5,
                answer: [
                  "Adjacency ascending: A: B,C; B: A,D; C: A,D; D: B,C,E; E: D.",
                  "BFS: A, B, C, D, E (level 0, level 1, level 2, level 3).",
                  "DFS (ascending): A, B, D, C, E.",
                  "Both traversals visit every connected vertex; only the order and the associated tree differ.",
                ],
              },
              {
                q: "What is the complexity of Kruskal’s algorithm?",
                marks: 2,
                answer: [
                  "Sorting edges takes O(E log E).",
                  "The disjoint-set operations take near O(E α(V)). Overall O(E log E) (or O(E log V)).",
                  "Space O(V + E) for the edge list and sets.",
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];
