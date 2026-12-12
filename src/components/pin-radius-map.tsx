import { MapPin } from 'lucide-react';
import { useRef } from 'react';
import { cn } from '../lib/cn';

export interface PinRadiusMapProps {
  radiusMeters: number;
  /** Omit to render a static, read-only diagram. */
  onRadiusChange?: (meters: number) => void;
  minMeters?: number;
  maxMeters?: number;
  height?: number;
  className?: string;
}

const PX_PER_METER = 1.1;
const MAX_DIAMETER = 220;

/** A schematic pin-and-circle diagram, not a real map: used wherever the design asks for one. */
export function PinRadiusMap({ radiusMeters, onRadiusChange, minMeters = 20, maxMeters = 300, height = 224, className }: PinRadiusMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const diameterPx = Math.min(radiusMeters * PX_PER_METER * 2, MAX_DIAMETER);

  const handlePointerDown = (e: React.PointerEvent) => {
    if (!onRadiusChange || !containerRef.current) return;
    e.preventDefault();
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const handleMove = (ev: PointerEvent) => {
      const dx = ev.clientX - centerX;
      const dy = ev.clientY - centerY;
      const distancePx = Math.sqrt(dx * dx + dy * dy);
      const meters = Math.round(distancePx / PX_PER_METER);
      onRadiusChange(Math.min(maxMeters, Math.max(minMeters, meters)));
    };
    const handleUp = () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
    };
    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
  };

  return (
    <div
      ref={containerRef}
      className={cn('relative flex items-center justify-center overflow-hidden rounded-card border border-border bg-surface-sunken', className)}
      style={{
        height,
        backgroundImage: 'radial-gradient(circle, var(--color-border) 1px, transparent 1px)',
        backgroundSize: '18px 18px',
      }}
    >
      <div
        className="absolute rounded-full border-2 border-tone-active-fg bg-tone-active-tint/60"
        style={{ width: diameterPx, height: diameterPx }}
        aria-hidden="true"
      />
      <MapPin size={26} className="relative z-10 -translate-y-1/2 text-tone-critical-fg" fill="currentColor" aria-hidden="true" />
      {onRadiusChange && (
        <button
          type="button"
          aria-label="Drag to resize the radius"
          onPointerDown={handlePointerDown}
          className="absolute z-10 h-3.5 w-3.5 cursor-ew-resize rounded-full border-2 border-surface bg-tone-active-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          style={{ left: `calc(50% + ${diameterPx / 2}px)`, top: '50%', transform: 'translate(-50%, -50%)' }}
        />
      )}
    </div>
  );
}
