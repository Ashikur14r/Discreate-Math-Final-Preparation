import type { ReactNode } from "react";
import type { DiagramName } from "../data/types";

const INK = "#1f4438";
const LINE = "#93a99a";
const MUTED = "#5f7267";
const INK_SOFT = "#33453a";
const GOLD = "#c4973c";
const CREAM = "#fffcf6";
const SAGE = "#e8efdf";
const GOLD_SOFT = "#f4e8ca";
const CLAY = "#a34a2d";
const CLAY_SOFT = "#f5dfd4";
const SAGE_SOFT = "#eef4e6";
const GRID_LINE = "#d8dfcc";

function Node({
  x,
  y,
  label,
  fill = CREAM,
  r = 16,
  strong = false,
  fontSize = 11,
}: {
  x: number;
  y: number;
  label: string;
  fill?: string;
  r?: number;
  strong?: boolean;
  fontSize?: number;
}) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={fill} stroke={strong ? GOLD : INK} strokeWidth={strong ? 2 : 1.4} />
      <text
        x={x}
        y={y + fontSize / 3.2}
        textAnchor="middle"
        fill={INK}
        fontSize={fontSize}
        fontWeight={strong ? 700 : 600}
        fontFamily="Manrope, system-ui, sans-serif"
      >
        {label}
      </text>
    </g>
  );
}

function Edge({
  x1,
  y1,
  x2,
  y2,
  weight,
  stroke = "#b7c7bb",
  width = 1.5,
  dashed = false,
  dx = 0,
  dy = -4,
  arrow = false,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  weight?: string | number;
  stroke?: string;
  width?: number;
  dashed?: boolean;
  dx?: number;
  dy?: number;
  arrow?: boolean;
}) {
  return (
    <g>
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={stroke}
        strokeWidth={width}
        strokeDasharray={dashed ? "4 4" : undefined}
        markerEnd={arrow ? "url(#dm-arrow)" : undefined}
      />
      {weight !== undefined && (
        <text
          x={(x1 + x2) / 2 + dx}
          y={(y1 + y2) / 2 + dy}
          textAnchor="middle"
          fontSize="9.5"
          fontWeight="700"
          fontFamily="IBM Plex Mono, monospace"
          fill={MUTED}
          stroke={CREAM}
          strokeWidth="4"
          paintOrder="stroke"
        >
          {weight}
        </text>
      )}
    </g>
  );
}

function Frame({ children, title, viewBox = "0 0 560 360" }: { children: ReactNode; title: string; viewBox?: string }) {
  return (
    <div className="rounded-xl border border-line-soft bg-[#fbf8f0] px-2 py-3 sm:px-4">
      <svg viewBox={viewBox} className="h-auto w-full" role="img" aria-label={title}>
        <title>{title}</title>
        <defs>
          <marker id="dm-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill={INK} />
          </marker>
        </defs>
        {children}
      </svg>
    </div>
  );
}

function Complete10() {
  const nodes: [number, number, string][] = [
    [255, 30, "1"],
    [170, 100, "2"],
    [360, 100, "3"],
    [100, 175, "4"],
    [240, 175, "5"],
    [315, 175, "6"],
    [425, 175, "7"],
    [60, 250, "8"],
    [140, 250, "9"],
    [205, 250, "10"],
  ];
  const edges: [number, number][] = [
    [0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6], [3, 7], [3, 8], [4, 9],
  ];
  return (
    <Frame title="Complete binary tree with 10 nodes" viewBox="0 0 490 285">
      {edges.map(([a, b], i) => (
        <Edge key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke={LINE} />
      ))}
      {nodes.map(([x, y, label]) => (
        <Node key={label} x={x} y={y} label={label} fill={label === "10" ? GOLD_SOFT : CREAM} />
      ))}
      <text x="245" y="278" textAnchor="middle" fontSize="9" fill={MUTED} fontFamily="Manrope, sans-serif" letterSpacing=".12em">
        HEIGHT 3 · LEVELS 4 · LAST LEVEL LEFT-PACKED
      </text>
    </Frame>
  );
}

function Complete15() {
  const levels = [
    [[280, 26]],
    [[150, 92], [410, 92]],
    [[85, 158], [225, 158], [345, 158], [475, 158]],
    [[55, 230], [115, 230], [195, 230], [255, 230], [315, 230], [375, 230], [435, 230], [505, 230]],
  ];
  const nodes: [number, number, string][] = [];
  let n = 1;
  levels.forEach((row) => row.forEach(([x, y]) => nodes.push([x, y, String(n++)])));
  const edges: [number, number][] = [];
  let child = 1;
  for (let i = 0; i < 7; i++) {
    edges.push([i, child++], [i, child++]);
  }
  return (
    <Frame title="Perfect binary tree with 15 nodes and four levels" viewBox="0 0 560 262">
      {edges.map(([a, b], i) => (
        <Edge key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke={LINE} />
      ))}
      {nodes.map(([x, y, label]) => (
        <Node key={label} x={x} y={y} label={label} r={13} fontSize={9.5} />
      ))}
    </Frame>
  );
}

function PaperTree() {
  const pos: Record<string, [number, number]> = {
    K: [310, 28], F: [200, 95], G: [430, 95], D: [115, 165], I: [250, 165], J: [370, 165], R: [510, 165],
    L: [70, 238], M: [150, 238], O: [220, 238], P: [300, 238], Q: [365, 238], S: [365, 310],
  };
  const edges: [string, string][] = [
    ["K", "F"], ["K", "G"], ["F", "D"], ["F", "I"], ["G", "J"], ["G", "R"],
    ["D", "L"], ["D", "M"], ["I", "O"], ["I", "P"], ["J", "Q"], ["Q", "S"],
  ];
  return (
    <Frame title="Tree in question 2(a) with 13 nodes" viewBox="0 0 580 355">
      {edges.map(([a, b], i) => (
        <Edge key={i} x1={pos[a][0]} y1={pos[a][1]} x2={pos[b][0]} y2={pos[b][1]} stroke={LINE} />
      ))}
      {Object.entries(pos).map(([label, [x, y]]) => (
        <Node key={label} x={x} y={y} label={label} fill={label === "S" ? GOLD_SOFT : CREAM} />
      ))}
      <text x="290" y="347" textAnchor="middle" fontSize="9" fill={MUTED} fontFamily="Manrope, sans-serif" letterSpacing=".1em">
        13 NODES · DEEPEST PATH K–G–J–Q–S
      </text>
    </Frame>
  );
}

function BST({ deleted = false }: { deleted?: boolean }) {
  const pos: Record<string, [number, number]> = deleted
    ? { J: [270, 30], D: [130, 108], R: [400, 108], G: [210, 186], W: [470, 186], E: [145, 264], P: [270, 264], H: [220, 340] }
    : { J: [270, 30], D: [130, 108], R: [400, 108], G: [210, 186], W: [470, 186], E: [145, 264], M: [270, 264], H: [225, 340], P: [315, 340] };
  const edges: [string, string][] = deleted
    ? [["J", "D"], ["J", "R"], ["D", "G"], ["R", "W"], ["G", "E"], ["G", "P"], ["P", "H"]]
    : [["J", "D"], ["J", "R"], ["D", "G"], ["R", "W"], ["G", "E"], ["G", "M"], ["M", "H"], ["M", "P"]];
  return (
    <Frame
      title={deleted ? "BST after deleting M, P replaces M" : "BST for J R D G W E M H P"}
      viewBox="0 0 540 372"
    >
      {edges.map(([a, b], i) => (
        <Edge key={i} x1={pos[a][0]} y1={pos[a][1]} x2={pos[b][0]} y2={pos[b][1]} stroke={LINE} />
      ))}
      {Object.entries(pos).map(([label, [x, y]]) => (
        <Node key={label} x={x} y={y} label={label} fill={deleted && (label === "P" || label === "H") ? GOLD_SOFT : CREAM} strong={deleted && label === "P"} />
      ))}
      <text x="270" y="368" textAnchor="middle" fontSize="9" fill={MUTED} fontFamily="Manrope, sans-serif" letterSpacing=".1em">
        {deleted ? "M DELETED · INORDER SUCCESSOR P TAKES ITS PLACE" : "INORDER: D E G H J M P R W"}
      </text>
    </Frame>
  );
}

function HeapDiagram({ values, max = false, title }: { values: string[]; max?: boolean; title: string }) {
  const n = values.length;
  const depth = Math.floor(Math.log2(n));
  const width = 580;
  const height = 70 + depth * 74;
  const positions: [number, number][] = values.map((_, i) => {
    const level = Math.floor(Math.log2(i + 1));
    const indexInLevel = i - (2 ** level - 1);
    const count = Math.min(2 ** level, n - (2 ** level - 1));
    const gap = width / (count + 1);
    return [gap * (indexInLevel + 1), 36 + level * 74];
  });
  return (
    <Frame title={title} viewBox={`0 0 ${width} ${height}`}>
      {values.map((_, i) => {
        if (i === 0) return null;
        const parent = Math.floor((i - 1) / 2);
        return <Edge key={i} x1={positions[parent][0]} y1={positions[parent][1]} x2={positions[i][0]} y2={positions[i][1]} stroke={LINE} />;
      })}
      {values.map((v, i) => (
        <Node key={`${v}-${i}`} x={positions[i][0]} y={positions[i][1]} label={v} r={16} fontSize={10.5} fill={i === 0 ? (max ? GOLD_SOFT : SAGE) : CREAM} />
      ))}
    </Frame>
  );
}

