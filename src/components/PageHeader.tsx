export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <header className="border-b border-white/[0.07] bg-[#08080a] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {eyebrow ? (
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-accent-blue">{eyebrow}</p>
        ) : null}
        <h1 className="font-display mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-fg sm:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-zinc-400">{description}</p>
        ) : null}
      </div>
    </header>
  );
}
