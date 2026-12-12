import { cn } from "../lib/cn";

export interface AvatarProps {
  name: string;
  size?: 24 | 32 | 40;
  className?: string;
}

function initialsFor(name: string): string {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}

const sizeClasses: Record<NonNullable<AvatarProps["size"]>, string> = {
  24: "h-6 w-6 text-caption",
  32: "h-8 w-8 text-body-sm",
  40: "h-10 w-10 text-body",
};

export function Avatar({ name, size = 32, className }: AvatarProps) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full bg-brand-ink font-semibold text-white",
        sizeClasses[size],
        className,
      )}
      aria-hidden="true"
      title={name}
    >
      {initialsFor(name)}
    </span>
  );
}