function pairGraph(showMst: boolean) {
  const pos: Record<string, [number, number]> = {
    "1": [125, 45], "2": [310, 45], "3": [495, 45], "9": [40, 155], "8": [310, 165],
    "4": [595, 155], "7": [150, 280], "6": [310, 290], "5": [485, 280],
  };
  const edges: [string, string, number][] = [
    ["1", "2", 6], ["2", "3", 7], ["1", "9", 4], ["9", "7", 8], ["2", "7", 11],
    ["2", "8", 2], ["8", "7", 7], ["8", "6", 6], ["8", "3", 4], ["3", "4", 9],
    ["4", "5", 10], ["3", "5", 14], ["7", "6", 1], ["6", "5", 2],
  ];
  const mst = new Set(["7-6", "6-5", "2-8", "1-9", "3-8", "1-2", "8-6", "3-4"]);
  return (
    <Frame title={showMst ? "Minimum spanning tree for figure 8(a)" : "Weighted graph from figure 8(a)"} viewBox="0 0 640 335">
      {edges.map(([a, b, w]) => {
        const chosen = mst.has(`${a}-${b}`) || mst.has(`${b}-${a}`);
        return (
          <Edge
            key={`${a}-${b}`}
            x1={pos[a][0]}
            y1={pos[a][1]}
            x2={pos[b][0]}
            y2={pos[b][1]}
            weight={w}
            stroke={showMst ? (chosen ? INK : "#cfdacd") : "#b7c7bb"}
            width={showMst ? (chosen ? 2.8 : 1) : 1.5}
            dashed={showMst && !chosen}
            dx={a === "2" && b === "8" ? 13 : 0}
            dy={a === "2" && b === "8" ? 3 : -5}
          />
        );
      })}
      {Object.entries(pos).map(([label, [x, y]]) => (
        <Node key={label} x={x} y={y} label={label} fill={showMst ? SAGE : CREAM} />
      ))}
      {showMst && (
        <text x="320" y="328" textAnchor="middle" fontSize="9.5" fill={MUTED} fontFamily="Manrope, sans-serif" letterSpacing=".1em">
          SELECTED EDGES · TOTAL COST 34 (ON TRANSCRIBED WEIGHTS)
        </text>
      )}
    </Frame>
  );
}

function DFSGraph() {
  const pos: Record<string, [number, number]> = { "1": [220, 38], "2": [85, 145], "3": [355, 145], "4": [105, 270], "5": [330, 270] };
  const edges: [string, string, number][] = [["1", "2", 4], ["1", "3", 5], ["2", "4", 2], ["4", "3", 6], ["3", "5", 1], ["4", "5", 3]];
  return (
    <Frame title="Graph from figure 8(b)" viewBox="0 0 440 305">
      {edges.map(([a, b, w]) => (
        <Edge key={`${a}${b}`} x1={pos[a][0]} y1={pos[a][1]} x2={pos[b][0]} y2={pos[b][1]} weight={w} stroke="#b7c7bb" />
      ))}
      {Object.entries(pos).map(([label, [x, y]]) => (
        <Node key={label} x={x} y={y} label={label} />
      ))}
    </Frame>
  );
}

function Bipartite() {
  const left = Array.from({ length: 5 }, (_, i) => ({ label: `b${i + 1}`, y: 48 + i * 66 }));
  const right = Array.from({ length: 3 }, (_, i) => ({ label: `a${i + 1}`, y: 86 + i * 86 }));
  return (
    <Frame title="Complete bipartite directed graph K 3 5 from larger to smaller" viewBox="0 0 470 360">
      <text x="78" y="24" textAnchor="middle" fontSize="9.5" fill={MUTED} fontFamily="Manrope, sans-serif" fontWeight="800" letterSpacing=".08em">B · 5 VERTICES</text>
      <text x="390" y="24" textAnchor="middle" fontSize="9.5" fill={MUTED} fontFamily="Manrope, sans-serif" fontWeight="800" letterSpacing=".08em">A · 3 VERTICES</text>
      {left.map((l, i) =>
        right.map((r, j) => (
          <Edge key={`${i}${j}`} x1={110} y1={l.y} x2={358} y2={r.y} stroke="#c1d0bf" width={1} arrow />
        ))
      )}
      {left.map((l) => (
        <Node key={l.label} x={78} y={l.y} label={l.label} fill={SAGE} />
      ))}
      {right.map((r) => (
        <Node key={r.label} x={390} y={r.y} label={r.label} fill={GOLD_SOFT} />
      ))}
      <text x="78" y="350" textAnchor="middle" fontSize="9" fill={MUTED} fontFamily="Manrope, sans-serif">out 3 · in 0</text>
      <text x="390" y="350" textAnchor="middle" fontSize="9" fill={MUTED} fontFamily="Manrope, sans-serif">out 0 · in 5</text>
    </Frame>
  );
}

function K5() {
  const pts = [0, 1, 2, 3, 4].map((i) => {
    const angle = (-90 + i * 72) * (Math.PI / 180);
    return [230 + 115 * Math.cos(angle), 165 + 115 * Math.sin(angle)] as [number, number];
  });
  const edges: [number, number][] = [];
  for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) edges.push([i, j]);
  return (
    <Frame title="K5 with an Euler circuit and a Hamiltonian cycle" viewBox="0 0 470 320">
      {edges.map(([a, b], i) => (
        <Edge key={i} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} stroke="#b7c7bb" />
      ))}
      {pts.map(([x, y], i) => (
        <Node key={i} x={x} y={y} label={String(i + 1)} fill={SAGE} />
      ))}
      <text x="230" y="308" textAnchor="middle" fontSize="9.5" fill={MUTED} fontFamily="Manrope, sans-serif" letterSpacing=".08em">ALL DEGREES 4 → EULER CIRCUIT · HAMILTON CYCLE ALSO EXISTS</text>
    </Frame>
  );
}

function K4() {
  const pos: Record<string, [number, number]> = { "1": [220, 35], "2": [355, 150], "3": [220, 265], "4": [85, 150] };
  const edges: [string, string][] = [["1", "2"], ["2", "3"], ["3", "4"], ["4", "1"], ["1", "3"], ["2", "4"]];
  const cycle = new Set(["1-2", "2-3", "3-4", "4-1"]);
  return (
    <Frame title="K4 has a Hamiltonian cycle but no Euler circuit" viewBox="0 0 440 300">
      {edges.map(([a, b]) => {
        const onCycle = cycle.has(`${a}-${b}`);
        return (
          <Edge key={`${a}${b}`} x1={pos[a][0]} y1={pos[a][1]} x2={pos[b][0]} y2={pos[b][1]} stroke={onCycle ? GOLD : "#b7c7bb"} width={onCycle ? 2.8 : 1.4} />
        );
      })}
      {Object.entries(pos).map(([l, [x, y]]) => (
        <Node key={l} x={x} y={y} label={l} fill={GOLD_SOFT} />
      ))}
      <text x="220" y="294" textAnchor="middle" fontSize="9.5" fill={MUTED} fontFamily="Manrope, sans-serif" letterSpacing=".08em">HAMILTON CYCLE 1–2–3–4–1 · EVERY DEGREE 3 (ODD)</text>
    </Frame>
  );
}

function TreeVsGraph() {
  return (
    <Frame title="A tree compared with a graph that has a cycle and an isolated vertex" viewBox="0 0 560 250">
      <rect x="8" y="8" width="250" height="220" rx="12" fill="#fffcf6" stroke="#e2d9c8" />
      <rect x="300" y="8" width="250" height="220" rx="12" fill="#fffcf6" stroke="#e2d9c8" />
      <text x="133" y="32" textAnchor="middle" fontSize="10" fill={INK} fontWeight="800" fontFamily="Manrope, sans-serif" letterSpacing=".1em">TREE</text>
      <text x="425" y="32" textAnchor="middle" fontSize="10" fill={INK} fontWeight="800" fontFamily="Manrope, sans-serif" letterSpacing=".1em">GRAPH</text>
      <Edge x1={133} y1={62} x2={90} y2={112} stroke={LINE} />
      <Edge x1={133} y1={62} x2={178} y2={112} stroke={LINE} />
      <Edge x1={90} y1={112} x2={65} y2={170} stroke={LINE} />
      <Edge x1={90} y1={112} x2={120} y2={170} stroke={LINE} />
      {[[133, 62, "A"], [90, 112, "B"], [178, 112, "C"], [65, 170, "D"], [120, 170, "E"]].map(([x, y, l]) => (
        <Node key={String(l)} x={Number(x)} y={Number(y)} label={String(l)} r={15} />
      ))}
      <Edge x1={380} y1={70} x2={430} y2={110} stroke={LINE} />
      <Edge x1={430} y1={110} x2={485} y2={70} stroke={LINE} />
      <Edge x1={485} y1={70} x2={380} y2={70} stroke={GOLD} width={2} />
      <Edge x1={430} y1={110} x2={455} y2={175} stroke={LINE} />
      {[[380, 70, "P"], [430, 110, "Q"], [485, 70, "R"], [455, 175, "S"], [350, 175, "T"]].map(([x, y, l]) => (
        <Node key={String(l)} x={Number(x)} y={Number(y)} label={String(l)} r={15} fill={l === "T" ? GOLD_SOFT : CREAM} />
      ))}
      <text x="425" y="208" textAnchor="middle" fontSize="8.5" fill={MUTED} fontFamily="Manrope, sans-serif">cycle P–Q–R–P · isolated T</text>
      <text x="133" y="208" textAnchor="middle" fontSize="8.5" fill={MUTED} fontFamily="Manrope, sans-serif">connected · no cycle · 4 edges</text>
    </Frame>
  );
}

