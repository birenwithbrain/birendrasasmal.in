import { projects } from "@/data/projects";

export function CommandCenter() {
  const snapshot = [
    {
      label: "Projects",
      value: String(projects.length),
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
      className="relative mx-auto max-w-7xl px-6 py-16"
    >
      <div className="mb-8">
        <h2 id="command-center-title" className="text-3xl font-semibold tracking-tight text-white">
          Building through practice.
        </h2>
        <p className="mt-3 max-w-2xl text-slate-400">
          A grounded overview of the work and technical areas represented on this site.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {snapshot.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-slate-800 bg-slate-900/75 p-6 transition-colors hover:border-slate-700 hover:bg-slate-900"
          >
            <p className="text-sm text-slate-400">{item.label}</p>
            <p className="mt-3 text-2xl font-semibold tracking-tight text-white">{item.value}</p>
            <p className="mt-2 text-sm text-slate-400">{item.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
