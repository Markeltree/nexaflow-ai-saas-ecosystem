"use client";

import { useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Point = [number, number];

/** Catmull-Rom spline converted to cubic Bézier segments. */
function smoothPath(points: Point[]) {
  if (points.length < 2) return "";
  let d = `M${points[0][0]},${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${c1x},${c1y} ${c2x},${c2y} ${p2[0]},${p2[1]}`;
  }
  return d;
}

export function Sparkline({
  values,
  color = "#22c55e",
  height = 36,
  className,
}: {
  values: number[];
  color?: string;
  height?: number;
  className?: string;
}) {
  const id = useId();
  const width = 120;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const points: Point[] = values.map((v, i) => [
    (i / (values.length - 1)) * width,
    height - 3 - ((v - min) / (max - min || 1)) * (height - 6),
  ]);
  const line = smoothPath(points);
  return (
    <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" className={cn("w-full", className)} style={{ height }} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.28" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${line} L${width},${height} L0,${height} Z`} fill={`url(#${id})`} />
      <path d={line} fill="none" stroke={color} strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export interface Series {
  name: string;
  values: number[];
  color: string;
  dashed?: boolean;
  fill?: boolean;
}

export function AreaChart({
  series,
  labels,
  height = 240,
  format = (v: number) => String(v),
}: {
  series: Series[];
  labels: string[];
  height?: number;
  format?: (value: number) => string;
}) {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<number | null>(null);
  const width = 1000;
  const padTop = 10;
  const all = series.flatMap((s) => s.values);
  const max = Math.max(...all) * 1.1;
  const count = labels.length;
  const x = (i: number) => (i / (count - 1)) * width;
  const y = (v: number) => padTop + (1 - v / max) * (height - padTop);
  const gridValues = [0.25, 0.5, 0.75, 1].map((f) => max * f);
  const labelStep = Math.ceil(count / 8);

  const onMove = (event: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const ratio = (event.clientX - rect.left) / rect.width;
    setHover(Math.max(0, Math.min(count - 1, Math.round(ratio * (count - 1)))));
  };

  return (
    <div>
      <div className="flex">
        <div className="flex w-12 shrink-0 flex-col justify-between pb-0.5 pr-2 text-right text-[10.5px] text-dim" style={{ height }}>
          {[...gridValues].reverse().map((v) => (
            <span key={v}>{format(Math.round(v))}</span>
          ))}
          <span>0</span>
        </div>
        <div ref={ref} className="relative min-w-0 flex-1" onMouseMove={onMove} onMouseLeave={() => setHover(null)}>
          <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" className="block w-full" style={{ height }} role="img" aria-label={`Chart of ${series.map((s) => s.name).join(" and ")}`}>
            <defs>
              {series.map((s, i) => (
                <linearGradient key={s.name} id={`${id}-${i}`} x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor={s.color} stopOpacity="0.3" />
                  <stop offset="100%" stopColor={s.color} stopOpacity="0" />
                </linearGradient>
              ))}
            </defs>
            {gridValues.map((v) => (
              <line key={v} x1="0" x2={width} y1={y(v)} y2={y(v)} stroke="#1a221f" strokeDasharray="4 6" vectorEffect="non-scaling-stroke" />
            ))}
            <line x1="0" x2={width} y1={height - 0.5} y2={height - 0.5} stroke="#1f2925" vectorEffect="non-scaling-stroke" />
            {series.map((s, i) => {
              const path = smoothPath(s.values.map((v, j) => [x(j), y(v)]));
              return (
                <g key={s.name}>
                  {s.fill !== false && !s.dashed ? (
                    <path d={`${path} L${width},${height} L0,${height} Z`} fill={`url(#${id}-${i})`} />
                  ) : null}
                  <path
                    d={path}
                    fill="none"
                    stroke={s.color}
                    strokeWidth={s.dashed ? 1.4 : 2}
                    strokeDasharray={s.dashed ? "5 5" : undefined}
                    vectorEffect="non-scaling-stroke"
                  />
                </g>
              );
            })}
            {hover !== null ? (
              <line x1={x(hover)} x2={x(hover)} y1="0" y2={height} stroke="#3a4842" vectorEffect="non-scaling-stroke" />
            ) : null}
          </svg>

          {hover !== null ? (
            <>
              {series.map((s) => (
                <span
                  key={s.name}
                  className="pointer-events-none absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-panel"
                  style={{ left: `${(hover / (count - 1)) * 100}%`, top: y(s.values[hover]), background: s.color }}
                />
              ))}
              <div
                className="pointer-events-none absolute top-2 z-10 min-w-36 rounded-lg border border-line-2 bg-raised/95 px-3 py-2 text-xs shadow-xl backdrop-blur"
                style={
                  hover > count / 2
                    ? { right: `${100 - (hover / (count - 1)) * 100 + 2}%` }
                    : { left: `${(hover / (count - 1)) * 100 + 2}%` }
                }
              >
                <p className="mb-1.5 font-medium text-fg">{labels[hover]}</p>
                {series.map((s) => (
                  <p key={s.name} className="flex items-center justify-between gap-4 text-muted">
                    <span className="flex items-center gap-1.5">
                      <span className="size-2 rounded-full" style={{ background: s.color }} />
                      {s.name}
                    </span>
                    <span className="font-medium text-fg">{format(s.values[hover])}</span>
                  </p>
                ))}
              </div>
            </>
          ) : null}
        </div>
      </div>
      <div className="relative ml-12 mt-2 h-4 text-[10.5px] text-dim">
        {labels.map((label, i) =>
          i % labelStep === 0 ? (
            <span
              key={label}
              className="absolute whitespace-nowrap"
              style={{
                left: `${(i / (count - 1)) * 100}%`,
                transform: i === 0 ? "none" : i === count - 1 ? "translateX(-100%)" : "translateX(-50%)",
              }}
            >
              {label}
            </span>
          ) : null,
        )}
      </div>
    </div>
  );
}

export function BarChart({
  values,
  labels,
  height = 160,
  highlightLast = true,
  format = (v: number) => String(v),
}: {
  values: number[];
  labels: string[];
  height?: number;
  highlightLast?: boolean;
  format?: (value: number) => string;
}) {
  const max = Math.max(...values);
  const [hover, setHover] = useState<number | null>(null);
  return (
    <div>
      <div className="flex items-end gap-1.5" style={{ height }}>
        {values.map((v, i) => {
          const active = hover === i || (hover === null && highlightLast && i === values.length - 1);
          return (
            <div
              key={labels[i]}
              className="group relative flex h-full flex-1 items-end"
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
            >
              {hover === i ? (
                <span className="absolute -top-1 left-1/2 z-10 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-md border border-line-2 bg-raised px-2 py-1 text-[11px] font-medium text-fg">
                  {format(v)}
                </span>
              ) : null}
              <div
                className={cn("w-full rounded-t-[4px] transition-colors", active ? "bg-brand" : "bg-brand/25")}
                style={{ height: `${(v / max) * 100}%` }}
              />
            </div>
          );
        })}
      </div>
      <div className="mt-2 flex gap-1.5 text-[10.5px] text-dim">
        {labels.map((label) => (
          <span key={label} className="flex-1 text-center">
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Donut({
  segments,
  size = 148,
  stroke = 16,
  centerLabel,
  centerValue,
}: {
  segments: { label: string; value: number; color: string }[];
  size?: number;
  stroke?: number;
  centerLabel: string;
  centerValue: string;
}) {
  const total = segments.reduce((sum, s) => sum + s.value, 0);
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const gap = 3;
  let offset = 0;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" role="img" aria-label={segments.map((s) => `${s.label} ${s.value}`).join(", ")}>
        {segments.map((s) => {
          const length = (s.value / total) * circumference;
          const dash = Math.max(0, length - gap);
          const el = (
            <circle
              key={s.label}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={s.color}
              strokeWidth={stroke}
              strokeDasharray={`${dash} ${circumference - dash}`}
              strokeDashoffset={-offset}
            />
          );
          offset += length;
          return el;
        })}
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <p className="text-lg font-semibold text-fg">{centerValue}</p>
          <p className="text-[11px] text-muted">{centerLabel}</p>
        </div>
      </div>
    </div>
  );
}

/** Animated bars used to show a live voice call. */
export function Waveform({ bars = 28, active = true }: { bars?: number; active?: boolean }) {
  return (
    <div className="flex h-8 items-center gap-[3px]" aria-hidden="true">
      {Array.from({ length: bars }, (_, i) => (
        <span
          key={i}
          className={cn("h-full w-[3px] origin-center rounded-full bg-brand", active ? "animate-wave" : "scale-y-[0.2] opacity-40")}
          style={{ animationDelay: `${(i % 7) * 0.12 + (i % 3) * 0.05}s` }}
        />
      ))}
    </div>
  );
}
