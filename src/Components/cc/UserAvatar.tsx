import { cn } from "@/lib/utils";

function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

const palette = [
  "bg-[#4285F4] text-white",
  "bg-emerald-500 text-white",
  "bg-amber-500 text-white",
  "bg-rose-500 text-white",
  "bg-violet-500 text-white",
  "bg-sky-500 text-white",
];

function colorFor(name: string) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return palette[h % palette.length];
}

export function UserAvatar({
  name,
  size = 40,
  className,
  monochrome,
}: {
  name: string;
  size?: number;
  className?: string;
  monochrome?: boolean;
}) {
  return (
    <div
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-sans font-semibold leading-none",
        monochrome ? "bg-primary text-primary-foreground" : colorFor(name),
        className,
      )}
      style={{
        width: size,
        height: size,
        fontSize: Math.max(11, Math.round(size * 0.38)),
      }}
      aria-label={name}
    >
      {initials(name) || "?"}
    </div>
  );
}
