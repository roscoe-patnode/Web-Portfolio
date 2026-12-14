import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, KeyboardEvent } from "react";
import type { ReactNode } from "react";
import { PROJECTS } from "../Constants";

const TYPE_SPEED_MS = 10;

const COLORS: Record<string, string> = {
  purple: "text-highlight",
  dark_purple: "text-subheader",
  light_purple: "text-project",
  blue: "text-hover-btnbg"
};
const NAMES = Object.keys(COLORS);
const HL_END = "\u0002";
const BASE = 0xe000;
const fmt = (s: string) =>
  s.replace(/\[([\w-]+)\]\{([^}]*)\}/g, (match, name: string, text: string) => {
    const i = NAMES.indexOf(name.toLowerCase());
    return i === -1 ? match : `${String.fromCharCode(BASE + i)}${text}${HL_END}`;
  });
function renderTerminalText(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let buf = "";
  let cls = "";

  const flush = () => {
    if (!buf) return;
    nodes.push(
      cls ? (
        <span key={nodes.length} className={cls}>
          {buf}
        </span>
      ) : (
        buf
      )
    );
    buf = "";
  };

  for (const ch of text) {
    const i = ch.charCodeAt(0) - BASE;
    if (i >= 0 && i < NAMES.length) {
      flush();
      cls = COLORS[NAMES[i]];
    } else if (ch === HL_END) {
      flush();
      cls = "";
    } else {
      buf += ch;
    }
  }
  flush();
  return nodes;
}

const PROMPT = `Select the project you would like to view (0-${PROJECTS.length - 1}):`;
const MENU =
  "[blue]{" + "=".repeat(PROMPT.length) + "}\n" +
  `${PROMPT}\n` +
  PROJECTS.map((p, i) => `  ${"[blue]{[" + i + "]}"} ${p.title}`).join("\n") +
  "\n> ";
const CONTINUE = "[blue]{Press Enter to continue ...}";

function Software() {
  const [output, setOutput] = useState("");
  const [pending, setPending] = useState(fmt(MENU));
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<"menu" | "continue">("menu");

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const stickToBottom = useRef(true);
  const busy = pending.length > 0;

  useEffect(() => {
    if (!pending) return;
    const id = setTimeout(() => {
      setOutput((o) => o + pending[0]);
      setPending((p) => p.slice(1));
    }, TYPE_SPEED_MS);
    return () => clearTimeout(id);
  }, [pending]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el && stickToBottom.current) el.scrollTop = el.scrollHeight;
  }, [output, input]);

  useEffect(() => {
    inputRef.current?.focus({ preventScroll: true });
  }, []);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    stickToBottom.current = el.scrollHeight - el.scrollTop - el.clientHeight < 24;
  };

  const focusInput = () => {
    if (window.getSelection()?.toString()) return;
    inputRef.current?.focus({ preventScroll: true });
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (busy || mode === "continue") return;
    stickToBottom.current = true;
    setInput(e.target.value);
  };

  const boxTitle = (title: string): string => {
    const top = "-".repeat(title.length + 2);
    const bot = "-".repeat(title.length + 2);
    return `[blue]{.${top}.\n| ${title} |\n'${bot}'}`;
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Enter" || busy) return;
    stickToBottom.current = true;

    if (mode === "continue") {
      setOutput((o) => o + "\n\n");
      setPending(fmt(MENU));
      setMode("menu");
      return;
    }

    const choice = input.trim();
    const project = /^\d+$/.test(choice) ? PROJECTS[Number(choice)] : undefined;

    
    setInput("");
    setOutput((o) => o + input + "\n");
    
    if (project) {
      setPending(
        `\n${fmt("[dark_purple]{" + project.symbol + "}")}` +
        `\n${fmt(boxTitle(project.title))}` +
        `\n${fmt("[purple]{Stack:} " + project.stack.join(", "))}\n` +
        `\n${fmt(project.description)}` +
        `\n\n${fmt(CONTINUE)}`
      );
      setMode("continue")
    } else {
      setPending(`\nInvalid selection. Enter a number from 0 to ${PROJECTS.length - 1}.\n\n\n${fmt(MENU)}`);
    }
  };

  return (
    <div
      className="mx-auto bg-main text-white text-lg max-w-2xl h-116 rounded-2xl relative flex flex-col overflow-hidden"
      onClick={focusInput}
    >
      <div className="relative flex justify-center items-center rounded-t-2xl py-1 bg-hover-main text-hover-btnbg font-bold text-lg border-b border-white/10">
        <div className="text-center">User - Bash | Software_Devlopment.cmd</div>
        <div className="absolute flex right-4 my-2 gap-2 hidden sm:block">
          <span className="size-3 rounded-full bg-green-500" />
          <span className="size-3 rounded-full bg-yellow-400" />
          <span className="size-3 rounded-full bg-red-500" />
        </div>
      </div>
      

      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex-1 mr-1 my-1 min-h-0 overflow-y-auto [scrollbar-width:thin] [scrollbar-color:var(--color-btnbg)_transparent]"
      >
        <pre className="mx-2 py-2 font-termf4 whitespace-pre-wrap break-words">
          {renderTerminalText(output)}
          {input}
          <span
            className={`inline-block h-[1.1em] w-[0.6em] bg-current align-text-bottom ${
              busy ? "" : "animate-blink"
            }`}
          />
        </pre>
      </div>


      <input
        ref={inputRef}
        value={input}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        maxLength={10}
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        aria-label="Terminal input"
        className="absolute bottom-0 left-0 h-px w-px opacity-0"
      />
    </div>
  );
}

export default Software;