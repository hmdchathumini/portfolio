import type { ReactNode } from "react";

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
}) {
  const base =
    "inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400/60 active:translate-y-0 dark:focus-visible:ring-zinc-500/60";

  const styles =
    variant === "primary"
      ? "bg-foreground text-background shadow-sm shadow-black/10 hover:-translate-y-0.5 hover:bg-zinc-800 hover:shadow-md hover:shadow-black/10 dark:hover:bg-zinc-200"
      : "border border-black/10 bg-white text-zinc-900 shadow-sm shadow-black/5 hover:-translate-y-0.5 hover:bg-zinc-50 hover:shadow-md hover:shadow-black/5 dark:border-white/15 dark:bg-zinc-900 dark:text-zinc-50 dark:hover:bg-zinc-800";

  return (
    <a href={href} className={`${base} ${styles}`}>
      {children}
      <span aria-hidden className="text-zinc-500/80 dark:text-zinc-300/70">
        →
      </span>
    </a>
  );
}

