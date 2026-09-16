export function PageShell({
  title,
  lead,
  updated,
  children,
}: {
  title: string;
  lead?: string;
  updated?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold text-ink md:text-4xl">{title}</h1>
      {lead && <p className="mt-3 text-ink/70">{lead}</p>}
      {updated && <p className="mt-2 text-xs text-ink/45">עודכן לאחרונה: ספטמבר 2025</p>}
      <div className="mt-8 space-y-6 leading-relaxed text-ink/80">{children}</div>
    </div>
  );
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-semibold text-ink">{title}</h2>
      {children}
    </section>
  );
}

export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pe-5">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
