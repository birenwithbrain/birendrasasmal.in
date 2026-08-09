const stats = [
  {
    label: "Projects",
    value: "0",
  },
  {
    label: "AWS Labs",
    value: "0",
  },
  {
    label: "Articles",
    value: "0",
  },
  {
    label: "Certifications",
    value: "0",
  },
];

export function CommandCenter() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-8">
        <p className="font-mono text-sm text-muted-foreground">
          DevOps Command Center
        </p>

        <h2 className="mt-2 text-3xl font-semibold tracking-tight">
          Building in public.
        </h2>

        <p className="mt-3 max-w-2xl text-muted-foreground">
          A live snapshot of my engineering journey, projects, labs, and
          continuous learning.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-border bg-card p-6"
          >
            <p className="text-sm text-muted-foreground">{stat.label}</p>

            <p className="mt-3 text-4xl font-semibold tracking-tight">
              {stat.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}