const registry: Omit<Record<DiagramName, () => ReactNode>, "probTreeCards" | "probTreeCoins" | "diceSumGrid" | "vennKingHeart" | "urnTree" | "matrixWorkflow" | "inversePipeline" | "crossProduct3D" | "dotAngle" | "functionMap" | "bstDeleteStages" | "traversalPaths" | "heapIndexMap"> = {
  completeTree10: () => <Complete10 />,
  completeTree15: () => <Complete15 />,
  paperTree: () => <PaperTree />,
  bstFinal: () => <BST />,
  bstDeleted: () => <BST deleted />,
  maxHeap: () => <HeapDiagram values={["10", "9", "6", "8", "5", "2", "4", "7", "3", "1"]} max title="Final max heap built from the postorder list" />,
  minHeapOriginal: () => <HeapDiagram values={["77", "53", "49", "45", "31", "76", "25", "10", "32", "58", "7", "17"]} title="Given tree: root 77 violates the min-heap property" />,
  minHeapFinal: () => <HeapDiagram values={["7", "10", "17", "32", "31", "49", "25", "45", "77", "58", "53", "76"]} title="Final valid min heap after bottom-up heapify" />,
  kruskal: () => pairGraph(false),
  mst: () => pairGraph(true),
  dfs: () => <DFSGraph />,
  bipartite: () => <Bipartite />,
  euler: () => <K5 />,
  hamilton: () => <K4 />,
  treeVsGraph: () => <TreeVsGraph />,
};

/* ================================================================== */
/* Added visualizations: probability, matrices, vectors, trees         */
/* ================================================================== */

function Panel({ x, y, w, h, title, children }: { x: number; y: number; w: number; h: number; title: string; children: ReactNode }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="12" fill="#fdfaf3" stroke={GRID_LINE} />
      <text x={x + w / 2} y={y + 20} textAnchor="middle" fontSize="11.5" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">
        {title}
      </text>
      {children}
    </g>
  );
}

function ProbTreeCards() {
  return (
    <Frame title="Probability tree for drawing two face cards, with and without replacement" viewBox="0 0 680 340">
      <text x="20" y="24" fontSize="11.5" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">
        Two cards from the 12 face cards — the denominator tells the story
      </text>

      <Panel x={14} y={40} w={320} h={284} title="Without replacement · dependent draws">
        <g transform="translate(14,40)">
          <Node x={46} y={118} label="12" r={16} fill={SAGE} />
          <Edge x1={62} y1={112} x2={122} y2={82} stroke={INK} width={1.8} weight="4/12" />
          <Edge x1={62} y1={124} x2={122} y2={154} stroke={CLAY} width={1.8} weight="8/12" />
          <Node x={138} y={72} label="K" r={15} fill={GOLD_SOFT} />
          <Node x={138} y={164} label="O" r={15} fill={CLAY_SOFT} />

          <Edge x1={153} y1={66} x2={222} y2={46} stroke={GOLD} width={1.8} weight="4/11" />
          <Edge x1={153} y1={78} x2={222} y2={82} stroke={LINE} width={1.4} weight="7/11" />
          <Edge x1={153} y1={158} x2={222} y2={132} stroke={GOLD} width={1.8} weight="4/11" />
          <Edge x1={153} y1={170} x2={222} y2={172} stroke={LINE} width={1.4} weight="7/11" />

          <Node x={238} y={40} label="Q" r={13} fill={SAGE_SOFT} fontSize={10} />
          <Node x={238} y={88} label="¬Q" r={13} fill={CREAM} fontSize={8.5} />
          <Node x={238} y={130} label="Q" r={13} fill={SAGE_SOFT} fontSize={10} />
          <Node x={238} y={178} label="¬Q" r={13} fill={CREAM} fontSize={8.5} />

          <rect x="12" y="206" width="296" height="66" rx="8" fill="#f4ecd7" stroke="#e2d3ae" />
          <text x="24" y="224" fontSize="9.5" fontWeight="700" fill={INK} fontFamily="Manrope, sans-serif">P(K then Q) = (4/12)(4/11) = 4/33</text>
          <text x="24" y="239" fontSize="9.5" fontWeight="700" fill={INK} fontFamily="Manrope, sans-serif">P(Q then K) = (4/12)(4/11) = 4/33</text>
          <text x="24" y="256" fontSize="9.5" fontWeight="800" fill={CLAY} fontFamily="Manrope, sans-serif">Total K–Q pair = 8/33 (same as 16/66). Correct.</text>
          <text x="24" y="269" fontSize="8.5" fill={MUTED} fontFamily="Manrope, sans-serif">Second denominator 11: one card is already gone.</text>
        </g>
      </Panel>

      <Panel x={346} y={40} w={320} h={284} title="With replacement · independent draws">
        <g transform="translate(346,40)">
          <Node x={46} y={118} label="12" r={16} fill={SAGE} />
          <Edge x1={62} y1={112} x2={122} y2={82} stroke={INK} width={1.8} weight="4/12" />
          <Edge x1={62} y1={124} x2={122} y2={154} stroke={CLAY} width={1.8} weight="8/12" />
          <Node x={138} y={72} label="K" r={15} fill={GOLD_SOFT} />
          <Node x={138} y={164} label="O" r={15} fill={CLAY_SOFT} />

          <Edge x1={153} y1={66} x2={222} y2={46} stroke={GOLD} width={1.8} weight="4/12" />
          <Edge x1={153} y1={78} x2={222} y2={82} stroke={LINE} width={1.4} weight="8/12" />
          <Edge x1={153} y1={158} x2={222} y2={132} stroke={GOLD} width={1.8} weight="4/12" />
          <Edge x1={153} y1={170} x2={222} y2={172} stroke={LINE} width={1.4} weight="8/12" />

          <Node x={238} y={40} label="Q" r={13} fill={SAGE_SOFT} fontSize={10} />
          <Node x={238} y={88} label="¬Q" r={13} fill={CREAM} fontSize={8.5} />
          <Node x={238} y={130} label="Q" r={13} fill={SAGE_SOFT} fontSize={10} />
          <Node x={238} y={178} label="¬Q" r={13} fill={CREAM} fontSize={8.5} />

          <rect x="12" y="206" width="296" height="66" rx="8" fill="#eef4e6" stroke="#cfdcc3" />
          <text x="24" y="224" fontSize="9.5" fontWeight="700" fill={INK} fontFamily="Manrope, sans-serif">P(K then Q) = (4/12)(4/12) = 1/9</text>
          <text x="24" y="239" fontSize="9.5" fontWeight="700" fill={INK} fontFamily="Manrope, sans-serif">P(Q then K) = (4/12)(4/12) = 1/9</text>
          <text x="24" y="256" fontSize="9.5" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">Total = 2/9 — not the paper’s 8/33.</text>
          <text x="24" y="269" fontSize="8.5" fill={MUTED} fontFamily="Manrope, sans-serif">Replacement keeps the denominator at 12.</text>
        </g>
      </Panel>
    </Frame>
  );
}

function ProbTreeCoins() {
  const branches: { label: string; y: number }[] = [
    { label: "HH", y: 52 },
    { label: "HT", y: 132 },
    { label: "TH", y: 212 },
    { label: "TT", y: 292 },
  ];
  return (
    <Frame title="Two-level probability tree: two coins and an odd die" viewBox="0 0 700 360">
      <text x="24" y="26" fontSize="11.5" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">Two coins × one die: 24 equally likely outcomes</text>

      <line x1="40" y1="165" x2="86" y2="165" stroke={LINE} strokeWidth="1.5" />
      <Node x={30} y={165} label="S" r={16} fill={SAGE} />

      {branches.map(({ label, y }) => {
        const yy = y + 8;
        return (
          <g key={label}>
            <line x1="86" y1="165" x2="136" y2={yy} stroke={LINE} strokeWidth="1.4" />
            <text x="86" y={(165 + yy) / 2 - 4} fontSize="9" fill={MUTED} fontFamily="IBM Plex Mono, monospace">1/4</text>
            <Node x={152} y={yy} label={label} r={15} fill={GOLD_SOFT} />
            <line x1="167" y1={yy} x2="218" y2={yy} stroke={LINE} strokeWidth="1.4" />
            <text x="176" y={yy - 5} fontSize="9" fill={MUTED} fontFamily="IBM Plex Mono, monospace">3/6 odd</text>
            <Node x={234} y={yy} label="odd" r={16} fill={SAGE_SOFT} fontSize={9} />
            <rect x="268" y={yy - 15} width="170" height="30" rx="7" fill="#f4ecd7" stroke="#e2d3ae" />
            <text x="278" y={yy + 3} fontSize="9.5" fontWeight="700" fill={INK} fontFamily="IBM Plex Mono, monospace">(1/4)(3/6) = 1/8</text>
          </g>
        );
      })}

      <rect x="452" y="64" width="232" height="112" rx="9" fill="#f7f3e9" stroke={GRID_LINE} />
      <text x="466" y="86" fontSize="10" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">Favourable branches</text>
      <text x="466" y="104" fontSize="9.5" fill={INK_SOFT} fontFamily="Manrope, sans-serif">HH + odd → 3 outcomes</text>
      <text x="466" y="120" fontSize="9.5" fill={INK_SOFT} fontFamily="Manrope, sans-serif">HT, TH, TT are not HH.</text>
      <text x="466" y="144" fontSize="9.5" fontWeight="800" fill={CLAY} fontFamily="Manrope, sans-serif">P = 3/24 = 1/8</text>
      <text x="466" y="162" fontSize="9" fill={MUTED} fontFamily="Manrope, sans-serif">Each leaf has probability 1/24.</text>

      <rect x="452" y="188" width="232" height="120" rx="9" fill="#eef4e6" stroke="#cfdcc3" />
      <text x="466" y="208" fontSize="10" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">Paper 7(b)(ii): same coins, prime</text>
      <text x="466" y="225" fontSize="9.5" fill={INK_SOFT} fontFamily="Manrope, sans-serif">Same coins: HH or TT → 2 branches</text>
      <text x="466" y="241" fontSize="9.5" fill={INK_SOFT} fontFamily="Manrope, sans-serif">Prime die: 2, 3, 5 → 3 faces</text>
      <text x="466" y="257" fontSize="9.5" fill={INK_SOFT} fontFamily="Manrope, sans-serif">Favourable = 2 × 3 = 6</text>
      <text x="466" y="280" fontSize="10" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">P = 6/24 = 1/4</text>
      <text x="466" y="296" fontSize="9" fill={MUTED} fontFamily="Manrope, sans-serif">Note: 1 is not prime.</text>
      <text x="20" y="342" fontSize="9" fill={MUTED} fontFamily="Manrope, sans-serif">Only the odd branch of the die is drawn; the even branch has the same shape. Every leaf carries probability (1/4)(1/6) = 1/24.</text>
    </Frame>
  );
}

