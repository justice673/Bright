const aboutTitle = "Software Developer & Problem Solver";

const aboutBody =
  "Full‑stack software developer crafting modern web applications with React, Next.js, and Node.js. I focus on scalable architecture, high performance, and building interfaces that feel clean, intuitive, and deliberate.";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative flex w-full justify-center bg-black py-24 text-white"
    >
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-8 px-6 text-center">
        <h2 className="text-3xl font-semibold leading-tight text-white md:text-4xl lg:text-5xl">
          {aboutTitle}
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-zinc-300 md:text-lg">
          {aboutBody}
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
          <button className="inline-flex items-center justify-center rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-black shadow-[0_0_35px_rgba(255,255,255,0.35)] transition hover:bg-zinc-200">
            View Projects
          </button>
          <button className="group relative overflow-hidden rounded-full border border-white/40 px-6 py-2.5 text-sm font-semibold text-zinc-100 backdrop-blur-sm transition hover:border-white">
            <span className="absolute inset-0 translate-y-[-100%] bg-white transition-transform duration-300 group-hover:translate-y-0" />
            <span className="relative z-10 transition-colors duration-300 group-hover:text-black">
              View Resume
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}


