import { cn } from '../../lib/cn';

export interface ChartPoint {
  label: string;
  value: number;
}

const toneForValue = (value: number) => (value < 70 ? 'critical' : value < 85 ? 'warn' : 'ok');

const barColor: Record<string, string> = {
  ok: 'bg-tone-active-fg',
  warn: 'bg-tone-warn-solid',
  critical: 'bg-tone-critical-solid',
};

const textColor: Record<string, string> = {
  ok: 'text-tone-active-fg',
  warn: 'text-tone-warn-fg',
  critical: 'text-tone-critical-fg',
};

export function MiniLineChart({ points, suffix = '%' }: { points: ChartPoint[]; suffix?: string }) {
  const max = Math.max(...points.map((p) => p.value), 1);
  const min = Math.min(...points.map((p) => p.value), 0);
  const range = max - min || 1;
  const width = 280;
  const height = 100;
  const stepX = width / (points.length - 1 || 1);

  const coords = points.map((p, i) => ({ x: i * stepX, y: height - ((p.value - min) / range) * height, ...p }));
  const path = coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x} ${c.y}`).join(' ');

  return (
    <div>
      <svg viewBox={`-4 -16 ${width + 8} ${height + 20}`} className="w-full" role="img" aria-label="Attendance rate by week">
        <path d={path} fill="none" stroke="var(--color-primary)" strokeWidth={2} />
        {coords.map((c) => (
          <g key={c.label}>
            <circle cx={c.x} cy={c.y} r={3} fill="var(--color-primary)" />
            <text x={c.x} y={c.y - 8} textAnchor="middle" className="fill-text font-mono" fontSize={10}>
              {c.value}
              {suffix}
            </text>
          </g>
        ))}
      </svg>
      <div className="mt-1 flex justify-between text-caption text-text-tertiary">
        {points.map((p) => (
          <span key={p.label}>{p.label}</span>
        ))}
      </div>
    </div>
  );
}

export function MiniBarChart({ points, suffix = '' }: { points: ChartPoint[]; suffix?: string }) {
  const max = Math.max(...points.map((p) => p.value), 1);

  return (
    <div className="flex items-end gap-3" style={{ height: 140 }}>
      {points.map((p) => {
        const tone = toneForValue((p.value / max) * 100);
        return (
          <div key={p.label} className="flex flex-1 flex-col items-center justify-end gap-1">
            <span className="font-mono text-caption text-text">
              {p.value}
              {suffix}
            </span>
            <div className={cn('w-full rounded-t-[4px]', barColor[tone])} style={{ height: Math.max((p.value / max) * 100, 4) }} />
            <span className="text-caption text-text-tertiary">{p.label}</span>
          </div>
        );
      })}
    </div>
  );
}

export function MiniHorizontalBarChart({ points, suffix = '%' }: { points: ChartPoint[]; suffix?: string }) {
  const max = Math.max(...points.map((p) => p.value), 1);

  return (
    <div className="flex flex-col gap-2.5">
      {points.map((p) => {
        const tone = toneForValue(p.value);
        return (
          <div key={p.label} className="flex items-center gap-2">
            <span className="w-36 shrink-0 truncate text-body-sm text-text-secondary">{p.label}</span>
            <div className="h-5 flex-1 overflow-hidden rounded-[4px] bg-surface-sunken">
              <div className={cn('h-full rounded-[4px]', barColor[tone])} style={{ width: `${(p.value / max) * 100}%` }} />
            </div>
            <span className={cn('w-12 shrink-0 text-right font-mono text-body-sm font-medium', textColor[tone])}>
              {p.value}
              {suffix}
            </span>
          </div>
        );
      })}
    </div>
  );
}