function DiceSumGrid() {
  const cell = 30;
  const ox = 88;
  const oy = 62;
  const sums: number[][] = [];
  for (let a = 1; a <= 6; a++) {
    const row: number[] = [];
    for (let b = 1; b <= 6; b++) row.push(a + b);
    sums.push(row);
  }
  return (
    <Frame title="Sum of two dice grid, highlighting all outcomes below seven" viewBox="0 0 690 330">
      <text x="24" y="26" fontSize="11.5" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">The 6 × 6 sample space, coloured by the sum X = a + b</text>
      <defs>
        <linearGradient id="dm-sum-grad" x1="0" x2="1">
          <stop offset="0%" stopColor="#dfeccf" />
          <stop offset="50%" stopColor="#f4e6c3" />
          <stop offset="100%" stopColor="#f0cdbf" />
        </linearGradient>
      </defs>
      <text x={ox + cell * 3} y="44" textAnchor="middle" fontSize="10" fontWeight="800" fill={MUTED} fontFamily="Manrope, sans-serif">Second die →</text>
      {[1, 2, 3, 4, 5, 6].map((b) => (
        <text key={b} x={ox + cell * (b - 1) + cell / 2} y={oy - 8} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={MUTED} fontFamily="IBM Plex Mono, monospace">{b}</text>
      ))}
      <text x="34" y={oy + cell * 3} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={MUTED} fontFamily="Manrope, sans-serif" transform={`rotate(-90 34 ${oy + cell * 3})`}>First die ↓</text>
      {[1, 2, 3, 4, 5, 6].map((a) => (
        <text key={a} x={ox - 12} y={oy + cell * (a - 1) + 19} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={MUTED} fontFamily="IBM Plex Mono, monospace">{a}</text>
      ))}
      {sums.map((row, aIndex) =>
        row.map((sum, bIndex) => {
          const under = sum < 7;
          const fill = under ? "#dcebcf" : sum === 7 ? "#f4e6c3" : "#f7ddd2";
          return (
            <g key={`${aIndex}-${bIndex}`}>
              <rect
                x={ox + cell * bIndex}
                y={oy + cell * aIndex}
                width={cell}
                height={cell}
                rx="4"
                fill={fill}
                stroke={under ? "#adc49c" : GRID_LINE}
                strokeWidth={under ? 1.3 : 1}
              />
              <text x={ox + cell * bIndex + cell / 2} y={oy + cell * aIndex + 19} textAnchor="middle" fontSize="10" fontWeight={under ? 800 : 600} fill={under ? "#20452f" : "#5a6a5f"} fontFamily="IBM Plex Mono, monospace">{sum}</text>
            </g>
          );
        })
      )}
      <text x={ox} y={oy + cell * 6 + 22} fontSize="9" fill={MUTED} fontFamily="Manrope, sans-serif">Each of the 36 cells is equally likely (1/36).</text>

      <rect x="286" y="62" width="386" height="92" rx="9" fill="#eef4e6" stroke="#cfdcc3" />
      <text x="300" y="82" fontSize="10.5" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">Event A: X &lt; 7 (green cells)</text>
      <text x="300" y="100" fontSize="9.5" fill={INK_SOFT} fontFamily="Manrope, sans-serif">Counts by first die: 5 + 4 + 3 + 2 + 1 = 15 outcomes.</text>
      <text x="300" y="117" fontSize="9.5" fill={INK_SOFT} fontFamily="Manrope, sans-serif">P(X &lt; 7) = 15/36 = 5/12 ≈ 0.417.</text>
      <text x="300" y="138" fontSize="9.5" fontWeight="800" fill={CLAY} fontFamily="Manrope, sans-serif">Complement check: P(X ≥ 7) = 21/36 = 7/12; 5/12 + 7/12 = 1.</text>

      <rect x="286" y="168" width="386" height="134" rx="9" fill="#fbf5e7" stroke="#e2d3ae" />
      <text x="300" y="188" fontSize="10.5" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">Read a distribution straight from the grid</text>
      <text x="300" y="206" fontSize="9.5" fill={INK_SOFT} fontFamily="Manrope, sans-serif">Sum 7 is the main diagonal: 6 outcomes → 6/36.</text>
      <text x="300" y="222" fontSize="9.5" fill={INK_SOFT} fontFamily="Manrope, sans-serif">Sum 2 and sum 12 each have 1 outcome → 1/36.</text>
      <text x="300" y="238" fontSize="9.5" fill={INK_SOFT} fontFamily="Manrope, sans-serif">Counts: 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1 for sums 2…12.</text>
      <text x="300" y="254" fontSize="9.5" fill={INK_SOFT} fontFamily="Manrope, sans-serif">Total = 36; E[X] = 7 by symmetry.</text>
      <text x="300" y="278" fontSize="9.5" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">Paper 7(a): P(X &lt; 7) uses exactly the green region.</text>
      <text x="300" y="293" fontSize="9" fill={MUTED} fontFamily="Manrope, sans-serif">Never assume sums are equally likely — count cells.</text>
    </Frame>
  );
}

function VennKingHeart() {
  const rect = { x: 30, y: 60, w: 320, h: 210 };
  const king = { cx: 150, cy: 165, r: 74 };
  const heart = { cx: 236, cy: 165, r: 74 };
  return (
    <Frame title="Venn diagram for king or heart in a deck of 52 cards" viewBox="0 0 660 320">
      <text x="24" y="26" fontSize="11.5" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">P(King ∪ Heart): the overlap is a single card</text>
      <rect x={rect.x} y={rect.y} width={rect.w} height={rect.h} rx="10" fill="#fbf8f0" stroke={GRID_LINE} />
      <text x={rect.x + 10} y={rect.y + 20} fontSize="9.5" fill={MUTED} fontFamily="Manrope, sans-serif">Sample space S · 52 cards</text>

      <circle cx={king.cx} cy={king.cy} r={king.r} fill="rgba(31,68,56,0.16)" stroke={INK} strokeWidth="1.6" />
      <circle cx={heart.cx} cy={heart.cy} r={heart.r} fill="rgba(163,74,45,0.15)" stroke={CLAY} strokeWidth="1.6" />
      <text x="104" y="126" textAnchor="middle" fontSize="11" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">Kings</text>
      <text x="106" y="144" textAnchor="middle" fontSize="9.5" fill={INK_SOFT} fontFamily="IBM Plex Mono, monospace">4/52</text>
      <text x="282" y="126" textAnchor="middle" fontSize="11" fontWeight="800" fill={CLAY} fontFamily="Manrope, sans-serif">Hearts</text>
      <text x="280" y="144" textAnchor="middle" fontSize="9.5" fill={INK_SOFT} fontFamily="IBM Plex Mono, monospace">13/52</text>
      <text x="193" y="184" textAnchor="middle" fontSize="9" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">K♥</text>
      <text x="193" y="197" textAnchor="middle" fontSize="8.5" fill={INK_SOFT} fontFamily="IBM Plex Mono, monospace">1/52</text>

      <rect x="374" y="60" width="266" height="210" rx="10" fill="#eef4e6" stroke="#cfdcc3" />
      <text x="390" y="82" fontSize="10.5" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">Inclusion–exclusion</text>
      <text x="390" y="102" fontSize="9.5" fill={INK_SOFT} fontFamily="Manrope, sans-serif">P(K ∪ H) = P(K) + P(H) − P(K ∩ H)</text>
      <text x="390" y="121" fontSize="9.5" fill={INK_SOFT} fontFamily="Manrope, sans-serif">= 4/52 + 13/52 − 1/52</text>
      <text x="390" y="140" fontSize="9.5" fill={INK_SOFT} fontFamily="Manrope, sans-serif">= 16/52</text>
      <text x="390" y="164" fontSize="12" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">= 4/13</text>
      <text x="390" y="187" fontSize="9.5" fill={INK_SOFT} fontFamily="Manrope, sans-serif">Not mutually exclusive: K♥ lies in both circles.</text>
      <text x="390" y="204" fontSize="9.5" fill={INK_SOFT} fontFamily="Manrope, sans-serif">That single card is the overlap you subtract.</text>
      <text x="390" y="230" fontSize="9.5" fontWeight="800" fill={CLAY} fontFamily="Manrope, sans-serif">If K♥ did not exist: 4/52 + 13/52 = 17/52.</text>
      <text x="390" y="246" fontSize="9.5" fill={INK_SOFT} fontFamily="Manrope, sans-serif">But it does, so 16/52 is correct.</text>
      <text x="390" y="264" fontSize="9" fill={MUTED} fontFamily="Manrope, sans-serif">Check: P(not king, not heart) = 36/52 = 9/13.</text>
    </Frame>
  );
}

