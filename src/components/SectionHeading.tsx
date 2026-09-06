export function SectionHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-3">
        <div
          aria-hidden
          className="h-5 w-1 rounded-full bg-gradient-to-b from-indigo-500/70 to-fuchsia-500/70"
        />
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          {title}
        </h2>
      </div>
      {subtitle ? (
        <p className="mt-3 max-w-2xl text-zinc-600 dark:text-zinc-400">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

