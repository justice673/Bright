const frontendSkills = ["React", "Next.js", "TypeScript", "Tailwind CSS"];

const backendSkills = [
  "Node.js",
  "Express.js",
  "Nest.js",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
];

const toolsSkills = [
  "Shopify",
  "Docker",
  "Vercel",
  "Render",
];

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative w-full bg-black py-24 text-white"
    >
      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="mb-12 text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.35em] text-zinc-400">
            Skills & Technologies
          </p>
          <h2 className="text-3xl font-semibold text-white md:text-4xl lg:text-5xl">
            Technologies I Work With
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-black/40 p-6">
            <h3 className="mb-4 text-lg font-semibold text-white">Frontend</h3>
            <div className="flex flex-wrap gap-2">
              {frontendSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs text-zinc-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/40 p-6">
            <h3 className="mb-4 text-lg font-semibold text-white">Backend</h3>
            <div className="flex flex-wrap gap-2">
              {backendSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs text-zinc-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-black/40 p-6">
            <h3 className="mb-4 text-lg font-semibold text-white">
              Tools &amp; Platforms
            </h3>
            <div className="flex flex-wrap gap-2">
              {toolsSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs text-zinc-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

