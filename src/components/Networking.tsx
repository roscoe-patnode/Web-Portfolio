import { useRef, useState } from "react";
import type { ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { NODES } from "../Constants";

type NodeData = {
  x: number; // position in a 100 x 80 space
  y: number;
  step: number; // animation step it appears in (0 = visible from the start)
  label: string; // short label under the node
  icon: ReactNode;
  title: string;
  text: string;
};

type EdgeData = { from: number; to: number; step: number }; // indexes into nodes

const VIEW_W = 100;
const VIEW_H = 80;

// Chronological order: education -> Microsoft -> Sabey -> AWS -> conclusion
const POSITIONS = [
  { x: 50, y: 10 }, // top
  { x: 22, y: 40 }, // middle left
  { x: 50, y: 40 }, // middle
  { x: 78, y: 40 }, // middle right
  { x: 50, y: 70 }, // bottom
];
const LABELS = ["Education", "Microsoft", "Sabey", "AWS", "Summary"];

const nodes: NodeData[] = POSITIONS.map((p, i) => ({
  ...p,
  step: i,
  label: LABELS[i],
  icon: NODES[i].svg,
  title: NODES[i].title,
  text: NODES[i].body,
}));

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

const STEP_TIME = 0.8; // seconds per animation step
const DRAW_TIME = 0.55; // seconds spent drawing lines in a step; the node pops in after

type Instant = { instant: boolean };

function Edge({ edge, instant }: Instant & { edge: EdgeData }) {
  const a = nodes[edge.from];
  const b = nodes[edge.to];

  return (
    <motion.path
      d={`M ${a.x} ${a.y} L ${b.x} ${b.y}`}
      stroke="currentColor"
      strokeWidth={0.8}
      fill="none"
      initial={{ pathLength: instant ? 1 : 0 }}
      animate={{ pathLength: 1 }}
      transition={{
        duration: instant ? 0 : DRAW_TIME,
        delay: instant ? 0 : (edge.step - 1) * STEP_TIME,
        ease: "easeInOut",
      }}
    />
  );
}

type NodeProps = Instant & {
  node: NodeData;
  selected: boolean;
  onSelect: () => void;
};

function Node({ node, selected, onSelect, instant }: NodeProps) {
  // A node appears once the lines leading into it have finished drawing
  const delay = node.step === 0 ? 0 : (node.step - 1) * STEP_TIME + DRAW_TIME;

  return (
    <motion.div
      className="absolute size-12 -translate-x-1/2 -translate-y-1/2 sm:size-16"
      style={{ left: `${(node.x / VIEW_W) * 100}%`, top: `${(node.y / VIEW_H) * 100}%` }}
      initial={instant ? false : { scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{
        delay: instant ? 0 : delay,
        type: "spring",
        stiffness: 260,
        damping: 18,
      }}
    >
      <button
        type="button"
        onClick={onSelect}
        aria-pressed={selected}
        aria-label={node.title}
        className={`grid size-full cursor-pointer place-items-center rounded-full border-4 border-subheader bg-btnbg p-2 text-subheader transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-header sm:p-3 ${
          selected ? "ring-4 ring-header" : ""
        }`}
      >
        {node.icon}
      </button>

      {/* Solid background so a line passing behind never cuts through the label */}
      <span className="pointer-events-none absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded bg-highlight px-1.5 text-xs text-header">
        {node.label}
      </span>
    </motion.div>
  );
}

export default function Networking() {
  const ref = useRef<HTMLElement>(null);
  // Start the animation the first time the section is on screen
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const instant = useReducedMotion() ?? false;

  const [selected, setSelected] = useState(0); // Formal Education is pre-selected
  const [run, setRun] = useState(0); // changing this remounts the diagram and replays it

  const current = nodes[selected];
  const last = nodes.length - 1;

  return (
    <section ref={ref} className="px-6 py-12">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-10 lg:flex-row lg:gap-12">
        {/* Diagram */}
        <div className="flex w-full max-w-md flex-col items-center lg:w-1/2">
          <div className="relative aspect-[5/4] w-full">
            {inView && (
              <div key={run} className="absolute inset-0">
                <svg
                  viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
                  className="absolute inset-0 size-full text-subheader"
                  aria-hidden="true"
                >
                  {edges.map((e, i) => (
                    <Edge key={i} edge={e} instant={instant} />
                  ))}
                </svg>

                {nodes.map((n, i) => (
                  <Node
                    key={i}
                    node={n}
                    instant={instant}
                    selected={i === selected}
                    onSelect={() => setSelected(i)}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="mt-4 flex items-center gap-20">
            <p className="text-sm text-project italic">Select a node to read more</p>
            <button
              type="button"
              onClick={() => setRun((r) => r + 1)}
              disabled={!inView}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-btnbg px-3 py-1.5 text-sm text-subheader transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-header disabled:opacity-50"
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              Replay
            </button>
          </div>
        </div>

        {/* Text panel */}
        <div className="w-full max-w-md lg:w-1/2">
          <div className="min-h-[14rem] rounded-lg bg-highlight p-5" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={selected}
                initial={instant ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={instant ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: instant ? 0 : 0.2 }}
              >
                <h3 className="text-xl font-bold text-header">{current.title}</h3>
                <p className="mt-2 leading-relaxed">{current.text}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-3 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setSelected((s) => Math.max(0, s - 1))}
              disabled={selected === 0}
              aria-label="Previous"
              className="cursor-pointer rounded-lg bg-btnbg p-2 text-subheader focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-header disabled:cursor-default disabled:opacity-40"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
            <span className="text-sm">
              {selected + 1} of {nodes.length}
            </span>
            <button
              type="button"
              onClick={() => setSelected((s) => Math.min(last, s + 1))}
              disabled={selected === last}
              aria-label="Next"
              className="cursor-pointer rounded-lg bg-btnbg p-2 text-subheader focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-header disabled:cursor-default disabled:opacity-40"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}