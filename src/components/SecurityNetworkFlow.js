"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Analytics01Icon,
  Bug01Icon,
  CloudIcon,
  DatabaseIcon,
  EncryptIcon,
  FirewallIcon,
  Globe02Icon,
  LaptopIcon,
  AiNetworkIcon,
  Radar01Icon,
  Audit01Icon,
  ScanIcon,
  Shield01Icon,
  Target01Icon,
  DangerIcon,
  ServerIcon,
} from "@hugeicons/core-free-icons";
import {
  FLOW_COLUMNS,
  FLOW_EDGES,
  FLOW_NODES,
  getConnectedRoute,
} from "./flow-data";
import { SectionCurve } from "./SectionCurve";

const FLOW_ICONS = {
  server: ServerIcon,
  database: DatabaseIcon,
  cloud: CloudIcon,
  globe: Globe02Icon,
  laptop: LaptopIcon,
  bug: Bug01Icon,
  target: Target01Icon,
  scan: ScanIcon,
  danger: DangerIcon,
  radar: Radar01Icon,
  firewall: FirewallIcon,
  network: AiNetworkIcon,
  shield: Shield01Icon,
  encrypt: EncryptIcon,
  audit: Audit01Icon,
};

function FlowNodeCard({
  node,
  isHighlighted,
  isActiveTarget,
  isDimmed,
  onHover,
  onSelect,
  registerRef,
}) {
  const Icon = FLOW_ICONS[node.iconKey] || ServerIcon;
  const isAnalysis = node.column === "analysis";
  const isAsset = node.column === "assets";
  const isVector = node.column === "vectors";

  const borderClass = isActiveTarget
    ? "border-[#38BDF8] shadow-[0_0_0_1px_rgba(56,189,248,0.45),0_8px_20px_-8px_rgba(56,189,248,0.35)]"
    : isHighlighted
      ? "border-[#6366F1]"
      : node.borderTone === "amber"
        ? "border-[#E68A50]/45 hover:border-[#38BDF8]"
        : node.borderTone === "cyan"
          ? "border-[#38BDF8]/40 hover:border-[#38BDF8]"
          : "border-[#26354A] hover:border-[#38BDF8]";

  const badgeClass =
    node.badgeTone === "amber"
      ? "border-[#E68A50]/45 bg-[#E68A50]/12 text-[#E68A50]"
      : node.badgeTone === "cyan"
        ? "border-[#38BDF8]/45 bg-[#38BDF8]/12 text-[#38BDF8]"
        : "border-[#10B981]/45 bg-[#10B981]/12 text-[#34D399]";

  if (isAnalysis) {
    return (
      <button
        ref={(el) => registerRef(node.id, el)}
        type="button"
        onMouseEnter={() => onHover(node.id)}
        onMouseLeave={() => onHover(null)}
        onFocus={() => onHover(node.id)}
        onBlur={() => onHover(null)}
        onClick={() => onSelect(node.id)}
        className={`w-full rounded-xl border bg-[#12151F]/95 px-2.5 py-3 lg:px-4 lg:py-4 text-center transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${borderClass} ${
          isDimmed ? "opacity-35" : "opacity-100"
        }`}
      >
        <div className="text-xs lg:text-[15px] font-semibold tracking-wide text-[#E68A50]">
          {node.title}
        </div>
        <div className="mt-1 text-[11px] lg:text-xs font-medium text-[#CBD5E1]">
          {node.meta}
        </div>
      </button>
    );
  }

  return (
    <button
      ref={(el) => registerRef(node.id, el)}
      type="button"
      onMouseEnter={() => onHover(node.id)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(node.id)}
      onBlur={() => onHover(null)}
      onClick={() => onSelect(node.id)}
      className={`flex w-full min-w-0 items-center gap-1.5 lg:gap-2.5 rounded-xl border bg-[#12151F]/95 px-2 py-1.5 lg:px-3 lg:py-2 text-left transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${borderClass} ${
        isDimmed ? "opacity-35" : "opacity-100"
      }`}
    >
      <span
        className={`flex h-6 w-6 lg:h-7 lg:w-7 shrink-0 items-center justify-center rounded-lg border ${
          isAsset
            ? "border-[#E68A50]/35 bg-[#0B0D12] text-[#E68A50]"
            : isVector
              ? "border-[#38BDF8]/35 bg-[#0D1638]/70 text-[#38BDF8]"
              : "border-[#26354A] bg-white/95 text-[#0B0D12]"
        }`}
      >
        <HugeiconsIcon icon={Icon} size={13} strokeWidth={1.85} />
      </span>

      <div className="min-w-0 flex-1">
        <div className="truncate text-[11px] lg:text-xs font-semibold text-white">
          {node.title}
        </div>
        <div className="mt-0.5 truncate text-[9px] lg:text-[10px] text-[#94A3B8]">
          {node.meta}
        </div>
      </div>

      {node.badge && (
        <span
          className={`shrink-0 rounded border px-1 py-0.5 lg:px-1.5 text-[9px] lg:text-[10px] font-semibold tracking-wide ${badgeClass}`}
        >
          {node.badge}
        </span>
      )}
    </button>
  );
}

