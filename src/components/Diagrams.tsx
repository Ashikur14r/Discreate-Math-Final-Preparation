import type { ReactNode } from "react";
import type { DiagramName } from "../data/types";

const INK = "#1f4438";
const LINE = "#93a99a";
const MUTED = "#5f7267";
const GOLD = "#c4973c";
const CREAM = "#fffcf6";
const SAGE = "#e8efdf";
const GOLD_SOFT = "#f4e8ca";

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
    <Frame title="Tree in question 2(a) with 13 nodes" viewBox="0 0 580 335">
      {edges.map(([a, b], i) => (
        <Edge key={i} x1={pos[a][0]} y1={pos[a][1]} x2={pos[b][0]} y2={pos[b][1]} stroke={LINE} />
      ))}
      {Object.entries(pos).map(([label, [x, y]]) => (
        <Node key={label} x={x} y={y} label={label} fill={label === "S" ? GOLD_SOFT : CREAM} />
      ))}
      <text x="290" y="330" textAnchor="middle" fontSize="9" fill={MUTED} fontFamily="Manrope, sans-serif" letterSpacing=".1em">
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

const registry: Record<DiagramName, () => ReactNode> = {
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
  inverseSteps: () => null,
};

export function Diagram({ name }: { name: DiagramName }) {
  return <>{registry[name]()}</>;
}
