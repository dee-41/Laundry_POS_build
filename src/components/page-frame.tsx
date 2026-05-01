export function PageFrame({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-6">
      <header className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.22)] backdrop-blur-2xl sm:p-7">
        <div className="space-y-3">
          <div className="text-xs uppercase tracking-[0.35em] text-cyan-300/80">{eyebrow}</div>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">{title}</h1>
          <p className="max-w-3xl text-base leading-7 text-white/60">{description}</p>
        </div>
      </header>

      {children}
    </section>
  );
}