function FloatingInfoPanel({ node }) {
  const alignRight = node.column === "analysis" || node.column === "defense";

  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none absolute bottom-4 z-30 w-72 sm:w-80 rounded-xl border border-[#38BDF8]/65 bg-[#12151F]/95 p-4 shadow-[0_18px_42px_-12px_rgba(2,6,23,0.8)] transition-all duration-200 ${
        alignRight ? "right-4 lg:right-8" : "left-4 lg:left-8"
      }`}
    >
      <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#38BDF8]">
        <HugeiconsIcon icon={Analytics01Icon} size={13} strokeWidth={2} />
        <span>Security intelligence view</span>
      </div>
      <h4 className="mt-1.5 text-sm font-semibold text-white">{node.title}</h4>
      <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
        {node.infoDescription}
      </p>
    </div>
  );
}

export function SecurityNetworkFlow() {
  const canvasRef = useRef(null);
  const nodeRefs = useRef({});

  const [canvasSize, setCanvasSize] = useState({ width: 1120, height: 520 });
  const [edges, setEdges] = useState([]);
  const [hoveredId, setHoveredId] = useState(null);
  const [selectedId, setSelectedId] = useState(null);

  const nodesByColumn = useMemo(() => {
    const grouped = {
      assets: [],
      vectors: [],
      analysis: [],
      defense: [],
    };
    for (const node of FLOW_NODES) {
      grouped[node.column].push(node);
    }
    return grouped;
  }, []);

  const nodeById = useMemo(
    () => new Map(FLOW_NODES.map((n) => [n.id, n])),
    []
  );

  useLayoutEffect(() => {
    const measure = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const canvasRect = canvas.getBoundingClientRect();
      if (canvasRect.width === 0 || canvasRect.height === 0) return;

      const nextEdges = [];

      for (const edge of FLOW_EDGES) {
        const fromEl = nodeRefs.current[edge.from];
        const toEl = nodeRefs.current[edge.to];
        if (!fromEl || !toEl) continue;

        const fromRect = fromEl.getBoundingClientRect();
        const toRect = toEl.getBoundingClientRect();

        const x1 = fromRect.right - canvasRect.left;
        const y1 = fromRect.top - canvasRect.top + fromRect.height / 2;
        const x2 = toRect.left - canvasRect.left;
        const y2 = toRect.top - canvasRect.top + toRect.height / 2;

        const dx = Math.max(x2 - x1, 24);
        const cp1x = x1 + dx * 0.45;
        const cp2x = x1 + dx * 0.55;

        nextEdges.push({
          id: edge.id,
          d: `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${cp1x.toFixed(1)} ${y1.toFixed(1)}, ${cp2x.toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`,
          delaySeconds: edge.delaySeconds,
        });
      }

      const nextWidth = Math.round(canvasRect.width);
      const nextHeight = Math.round(canvasRect.height);

      setCanvasSize((prev) =>
        prev.width === nextWidth && prev.height === nextHeight
          ? prev
          : { width: nextWidth, height: nextHeight }
      );
      setEdges(nextEdges);
    };

    measure();

    const canvas = canvasRef.current;
    if (!canvas || typeof ResizeObserver === "undefined") return;

    let rafId = 0;
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(measure);
    });
    observer.observe(canvas);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  const activeNodeId = hoveredId || selectedId;

  const activeRoute = useMemo(() => {
    if (!activeNodeId) return null;
    return getConnectedRoute(activeNodeId);
  }, [activeNodeId]);

  const activeNode = activeNodeId ? nodeById.get(activeNodeId) || null : null;

  const handleSelectNode = (id) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  const registerNodeRef = (id, el) => {
    nodeRefs.current[id] = el;
  };

  return (
    <section
      id="approach"
      aria-label="Security network flow topology"
      className="w-full bg-white scroll-mt-20"
    >
      <SectionCurve topColor="#ffffff" bottomColor="#0B0D12" direction="left" />

      <div className="bg-[#0B0D12] pt-6 pb-16 md:pb-20 px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 sm:mb-10 max-w-2xl">
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-indigo-300 mb-2.5">
              How Bytes Encrypt Works
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.025em] text-white leading-tight">
              From exposed attack surfaces to verified defense.
            </h2>
            <p className="mt-2.5 text-sm text-slate-400">
              Hover or select any node to trace how assets, threat vectors,
              assessment layers, and Bytes Encrypt services connect.
            </p>
          </div>

          {/* Desktop & Tablet 4-Column Topology */}
          <div
            ref={canvasRef}
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(38, 53, 74, 0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(38, 53, 74, 0.25) 1px, transparent 1px)",
              backgroundSize: "34px 34px",
            }}
            className="relative hidden md:block rounded-2xl border border-[#26354A] bg-[#0B0D12] px-4 py-6 lg:px-8 lg:py-9 overflow-hidden"
          >
            {/* SVG Connections + Continuous Flowing Dots */}
            <svg
              width={canvasSize.width}
              height={canvasSize.height}
              viewBox={`0 0 ${canvasSize.width} ${canvasSize.height}`}
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              {edges.map((edge) => {
                const hasRoute = activeRoute !== null;
                const isHighlighted =
                  hasRoute && activeRoute.edgeIds.has(edge.id);

                return (
                  <g key={edge.id}>
                    <path
                      id={`flow-path-${edge.id}`}
                      d={edge.d}
                      stroke={isHighlighted ? "#38BDF8" : "#26354A"}
                      strokeWidth={isHighlighted ? 2 : 1.15}
                      strokeOpacity={
                        hasRoute ? (isHighlighted ? 0.92 : 0.14) : 0.65
                      }
                      strokeLinecap="round"
                      className="transition-[stroke,stroke-width,stroke-opacity] duration-200 ease-out"
                    />

                    <circle
                      r={isHighlighted ? 3.2 : 2.3}
                      fill={isHighlighted ? "#38BDF8" : "#E0F2FE"}
                      opacity={hasRoute ? (isHighlighted ? 1 : 0.12) : 0.85}
                      className="motion-reduce:hidden transition-opacity duration-200 ease-out"
                    >
                      <animateMotion
                        dur="2.6s"
                        begin={`${edge.delaySeconds}s`}
                        repeatCount="indefinite"
                        calcMode="linear"
                      >
                        <mpath href={`#flow-path-${edge.id}`} />
                      </animateMotion>
                    </circle>
                  </g>
                );
              })}
            </svg>

            {/* 4 Columns */}
            <div className="relative z-10 grid grid-cols-4 gap-5 lg:gap-11 xl:gap-16 items-stretch">
              {FLOW_COLUMNS.map((col) => {
                const nodes = nodesByColumn[col.id];
                const isAnalysis = col.id === "analysis";

                return (
                  <div key={col.id} className="flex min-w-0 flex-col">
                    <div className="mb-3 lg:mb-4 text-center">
                      <h3 className="text-[11px] lg:text-xs font-bold uppercase tracking-[0.12em] text-white">
                        {col.step}. {col.title}
                      </h3>
                      <p className="mt-0.5 text-[10px] lg:text-[11px] text-[#94A3B8]">
                        {col.subtitle}
                      </p>
                    </div>

                    <div
                      className={`flex flex-1 flex-col ${
                        isAnalysis
                          ? "justify-center gap-7 lg:gap-9"
                          : "justify-center gap-2.5"
                      }`}
                    >
                      {nodes.map((node) => {
                        const isActiveTarget = activeNodeId === node.id;
                        const isHighlighted = activeRoute
                          ? activeRoute.nodeIds.has(node.id)
                          : false;
                        const isDimmed =
                          activeRoute !== null && !isHighlighted;

                        return (
                          <FlowNodeCard
                            key={node.id}
                            node={node}
                            isHighlighted={isHighlighted}
                            isActiveTarget={isActiveTarget}
                            isDimmed={isDimmed}
                            onHover={setHoveredId}
                            onSelect={handleSelectNode}
                            registerRef={registerNodeRef}
                          />
                        );
                      })}

                      {col.id === "assets" && (
                        <div className="flex min-w-0 items-center justify-between gap-1.5 lg:gap-2 rounded-xl border border-dashed border-[#26354A] bg-[#0B0D12]/80 px-2 py-1.5 lg:px-3 lg:py-2">
                          <div className="min-w-0">
                            <div className="truncate text-[11px] lg:text-xs font-semibold text-white">
                              +18 more assets
                            </div>
                            <div className="truncate text-[9px] lg:text-[10px] text-[#94A3B8]">
                              292 GB · monitored
                            </div>
                          </div>
                          <span className="shrink-0 rounded border border-[#10B981]/40 bg-[#10B981]/15 px-1 py-0.5 lg:px-1.5 text-[9px] lg:text-[10px] font-semibold text-[#34D399]">
                            +18
                          </span>
                        </div>
                      )}

                      {col.id === "defense" && (
                        <div className="flex min-w-0 items-center justify-between gap-1.5 lg:gap-2 rounded-xl border border-dashed border-[#26354A] bg-[#0B0D12]/80 px-2 py-1.5 lg:px-3 lg:py-2">
                          <div className="min-w-0">
                            <div className="truncate text-[11px] lg:text-xs font-semibold text-white">
                              +8 more services
                            </div>
                            <div className="truncate text-[9px] lg:text-[10px] text-[#94A3B8]">
                              ISO · training · forensics
                            </div>
                          </div>
                          <span className="shrink-0 rounded border border-[#10B981]/40 bg-[#10B981]/15 px-1 py-0.5 lg:px-1.5 text-[9px] lg:text-[10px] font-semibold text-[#34D399]">
                            +8
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {activeNode && <FloatingInfoPanel node={activeNode} />}
          </div>

          {/* Mobile Vertically Connected Topology (< md) */}
          <div className="md:hidden rounded-2xl border border-[#26354A] bg-[#0B0D12] p-4 space-y-5">
            {FLOW_COLUMNS.map((col, colIndex) => {
              const nodes = nodesByColumn[col.id];
              return (
                <div key={col.id}>
                  <div className="mb-2.5 flex items-center gap-2.5">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#4F46E5] text-[11px] font-semibold text-white">
                      {col.step}
                    </span>
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-white">
                        {col.title}
                      </h3>
                      <p className="text-[11px] text-[#94A3B8]">
                        {col.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 pl-3 border-l border-[#26354A] ml-3">
                    {nodes.map((node) => {
                      const isSelected = selectedId === node.id;
                      return (
                        <div key={node.id} className="space-y-1.5">
                          <FlowNodeCard
                            node={node}
                            isHighlighted={isSelected}
                            isActiveTarget={isSelected}
                            isDimmed={false}
                            onHover={() => {}}
                            onSelect={handleSelectNode}
                            registerRef={() => {}}
                          />
                          {isSelected && (
                            <div className="rounded-xl border border-[#38BDF8]/55 bg-[#12151F] p-3">
                              <div className="flex items-center gap-1.5 text-[10px] font-medium text-[#38BDF8]">
                                <HugeiconsIcon
                                  icon={Analytics01Icon}
                                  size={12}
                                  strokeWidth={2}
                                />
                                <span>Security intelligence view</span>
                              </div>
                              <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                                {node.infoDescription}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}

                    {col.id === "assets" && (
                      <div className="flex items-center justify-between gap-2 rounded-xl border border-dashed border-[#26354A] bg-[#0B0D12]/80 px-3 py-2">
                        <div className="min-w-0">
                          <div className="truncate text-xs font-semibold text-white">
                            +18 more assets
                          </div>
                          <div className="text-[10px] text-[#94A3B8]">
                            292 GB · monitored
                          </div>
                        </div>
                        <span className="rounded border border-[#10B981]/40 bg-[#10B981]/15 px-1.5 py-0.5 text-[10px] font-semibold text-[#34D399]">
                          +18
                        </span>
                      </div>
                    )}

                    {col.id === "defense" && (
                      <div className="flex items-center justify-between gap-2 rounded-xl border border-dashed border-[#26354A] bg-[#0B0D12]/80 px-3 py-2">
                        <div className="min-w-0">
                          <div className="truncate text-xs font-semibold text-white">
                            +8 more services
                          </div>
                          <div className="text-[10px] text-[#94A3B8]">
                            ISO · training · forensics
                          </div>
                        </div>
                        <span className="rounded border border-[#10B981]/40 bg-[#10B981]/15 px-1.5 py-0.5 text-[10px] font-semibold text-[#34D399]">
                          +8
                        </span>
                      </div>
                    )}
                  </div>

                  {colIndex < FLOW_COLUMNS.length - 1 && (
                    <div className="ml-[6px] py-1">
                      <svg
                        width="12"
                        height="22"
                        viewBox="0 0 12 22"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          id={`mobile-stem-${col.id}`}
                          d="M 6 0 L 6 22"
                          stroke="#26354A"
                          strokeWidth="1.5"
                        />
                        <circle
                          r="2.5"
                          fill="#38BDF8"
                          className="motion-reduce:hidden"
                        >
                          <animateMotion
                            dur="1.4s"
                            repeatCount="indefinite"
                            calcMode="linear"
                          >
                            <mpath href={`#mobile-stem-${col.id}`} />
                          </animateMotion>
                        </circle>
                      </svg>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <SectionCurve topColor="#0B0D12" bottomColor="#ffffff" direction="right" />
    </section>
  );
}