function UrnTree() {
  const boxes: [string, string, number, string][] = [
    ["RR", "4/10 × 3/9 = 12/90 = 2/15", 92, "#f0e2d8"],
    ["RB", "4/10 × 6/9 = 24/90 = 4/15", 146, "#eef2e6"],
    ["BR", "6/10 × 4/9 = 24/90 = 4/15", 200, "#eef2e6"],
    ["BB", "6/10 × 5/9 = 30/90 = 1/3", 254, "#e3ecda"],
  ];
  return (
    <Frame title="Tree diagram for drawing two balls from an urn with four red and six blue balls" viewBox="0 0 740 350">
      <text x="20" y="24" fontSize="11.5" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">4 red + 6 blue, two draws without replacement</text>

      <Node x={40} y={176} label="10" r={18} fill={SAGE} />
      <line x1={58} y1={168} x2={112} y2={118} stroke={CLAY} strokeWidth="2" />
      <line x1={58} y1={184} x2={112} y2={234} stroke={INK} strokeWidth="2" />
      <text x="52" y="132" fontSize="9.5" fontWeight="700" fill={CLAY} fontFamily="IBM Plex Mono, monospace">4/10 R</text>
      <text x="46" y="236" fontSize="9.5" fontWeight="700" fill={INK} fontFamily="IBM Plex Mono, monospace">6/10 B</text>

      <Node x={128} y={112} label="4R" r={15} fill={CLAY_SOFT} fontSize={9.5} />
      <Node x={128} y={240} label="6B" r={15} fill={SAGE_SOFT} fontSize={9.5} />

      <line x1={143} y1={106} x2={196} y2={84} stroke={CLAY} strokeWidth="1.6" />
      <line x1={143} y1={118} x2={196} y2={140} stroke={INK} strokeWidth="1.6" />
      <line x1={143} y1={234} x2={196} y2={212} stroke={CLAY} strokeWidth="1.6" />
      <line x1={143} y1={246} x2={196} y2={268} stroke={INK} strokeWidth="1.6" />
      <text x="152" y="80" fontSize="8.5" fill={MUTED} fontFamily="IBM Plex Mono, monospace">3/9</text>
      <text x="152" y="146" fontSize="8.5" fill={MUTED} fontFamily="IBM Plex Mono, monospace">6/9</text>
      <text x="152" y="208" fontSize="8.5" fill={MUTED} fontFamily="IBM Plex Mono, monospace">4/9</text>
      <text x="152" y="274" fontSize="8.5" fill={MUTED} fontFamily="IBM Plex Mono, monospace">5/9</text>

      {boxes.map(([label, probability, y, fill]) => (
        <g key={label}>
          <rect x="214" y={Number(y) - 18} width="286" height="36" rx="7" fill={String(fill)} stroke={GRID_LINE} />
          <text x="228" y={Number(y) + 4} fontSize="10.5" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">{label}</text>
          <text x="262" y={Number(y) + 4} fontSize="9.5" fill={INK_SOFT} fontFamily="IBM Plex Mono, monospace">{probability}</text>
        </g>
      ))}

      <rect x="516" y="64" width="210" height="178" rx="9" fill="#fbf5e7" stroke="#e2d3ae" />
      <text x="530" y="84" fontSize="10" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">Same colour</text>
      <text x="530" y="101" fontSize="9" fill={INK_SOFT} fontFamily="IBM Plex Mono, monospace">2/15 + 1/3 = 7/15</text>
      <text x="530" y="124" fontSize="10" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">Different colours</text>
      <text x="530" y="141" fontSize="9" fill={INK_SOFT} fontFamily="IBM Plex Mono, monospace">4/15 + 4/15 = 8/15</text>
      <text x="530" y="160" fontSize="9" fill={MUTED} fontFamily="Manrope, sans-serif">7/15 + 8/15 = 1</text>
      <line x1="530" y1="170" x2="712" y2="170" stroke={GRID_LINE} />
      <text x="530" y="186" fontSize="9" fill={MUTED} fontFamily="Manrope, sans-serif">Given first is red:</text>
      <text x="530" y="202" fontSize="9.5" fontWeight="700" fill={INK} fontFamily="Manrope, sans-serif">P(second blue) = 6/9 = 2/3</text>
      <text x="530" y="222" fontSize="9" fill={MUTED} fontFamily="Manrope, sans-serif">Second draw: 3R, 6B of 9.</text>
      <text x="530" y="236" fontSize="9" fill={MUTED} fontFamily="Manrope, sans-serif">Denominators shrink 10 → 9.</text>

      <rect x="214" y="292" width="512" height="42" rx="7" fill={CREAM} stroke={GRID_LINE} />
      <text x="228" y="309" fontSize="9.5" fill={INK_SOFT} fontFamily="Manrope, sans-serif">
        The four leaf probabilities must add to 1: 2/15 + 4/15 + 4/15 + 1/3 = (2 + 4 + 4 + 5)/15 = 1.
      </text>
      <text x="228" y="324" fontSize="9" fill={MUTED} fontFamily="Manrope, sans-serif">After a red: 3R + 6B of 9. After a blue: 4R + 5B of 9. Each denominator is the reduced pool.</text>
    </Frame>
  );
}

function MatrixWorkflow() {
  return (
    <Frame title="Matrix multiplication workflow with dimensions and the paper's product" viewBox="0 0 680 300">
      <text x="24" y="26" fontSize="11.5" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">Does the product exist? Let the dimensions decide.</text>

      {[
        { x: 28, title: "A", dims: "3 × 3", rows: [["2", "3", "1"], ["4", "0", "−1"], ["1", "−2", "5"]], fill: GOLD_SOFT },
        { x: 214, title: "B", dims: "3 × 2", rows: [["1", "0"], ["−2", "4"], ["3", "−1"]], fill: SAGE_SOFT },
      ].map((m) => (
        <g key={m.title}>
          <rect x={m.x} y="52" width="150" height="112" rx="9" fill={m.fill} stroke={GRID_LINE} />
          <text x={m.x + 12} y="70" fontSize="10" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">{m.title} · {m.dims}</text>
          {m.rows.map((row, ri) =>
            row.map((cell, ci) => (
              <text key={`${ri}-${ci}`} x={m.x + 26 + ci * 38} y={96 + ri * 20} fontSize="11" fill={INK} fontFamily="IBM Plex Mono, monospace">{cell}</text>
            ))
          )}
        </g>
      ))}

      <text x="186" y="102" textAnchor="middle" fontSize="16" fontWeight="800" fill={INK} fontFamily="IBM Plex Mono, monospace">×</text>
      <text x="382" y="102" textAnchor="middle" fontSize="16" fontWeight="800" fill={INK} fontFamily="IBM Plex Mono, monospace">=</text>

      <rect x="400" y="52" width="132" height="112" rx="9" fill="#f4ecd7" stroke="#e2d3ae" />
      <text x="412" y="70" fontSize="10" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">AB · 3 × 2</text>
      {[["−1", "11"], ["1", "1"], ["20", "−13"]].map((row, ri) =>
        row.map((cell, ci) => (
          <text key={`${ri}-${ci}`} x={418 + ci * 52} y={96 + ri * 20} fontSize="11" fill={INK} fontFamily="IBM Plex Mono, monospace">{cell}</text>
        ))
      )}

      <rect x="548" y="52" width="108" height="112" rx="9" fill="#fbf1eb" stroke="#ecd4c6" />
      <text x="558" y="70" fontSize="10" fontWeight="800" fill={CLAY} fontFamily="Manrope, sans-serif">BA</text>
      <text x="558" y="90" fontSize="9" fill={CLAY} fontFamily="Manrope, sans-serif">2 × 3 times 3 × 3</text>
      <text x="558" y="106" fontSize="10" fontWeight="800" fill={CLAY} fontFamily="Manrope, sans-serif">2 ≠ 3</text>
      <text x="558" y="128" fontSize="9.5" fill={CLAY} fontFamily="Manrope, sans-serif">NOT defined</text>
      <text x="558" y="148" fontSize="8.5" fill={MUTED} fontFamily="Manrope, sans-serif">inner dims must</text>
      <text x="558" y="159" fontSize="8.5" fill={MUTED} fontFamily="Manrope, sans-serif">match</text>

      <line x1="28" y1="186" x2="656" y2="186" stroke={GRID_LINE} />
      <text x="28" y="206" fontSize="10" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">Rule</text>
      <text x="28" y="223" fontSize="9.5" fill={INK_SOFT} fontFamily="Manrope, sans-serif">(m × n) · (n × p) → m × p. The inner numbers must be equal;</text>
      <text x="28" y="238" fontSize="9.5" fill={INK_SOFT} fontFamily="Manrope, sans-serif">the outer numbers give the answer’s dimensions.</text>
      <text x="28" y="262" fontSize="9.5" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">AB ≠ BA in general.</text>
      <text x="150" y="262" fontSize="9.5" fill={INK_SOFT} fontFamily="Manrope, sans-serif">Here one product is not even defined.</text>
      <text x="28" y="282" fontSize="9.5" fill={MUTED} fontFamily="Manrope, sans-serif">Row 2 · col 2: 4(0) + 0(4) + (−1)(−1) = 1 — the corrected second row is [1, 1].</text>
    </Frame>
  );
}

