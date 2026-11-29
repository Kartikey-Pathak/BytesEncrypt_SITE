"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { cn } from "@/utils/cn";

export function Terminal({
  commands = [],
  outputs = {},
  username = "security@bytesencrypt",
  className,
  typingSpeed = 42,
  delayBetweenCommands = 900,
  initialDelay = 350,
}) {
  const containerRef = useRef(null);
  const bodyRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.25 });

  const [runId, setRunId] = useState(0);
  const [history, setHistory] = useState([]);
  const [currentCmdIndex, setCurrentCmdIndex] = useState(0);
  const [typedChars, setTypedChars] = useState(0);
  const [started, setStarted] = useState(false);

  const handleReplay = () => {
    setHistory([]);
    setCurrentCmdIndex(0);
    setTypedChars(0);
    setStarted(true);
    setRunId((prev) => prev + 1);
  };

  useEffect(() => {
    if (!isInView) return;
    const timer = setTimeout(() => setStarted(true), initialDelay);
    return () => clearTimeout(timer);
  }, [isInView, initialDelay, runId]);

  useEffect(() => {
    if (!started || currentCmdIndex >= commands.length) return;

    const activeCommand = commands[currentCmdIndex];

    if (typedChars < activeCommand.length) {
      const timer = setTimeout(() => {
        setTypedChars((prev) => prev + 1);
      }, typingSpeed);
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      setHistory((prev) => [
        ...prev,
        {
          command: activeCommand,
          lines: outputs[currentCmdIndex] || [],
        },
      ]);
      setCurrentCmdIndex((prev) => prev + 1);
      setTypedChars(0);
    }, delayBetweenCommands);

    return () => clearTimeout(timer);
  }, [
    started,
    currentCmdIndex,
    typedChars,
    commands,
    outputs,
    typingSpeed,
    delayBetweenCommands,
  ]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [history, typedChars]);

  const isTypingActive = started && currentCmdIndex < commands.length;
  const activeCommandText = isTypingActive
    ? commands[currentCmdIndex].slice(0, typedChars)
    : "";

  return (
    <div
      ref={containerRef}
      className={cn(
        "w-full rounded-2xl border border-white/12 bg-[#0B0D12] shadow-[0_28px_80px_-24px_rgba(0,0,0,0.75)] overflow-hidden",
        className
      )}
    >
      {/* Window header */}
      <div className="flex items-center justify-between gap-4 px-4 sm:px-5 py-3.5 border-b border-white/10 bg-[#10131C]">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-[#FF5F56]/90" />
          <span className="h-3 w-3 rounded-full bg-[#FFBD2E]/90" />
          <span className="h-3 w-3 rounded-full bg-[#27C93F]/90" />
          <span className="ml-2 text-xs font-mono text-slate-400">
            {username}:~
          </span>
        </div>

        <button
          type="button"
          onClick={handleReplay}
          className="text-[11px] font-mono text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          replay
        </button>
      </div>

      {/* Terminal body */}
      <div
        ref={bodyRef}
        className="p-5 sm:p-7 font-mono text-xs sm:text-[13px] leading-relaxed text-slate-200 min-h-[300px] max-h-[420px] overflow-y-auto space-y-4"
      >
        {history.map((entry, idx) => (
          <div key={`${runId}-${idx}`} className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="text-emerald-400 select-none">$</span>
              <span className="text-white font-medium">{entry.command}</span>
            </div>
            {entry.lines.length > 0 && (
              <div className="pl-4 space-y-1 text-slate-300/90">
                {entry.lines.map((line, lineIdx) => (
                  <p key={lineIdx} className="break-words">
                    {line}
                  </p>
                ))}
              </div>
            )}
          </div>
        ))}

        {isTypingActive ? (
          <div className="flex items-center gap-2">
            <span className="text-emerald-400 select-none">$</span>
            <span className="text-white font-medium">{activeCommandText}</span>
            <span
              className="inline-block w-2 h-4 bg-indigo-400 animate-pulse"
              aria-hidden="true"
            />
          </div>
        ) : (
          started && (
            <div className="flex items-center gap-2 pt-1">
              <span className="text-emerald-400 select-none">$</span>
              <span
                className="inline-block w-2 h-4 bg-emerald-400/80 animate-pulse"
                aria-hidden="true"
              />
            </div>
          )
        )}
      </div>
    </div>
  );
}
