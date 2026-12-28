import { getAllContent } from "@/lib/mdx";

export function CommandCenter() {
  const projectCount = getAllContent("projects").length;

  const snapshot = [
    {
      label: "Published projects",
      value: String(projectCount),
      detail: "Project case studies in this portfolio",
    },
    {
      label: "Primary focus",
      value: "Cloud & DevOps",
      detail: "Infrastructure, automation, and reliability",
    },
    {
      label: "Current toolkit",
      value: "AWS · Linux",
      detail: "Cloud foundations and systems",
    },
  ];

  return (
    <section
      aria-labelledby="command-center-title"
      className="mx-auto max-w-7xl px-6 py-16"
    >
      <div className="mb-8">
        <p className="font-mono text-sm text-muted-foreground">
          Portfolio Snapshot
        </p>

        <h2
          id="command-center-title"
          className="mt-2 text-3xl font-semibold tracking-tight"
        >
          Building through practice.
        </h2>

        <p className="mt-3 max-w-2xl text-muted-foreground">
          A grounded overview of the work and technical areas represented on
          this site.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {snapshot.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-border bg-card p-6"
          >
            <p className="text-sm text-muted-foreground">{item.label}</p>
            <p className="mt-3 text-2xl font-semibold tracking-tight">
              {item.value}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              {item.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