function InversePipeline() {
  const steps = [
    ["1", "Square?", "3 × 3"],
    ["2", "det", "1 ≠ 0"],
    ["3", "Cofactors", "sign board"],
    ["4", "Transpose", "adjugate"],
    ["5", "Divide", "by det"],
    ["6", "Verify", "A·A⁻¹ = I"],
  ];
  return (
    <Frame title="Six-stage pipeline for finding a matrix inverse" viewBox="0 0 680 262">
      <text x="24" y="26" fontSize="11.5" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">Inverse pipeline — no step may be skipped</text>
      {steps.map(([n, label, detail], i) => {
        const x = 22 + i * 108;
        const active = i < 2;
        return (
          <g key={n}>
            {i < steps.length - 1 && <line x1={x + 95} y1="112" x2={x + 104} y2="112" stroke={LINE} strokeWidth="1.6" markerEnd="url(#dm-arrow)" />}
            <rect x={x} y="64" width="94" height="96" rx="9" fill={active ? GOLD_SOFT : "#fbf8f0"} stroke={active ? GOLD : GRID_LINE} />
            <text x={x + 47} y="86" textAnchor="middle" fontSize="10" fontWeight="800" fill={GOLD} fontFamily="IBM Plex Mono, monospace">{n}</text>
            <text x={x + 47} y="106" textAnchor="middle" fontSize="10" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">{label}</text>
            <text x={x + 47} y="124" textAnchor="middle" fontSize="8.5" fill={MUTED} fontFamily="Manrope, sans-serif">{detail}</text>
            <text x={x + 47} y="146" textAnchor="middle" fontSize="8" fill={MUTED} fontFamily="IBM Plex Mono, monospace">{i === 0 ? "test" : i === 1 ? "scalar" : i < 4 ? "3 × 3" : i === 4 ? "1/det" : "sanity"}</text>
          </g>
        );
      })}
      <rect x="22" y="188" width="636" height="62" rx="8" fill="#eef4e6" stroke="#cfdcc3" />
      <text x="36" y="207" fontSize="10" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">For the paper’s C:</text>
      <text x="146" y="207" fontSize="9.5" fill={INK_SOFT} fontFamily="IBM Plex Mono, monospace">det C = 1 → cofactor matrix → transpose → C⁻¹</text>
      <text x="36" y="225" fontSize="9" fill={INK_SOFT} fontFamily="Manrope, sans-serif">C⁻¹ = [[−24, 18, 5], [20, −15, −4], [−5, 4, 1]] because det = 1, so the adjugate is already the inverse.</text>
      <text x="36" y="242" fontSize="9" fontWeight="800" fill={CLAY} fontFamily="Manrope, sans-serif">If det = 0, stop at stage 2: the matrix is singular and no inverse exists.</text>
      
    </Frame>
  );
}

function CrossProduct3D() {
  return (
    <Frame title="Three-dimensional cross product: a cross b is perpendicular to both a and b" viewBox="0 0 700 400">
      <text x="20" y="24" fontSize="11.5" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">a × b is perpendicular to both a and b</text>

      <rect x="20" y="42" width="268" height="126" rx="9" fill="#fbf5e7" stroke="#e2d3ae" />
      <text x="34" y="62" fontSize="10" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">Worked with a = (2, 1, −1), b = (1, 3, 2)</text>
      <text x="34" y="81" fontSize="9.5" fill={INK_SOFT} fontFamily="IBM Plex Mono, monospace">a × b = (5, −5, 5)</text>
      <text x="34" y="98" fontSize="9.5" fill={INK_SOFT} fontFamily="IBM Plex Mono, monospace">|a × b| = √75 = 5√3 ≈ 8.66</text>
      <text x="34" y="115" fontSize="9" fill={INK_SOFT} fontFamily="Manrope, sans-serif">Magnitude = parallelogram area; triangle = half.</text>
      <text x="34" y="134" fontSize="9" fill={INK_SOFT} fontFamily="Manrope, sans-serif">(a × b) · a = 25 − 5 − 5 = 0</text>
      <text x="34" y="150" fontSize="9" fill={INK_SOFT} fontFamily="Manrope, sans-serif">(a × b) · b = 5 − 15 + 10 = 0</text>
      <text x="34" y="160" fontSize="8.5" fill={MUTED} fontFamily="Manrope, sans-serif">Both zero → perpendicular to each vector.</text>

      <circle cx="300" cy="312" r="3" fill={INK} />
      <line x1="300" y1="312" x2="300" y2="196" stroke="#b9c5b4" strokeWidth="1.2" markerEnd="url(#dm-arrow)" />
      <line x1="300" y1="312" x2="470" y2="312" stroke="#b9c5b4" strokeWidth="1.2" markerEnd="url(#dm-arrow)" />
      <line x1="300" y1="312" x2="190" y2="350" stroke="#b9c5b4" strokeWidth="1.2" markerEnd="url(#dm-arrow)" />
      <text x="300" y="190" textAnchor="middle" fontSize="9.5" fill={MUTED} fontFamily="IBM Plex Mono, monospace">k</text>
      <text x="480" y="316" fontSize="9.5" fill={MUTED} fontFamily="IBM Plex Mono, monospace">j</text>
      <text x="176" y="356" fontSize="9.5" fill={MUTED} fontFamily="IBM Plex Mono, monospace">i</text>

      <polygon points="230,278 380,238 470,300 320,342" fill="url(#dm-plane)" stroke="#cfdcc3" strokeWidth="1" opacity="0.95" />
      <text x="392" y="336" fontSize="8.5" fill={MUTED} fontFamily="Manrope, sans-serif">plane of a and b</text>

      <line x1="300" y1="312" x2="286" y2="214" stroke={INK} strokeWidth="3" markerEnd="url(#dm-arrow)" />
      <text x="264" y="208" fontSize="10.5" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">a</text>
      <line x1="300" y1="312" x2="404" y2="272" stroke={CLAY} strokeWidth="3" markerEnd="url(#dm-arrow)" />
      <text x="414" y="268" fontSize="10.5" fontWeight="800" fill={CLAY} fontFamily="Manrope, sans-serif">b</text>
      <line x1="300" y1="312" x2="470" y2="178" stroke={GOLD} strokeWidth="3" markerEnd="url(#dm-arrow)" />
      <text x="478" y="172" fontSize="10.5" fontWeight="800" fill={GOLD} fontFamily="Manrope, sans-serif">a × b</text>

      <path d="M 292 292 L 306 285 L 314 298" fill="none" stroke={GOLD} strokeWidth="1.3" />
      <text x="20" y="382" fontSize="8.5" fill={MUTED} fontFamily="Manrope, sans-serif">Right-hand rule: curl a toward b; the thumb points along a × b.</text>
      <text x="520" y="70" fontSize="9" fill={MUTED} fontFamily="Manrope, sans-serif">The magnitude is a length,</text>
      <text x="520" y="85" fontSize="9" fill={MUTED} fontFamily="Manrope, sans-serif">so the area is 5√3 ≈ 8.66.</text>
      <text x="520" y="100" fontSize="9" fill={MUTED} fontFamily="Manrope, sans-serif">A parallel pair would give 0.</text>
    </Frame>
  );
}

function FunctionMap() {
  const left: [string, number][] = [["1", 108], ["2", 154], ["3", 200], ["4", 246]];
  const right: [string, number][] = [["a", 108], ["b", 154], ["c", 200], ["d", 246]];
  const arrows: [string, string][] = [["1", "b"], ["2", "c"], ["3", "a"], ["4", "b"]];
  const lpos: Record<string, number> = { "1": 108, "2": 154, "3": 200, "4": 246 };
  const rpos: Record<string, number> = { a: 108, b: 154, c: 200, d: 246 };
  return (
    <Frame title="Function mapping between domain and codomain" viewBox="0 0 700 330">
      <text x="20" y="24" fontSize="11.5" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">A function assigns exactly one output to each input</text>
      <rect x="66" y="46" width="96" height="230" rx="10" fill={SAGE_SOFT} stroke="#cfdcc3" />
      <rect x="292" y="46" width="96" height="230" rx="10" fill={GOLD_SOFT} stroke="#e2d3ae" />
      <text x="114" y="64" textAnchor="middle" fontSize="10" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">Domain</text>
      <text x="340" y="64" textAnchor="middle" fontSize="10" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">Codomain</text>

      {left.map(([label, y]) => (
        <g key={label}>
          <circle cx="114" cy={y} r="15" fill={CREAM} stroke={INK} strokeWidth="1.4" />
          <text x="114" y={y + 4} textAnchor="middle" fontSize="10" fontWeight="700" fill={INK} fontFamily="IBM Plex Mono, monospace">{label}</text>
        </g>
      ))}
      {right.map(([label, y]) => {
        const unreachable = label === "d";
        return (
          <g key={label}>
            <circle cx="340" cy={y} r="15" fill={unreachable ? "#f7ddd2" : CREAM} stroke={unreachable ? CLAY : GOLD} strokeWidth={unreachable ? 1.8 : 1.4} />
            <text x="340" y={y + 4} textAnchor="middle" fontSize="10" fontWeight="700" fill={INK} fontFamily="IBM Plex Mono, monospace">{label}</text>
          </g>
        );
      })}

      {arrows.map(([from, to]) => (
        <g key={`${from}${to}`}>
          <line x1="130" y1={lpos[from]} x2="324" y2={rpos[to]} stroke={INK} strokeWidth="1.6" markerEnd="url(#dm-arrow)" />
          <text x="196" y={(lpos[from] + rpos[to]) / 2 - 5} fontSize="8.5" fill={MUTED} stroke={CREAM} strokeWidth="3" paintOrder="stroke" fontFamily="IBM Plex Mono, monospace">
            f({from})={to}
          </text>
        </g>
      ))}

      <rect x="416" y="46" width="268" height="230" rx="10" fill="#fbf8f0" stroke={GRID_LINE} />
      <text x="430" y="68" fontSize="10" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">Read the diagram</text>
      <text x="430" y="89" fontSize="9" fill={INK_SOFT} fontFamily="Manrope, sans-serif">f(1) = b and f(4) = b, but 1 ≠ 4.</text>
      <text x="430" y="105" fontSize="9" fontWeight="800" fill={CLAY} fontFamily="Manrope, sans-serif">So f is not injective.</text>
      <text x="430" y="127" fontSize="9" fill={INK_SOFT} fontFamily="Manrope, sans-serif">Every domain element has one arrow:</text>
      <text x="430" y="143" fontSize="9" fill={INK_SOFT} fontFamily="Manrope, sans-serif">that is the function requirement.</text>
      <text x="430" y="165" fontSize="9.5" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">Surjective?</text>
      <text x="430" y="181" fontSize="9" fill={INK_SOFT} fontFamily="Manrope, sans-serif">a, b and c are hit. d (red) is not.</text>
      <text x="430" y="197" fontSize="9" fill={INK_SOFT} fontFamily="Manrope, sans-serif">Range = &#123;a, b, c&#125;, which misses d.</text>
      <text x="430" y="213" fontSize="9" fontWeight="800" fill={CLAY} fontFamily="Manrope, sans-serif">So f is not surjective either.</text>
      <text x="430" y="235" fontSize="9" fill={INK_SOFT} fontFamily="Manrope, sans-serif">A bijection pairs every domain element</text>
      <text x="430" y="250" fontSize="9" fill={INK_SOFT} fontFamily="Manrope, sans-serif">with a distinct codomain element.</text>
      <text x="430" y="267" fontSize="8.5" fill={MUTED} fontFamily="Manrope, sans-serif">Not here: 4 arrows, 3 images.</text>
    </Frame>
  );
}

