import { useRef } from "react";
import type { ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { NODES } from "../Constants";
import { STAGE_TOP } from "../Constants";

type Side = "left" | "right" | "above" | "below";

type NodeData = {
  x: number;
  y: number;
  step: number;
  side: Side;
  icon: ReactNode;
  title: string;
  text: string;
};

type EdgeData = { from: number; to: number; step: number };

const VIEW_W = 100;
const VIEW_H = 80;

const nodes: NodeData[] = [
  { x: 50, y: 11, step: 0, side: "right", icon: NODES[0].svg, title: NODES[0].title, text: NODES[0].body },
  { x: 28, y: 34, step: 1, side: "left",  icon: NODES[1].svg, title: NODES[1].title, text: NODES[1].body },
  { x: 50, y: 34, step: 2, side: "below", icon: NODES[2].svg, title: NODES[2].title, text: NODES[2].body },
  { x: 72, y: 34, step: 3, side: "right", icon: NODES[3].svg, title: NODES[3].title, text: NODES[3].body },
  { x: 50, y: 74, step: 4, side: "left",  icon: NODES[4].svg, title: NODES[4].title, text: NODES[4].body },
];

// 0 = top, 1 = middle left, 2 = middle, 3 = middle right, 4 = bottom
const edges: EdgeData[] = [
  { from: 0, to: 1, step: 1 },
  { from: 0, to: 2, step: 2 },
  { from: 1, to: 2, step: 2 },
  { from: 0, to: 3, step: 3 },
  { from: 2, to: 3, step: 3 },
  { from: 1, to: 4, step: 4 },
  { from: 2, to: 4, step: 4 },
  { from: 3, to: 4, step: 4 },
];

const STEPS = 4;
const HOLD = 0.1;
const STEP = (1 - HOLD) / STEPS;
const DRAW = 0.65;

const CARD_POS: Record<Side, string> = {
  left: "right-full mr-4 top-1/2 -translate-y-1/2 text-right",
  right: "left-full ml-4 top-1/2 -translate-y-1/2 text-left",
  above: "bottom-full mb-3 left-1/2 -translate-x-1/2 text-center",
  below: "top-full mt-3 left-1/2 -translate-x-1/2 text-center",
};

type WithProgress = { progress: MotionValue<number> };

function Edge({ edge, progress }: WithProgress & { edge: EdgeData }) {
  const a = nodes[edge.from];
  const b = nodes[edge.to];
  const start = (edge.step - 1) * STEP;
  const pathLength = useTransform(progress, [start, start + STEP * DRAW], [0, 1]);

  return (
    <motion.path
      d={`M ${a.x} ${a.y} L ${b.x} ${b.y}`}
      stroke="currentColor"
      strokeWidth={0.4}
      fill="none"
      style={{ pathLength }}
    />
  );
}

function Node({ node, progress }: WithProgress & { node: NodeData }) {
  const fromStart = node.step === 0;

  const arrive = (node.step - 1) * STEP + STEP * DRAW;
  const d = STEP * (1 - DRAW);
  const fade = fromStart ? [0, 1] : [arrive + d * 0.3, arrive + d];

  const scale = useTransform(
    progress,
    fromStart ? [0, 1] : [arrive, arrive + d * 0.6, arrive + d],
    fromStart ? [1, 1] : [0, 1.15, 1]
  );
  const opacity = useTransform(progress, fade, fromStart ? [1, 1] : [0, 1]);
  const y = useTransform(progress, fade, fromStart ? [0, 0] : [10, 0]);

  return (
    <div
      className="absolute size-12 -translate-x-1/2 -translate-y-1/2 sm:size-16"
      style={{ left: `${(node.x / VIEW_W) * 100}%`, top: `${(node.y / VIEW_H) * 100}%` }}
    >
      <motion.div
        style={{ scale }}
        className="grid size-full place-items-center rounded-full border-4 border-subheader bg-btnbg p-2 text-subheader sm:p-3"
      >
        {node.icon}
      </motion.div>

      <div className={`absolute w-44 sm:w-48 ${CARD_POS[node.side]}`}>
        <motion.div style={{ opacity, y }} className="rounded-lg bg-highlight p-2">
          <h3 className="font-bold text-header">{node.title}</h3>
          <p className="text-xs leading-snug">{node.text}</p>
        </motion.div>
      </div>
    </div>
  );
}

export default function Networking() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: [`start ${STAGE_TOP}px`, "end end"],
  });

  return (
    <section ref={ref} style={{ height: `${STEPS * 100}vh` }}>
      <div
        className="sticky flex items-center justify-center px-6"
        style={{ top: STAGE_TOP, height: `calc(100vh - ${STAGE_TOP}px)` }}
      >
        <div
          className="relative aspect-[5/4]"
          style={{ width: `min(100%, calc((100vh - ${STAGE_TOP}px - 3rem) * 1.25))` }}
        >
          <svg
            viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
            className="absolute inset-0 size-full text-subheader"
          >
            {edges.map((e, i) => (
              <Edge key={i} edge={e} progress={scrollYProgress} />
            ))}
          </svg>

          {nodes.map((n, i) => (
            <Node key={i} node={n} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}