function HeapIndexMap() {
  const positions: Record<number, [number, number]> = {
    1: [280, 54], 2: [164, 140], 3: [396, 140], 4: [96, 226], 5: [224, 226], 6: [340, 226], 7: [468, 226],
  };
  const edges: [number, number][] = [[1, 2], [1, 3], [2, 4], [2, 5], [3, 6], [3, 7]];
  const values: Record<number, string> = { 1: "8", 2: "5", 3: "7", 4: "3", 5: "1", 6: "6", 7: "2" };
  return (
    <Frame title="Heap index formulas with the same data in an array" viewBox="0 0 660 400">
      <text x="20" y="24" fontSize="11.5" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">A heap is complete, so its positions can be numbered predictably</text>
      {edges.map(([a, b]) => (
        <line key={`${a}-${b}`} x1={positions[a][0]} y1={positions[a][1] + 18} x2={positions[b][0]} y2={positions[b][1] - 18} stroke={LINE} strokeWidth="1.4" />
      ))}
      {Object.entries(positions).map(([i, [x, y]]) => (
        <g key={i}>
          <circle cx={x} cy={y} r={20} fill={i === "1" ? GOLD_SOFT : CREAM} stroke={i === "1" ? GOLD : INK} strokeWidth={i === "1" ? 2.2 : 1.4} />
          <text x={x} y={y + 4} textAnchor="middle" fontSize="11" fontWeight="700" fill={INK} fontFamily="Manrope, sans-serif">{values[Number(i)]}</text>
          <circle cx={x + 16} cy={y - 16} r="8" fill={INK} />
          <text x={x + 16} y={y - 13} textAnchor="middle" fontSize="7.5" fontWeight="700" fill={CREAM} fontFamily="IBM Plex Mono, monospace">{i}</text>
        </g>
      ))}
      <text x="176" y="196" fontSize="8.5" fill={MUTED} stroke={CREAM} strokeWidth="3" paintOrder="stroke" fontFamily="IBM Plex Mono, monospace">left = 2i</text>
      <text x="244" y="196" fontSize="8.5" fill={MUTED} stroke={CREAM} strokeWidth="3" paintOrder="stroke" fontFamily="IBM Plex Mono, monospace">right = 2i+1</text>
      <text x="392" y="196" fontSize="8.5" fill={MUTED} stroke={CREAM} strokeWidth="3" paintOrder="stroke" fontFamily="IBM Plex Mono, monospace">left = 2i</text>
      <text x="460" y="196" fontSize="8.5" fill={MUTED} stroke={CREAM} strokeWidth="3" paintOrder="stroke" fontFamily="IBM Plex Mono, monospace">right = 2i+1</text>

      <text x="20" y="278" fontSize="9" fontWeight="800" fill={MUTED} fontFamily="Manrope, sans-serif">ARRAY (1-BASED) · small badge = index, large value = stored number</text>
      {[1, 2, 3, 4, 5, 6, 7].map((i) => {
        const x = 78 + (i - 1) * 70;
        return (
          <g key={i}>
            <rect x={x} y="288" width="64" height="42" rx="6" fill={i === 1 ? GOLD_SOFT : SAGE_SOFT} stroke={GRID_LINE} />
            <text x={x + 32} y="304" textAnchor="middle" fontSize="7.5" fill={MUTED} fontFamily="IBM Plex Mono, monospace">{i}</text>
            <text x={x + 32} y="321" textAnchor="middle" fontSize="12" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">{values[i]}</text>
          </g>
        );
      })}
      <rect x="20" y="344" width="620" height="44" rx="7" fill={CREAM} stroke={GRID_LINE} />
      <text x="34" y="361" fontSize="9.5" fill={INK_SOFT} fontFamily="IBM Plex Mono, monospace">parent(i) = ⌊i/2⌋     left(i) = 2i     right(i) = 2i + 1</text>
      <text x="34" y="378" fontSize="9" fill={MUTED} fontFamily="Manrope, sans-serif">Check: parent(7) = ⌊7/2⌋ = 3; node 3’s children are 6 and 7. No gaps means the arithmetic is exact.</text>
    </Frame>
  );
}

function DotAngle() {
  return (
    <Frame title="Dot product and the angle between two vectors" viewBox="0 0 760 340">
      <text x="20" y="24" fontSize="11.5" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">The dot product measures alignment: a·b = |a||b| cos θ</text>
      <line x1="80" y1="262" x2="560" y2="262" stroke={GRID_LINE} strokeWidth="1.2" />
      <line x1="80" y1="262" x2="80" y2="86" stroke={GRID_LINE} strokeWidth="1.2" markerEnd="url(#dm-arrow)" />
      <line x1="80" y1="262" x2="310" y2="262" stroke={INK} strokeWidth="3" markerEnd="url(#dm-arrow)" />
      <text x="320" y="266" fontSize="11" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">a</text>
      <line x1="80" y1="262" x2="250" y2="112" stroke={CLAY} strokeWidth="3" markerEnd="url(#dm-arrow)" />
      <text x="258" y="104" fontSize="11" fontWeight="800" fill={CLAY} fontFamily="Manrope, sans-serif">b</text>
      <path d="M 154 262 A 74 74 0 0 0 130 207" fill="none" stroke={GOLD} strokeWidth="2" />
      <text x="152" y="228" fontSize="10.5" fontWeight="800" fill={GOLD} fontFamily="Manrope, sans-serif">θ</text>
      <line x1="250" y1="112" x2="250" y2="262" stroke={MUTED} strokeWidth="1" strokeDasharray="4 4" />
      <line x1="80" y1="262" x2="250" y2="262" stroke={GOLD} strokeWidth="2" strokeDasharray="2 4" />
      <text x="165" y="282" textAnchor="middle" fontSize="9" fill={GOLD} fontFamily="Manrope, sans-serif">|b| cos θ</text>

      <rect x="506" y="52" width="234" height="222" rx="10" fill="#eef4e6" stroke="#cfdcc3" />
      <text x="520" y="74" fontSize="10.5" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">Angle drill</text>
      <text x="520" y="94" fontSize="9" fill={INK_SOFT} fontFamily="IBM Plex Mono, monospace">a = (1, −2, 3), b = (2, 3, −1)</text>
      <text x="520" y="112" fontSize="9" fill={INK_SOFT} fontFamily="IBM Plex Mono, monospace">a·b = 2 − 6 − 3 = −7</text>
      <text x="520" y="130" fontSize="9" fill={INK_SOFT} fontFamily="IBM Plex Mono, monospace">|a| = |b| = √14</text>
      <text x="520" y="148" fontSize="9" fill={INK_SOFT} fontFamily="IBM Plex Mono, monospace">cos θ = −7/14 = −1/2</text>
      <text x="520" y="172" fontSize="13" fontWeight="800" fill={CLAY} fontFamily="Manrope, sans-serif">θ = 120°</text>
      <text x="520" y="194" fontSize="9" fill={INK_SOFT} fontFamily="Manrope, sans-serif">Negative dot → obtuse angle.</text>
      <text x="520" y="210" fontSize="9" fill={INK_SOFT} fontFamily="Manrope, sans-serif">Zero dot → perpendicular (90°).</text>
      <text x="520" y="226" fontSize="9" fill={INK_SOFT} fontFamily="Manrope, sans-serif">Positive dot → acute (&lt; 90°).</text>
      <text x="520" y="250" fontSize="9" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">Paper Q3(a): a·a = |a|² = 62.</text>
      <text x="520" y="265" fontSize="8.5" fill={MUTED} fontFamily="Manrope, sans-serif">Same vector with itself: θ = 0°, cos θ = 1.</text>
    </Frame>
  );
}

function BSTDeleteStages() {
  const stages = [
    {
      title: "Before: M has two children",
      nodes: { J: [118, 82], D: [56, 136], R: [190, 136], G: [96, 188], E: [64, 236], M: [130, 236], H: [104, 278], P: [156, 278] } as Record<string, [number, number]>,
      edges: [["J", "D"], ["J", "R"], ["D", "G"], ["G", "E"], ["G", "M"], ["M", "H"], ["M", "P"]],
      highlight: ["M", "P"],
      removed: undefined as string | undefined,
    },
    {
      title: "Copy successor P into M",
      nodes: { J: [118, 82], D: [56, 136], R: [190, 136], G: [96, 188], E: [64, 236], P: [130, 236], H: [104, 278], Pold: [156, 278] } as Record<string, [number, number]>,
      edges: [["J", "D"], ["J", "R"], ["D", "G"], ["G", "E"], ["G", "P"], ["P", "H"], ["P", "Pold"]],
      highlight: ["P", "Pold"],
      removed: undefined as string | undefined,
    },
    {
      title: "Remove the duplicate leaf",
      nodes: { J: [118, 82], D: [56, 136], R: [190, 136], G: [96, 188], E: [64, 236], P: [130, 236], H: [104, 278] } as Record<string, [number, number]>,
      edges: [["J", "D"], ["J", "R"], ["D", "G"], ["G", "E"], ["G", "P"], ["P", "H"]],
      highlight: ["P", "H"],
      removed: undefined as string | undefined,
    },
  ];
  return (
    <Frame title="Three correct stages of deleting a node with two children from a BST" viewBox="0 0 720 320">
      <text x="24" y="26" fontSize="11.5" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">Deleting M: locate → replace with successor P → remove the old P</text>
      {stages.map((stage, index) => {
        const offsetX = index * 234;
        const labels: Record<string, string> = { Pold: "P′" };
        return (
          <g key={stage.title}>
            <text x={offsetX + 110} y="52" textAnchor="middle" fontSize="10" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">{index + 1}. {stage.title}</text>
            {stage.edges.map(([a, b]) => {
              const from = stage.nodes[a]; const to = stage.nodes[b];
              const faded = a === "Pold" || b === "Pold";
              return <line key={`${stage.title}-${a}-${b}`} x1={offsetX + from[0]} y1={from[1] + 15} x2={offsetX + to[0]} y2={to[1] - 15} stroke={faded ? "#c9bda8" : LINE} strokeWidth={faded ? 1 : 1.4} strokeDasharray={faded ? "3 3" : undefined} />;
            })}
            {Object.entries(stage.nodes).map(([label, [x, y]]) => {
              const ghost = label === "Pold";
              const strong = stage.highlight.includes(label);
              return (
                <g key={`${stage.title}-${label}`} opacity={ghost ? 0.45 : 1}>
                  <circle cx={offsetX + x} cy={y} r={15} fill={strong ? GOLD_SOFT : CREAM} stroke={strong ? GOLD : INK} strokeWidth={strong ? 2.2 : 1.3} />
                  <text x={offsetX + x} y={y + 4} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={INK} fontFamily="Manrope, sans-serif">{labels[label] ?? label}</text>
                </g>
              );
            })}
            <text x={offsetX + 110} y="302" textAnchor="middle" fontSize="8.5" fill={MUTED} fontFamily="Manrope, sans-serif">
              {index === 0 ? "M has children H and P" : index === 1 ? "P is leftmost in M’s right subtree" : "inorder stays D E G H J P R W"}
            </text>
          </g>
        );
      })}
    </Frame>
  );
}

function TraversalPaths() {
  const positions: Record<number, [number, number]> = {
    1: [114, 92],
    2: [70, 138],
    3: [158, 138],
    4: [46, 184],
    5: [94, 184],
    6: [134, 184],
    7: [182, 184],
    8: [32, 230],
    9: [62, 230],
    10: [104, 230],
  };
  const edges: [number, number][] = [
    [1, 2], [1, 3], [2, 4], [2, 5], [3, 6], [3, 7], [4, 8], [4, 9], [5, 10],
  ];
  const orders = [
    { title: "Preorder", rule: "Root → Left → Right", seq: [1, 2, 4, 8, 9, 5, 10, 3, 6, 7], color: INK, fill: SAGE_SOFT },
    { title: "Inorder", rule: "Left → Root → Right", seq: [8, 4, 9, 2, 10, 5, 1, 6, 3, 7], color: GOLD, fill: "#fbf5e7" },
    { title: "Postorder", rule: "Left → Right → Root", seq: [8, 9, 4, 10, 5, 2, 6, 7, 3, 1], color: CLAY, fill: "#fbf1eb" },
  ];
  return (
    <Frame title="The same tree traversed in preorder, inorder and postorder" viewBox="0 0 740 330">
      <text x="20" y="24" fontSize="11.5" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">
        One tree, three visiting orders — the small badge shows that traversal’s visit position
      </text>
      {orders.map((order, column) => {
        const offsetX = column * 240 + 14;
        const orderOf = (key: number) => order.seq.indexOf(key) + 1;
        return (
          <g key={order.title}>
            <rect x={offsetX} y="38" width="222" height="278" rx="10" fill={order.fill} stroke={GRID_LINE} />
            <text x={offsetX + 111} y="58" textAnchor="middle" fontSize="10.5" fontWeight="800" fill={INK} fontFamily="Manrope, sans-serif">{order.title}</text>
            <text x={offsetX + 111} y="73" textAnchor="middle" fontSize="8.5" fill={MUTED} fontFamily="Manrope, sans-serif">{order.rule}</text>
            {edges.map(([a, b]) => (
              <line key={`${order.title}-${a}-${b}`} x1={offsetX + positions[a][0]} y1={positions[a][1] + 13} x2={offsetX + positions[b][0]} y2={positions[b][1] - 13} stroke="#c2cdba" strokeWidth="1.1" />
            ))}
            {Object.entries(positions).map(([key, [x, y]]) => {
              const n = Number(key);
              return (
                <g key={`${order.title}-${key}`}>
                  <circle cx={offsetX + x} cy={y} r="12" fill={CREAM} stroke={order.color} strokeWidth="1.5" />
                  <text x={offsetX + x} y={y + 4} textAnchor="middle" fontSize="9.5" fontWeight="800" fill={order.color} fontFamily="IBM Plex Mono, monospace">{n}</text>
                  <circle cx={offsetX + x + 11} cy={y - 11} r="7.5" fill={order.color} />
                  <text x={offsetX + x + 11} y={y - 8.3} textAnchor="middle" fontSize="7.5" fontWeight="800" fill={CREAM} fontFamily="IBM Plex Mono, monospace">{orderOf(n)}</text>
                </g>
              );
            })}
            <rect x={offsetX + 12} y="252" width="198" height="50" rx="7" fill={CREAM} stroke={GRID_LINE} />
            <text x={offsetX + 20} y="268" fontSize="7.5" fontWeight="800" fill={MUTED} fontFamily="Manrope, sans-serif">VISIT SEQUENCE</text>
            <text x={offsetX + 20} y="282" fontSize="8.5" fill={INK} fontFamily="IBM Plex Mono, monospace">{order.seq.slice(0, 5).join(" · ")}</text>
            <text x={offsetX + 20} y="295" fontSize="8.5" fill={INK} fontFamily="IBM Plex Mono, monospace">{order.seq.slice(5).join(" · ")}</text>
          </g>
        );
      })}
      <text x="20" y="326" fontSize="9" fill={MUTED} fontFamily="Manrope, sans-serif">
        Node labels are the tree’s values; badges are visit positions. The root is visited first, between, or last depending on the rule.
      </text>
    </Frame>
  );
}

const addedRegistry: Record<string, () => ReactNode> = {
  probTreeCards: () => <ProbTreeCards />,
  probTreeCoins: () => <ProbTreeCoins />,
  diceSumGrid: () => <DiceSumGrid />,
  vennKingHeart: () => <VennKingHeart />,
  urnTree: () => <UrnTree />,
  matrixWorkflow: () => <MatrixWorkflow />,
  inversePipeline: () => <InversePipeline />,
  crossProduct3D: () => <CrossProduct3D />,
  dotAngle: () => <DotAngle />,
  functionMap: () => <FunctionMap />,
  bstDeleteStages: () => <BSTDeleteStages />,
  traversalPaths: () => <TraversalPaths />,
  heapIndexMap: () => <HeapIndexMap />,
};

const mergedRegistry: Record<DiagramName, () => ReactNode> = {
  ...(registry as Record<DiagramName, () => ReactNode>),
  probTreeCards: addedRegistry.probTreeCards,
  probTreeCoins: addedRegistry.probTreeCoins,
  diceSumGrid: addedRegistry.diceSumGrid,
  vennKingHeart: addedRegistry.vennKingHeart,
  urnTree: addedRegistry.urnTree,
  matrixWorkflow: addedRegistry.matrixWorkflow,
  inversePipeline: addedRegistry.inversePipeline,
  crossProduct3D: addedRegistry.crossProduct3D,
  dotAngle: addedRegistry.dotAngle,
  functionMap: addedRegistry.functionMap,
  bstDeleteStages: addedRegistry.bstDeleteStages,
  traversalPaths: addedRegistry.traversalPaths,
  heapIndexMap: () => <HeapIndexMap />,
};

export function Diagram({ name }: { name: DiagramName }) {
  return <>{mergedRegistry[name]()}</>;
}
