'use client';

import Image from "next/image";
import { ArrowRight, Github, Linkedin } from "lucide-react";
import TextType from "./TextType";

const roles = [
  "Full Stack Developer",
  "Web Developer",
  "AI Enthusiast",
];

const DemoOne = () => {

  return (
    <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-black text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.12)_0,_transparent_45%),radial-gradient(circle_at_bottom,_rgba(0,0,0,1)_0,_#020617_55%)]" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center gap-16 px-6 py-16 md:flex-row md:items-center md:justify-between lg:gap-24">
        <div className="max-w-xl text-left">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.35em] text-zinc-300">
            Dalton • Portfolio
          </p>

          <h1 className="mb-2 text-4xl font-semibold leading-tight text-white md:text-5xl lg:text-5xl">
            <span className="block text-white whitespace-nowrap">Mbeng Thelvis Bright</span>
            <span className="block whitespace-nowrap bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
              <TextType 
                text={roles}
                typingSpeed={75}
                pauseDuration={1500}
                showCursor={true}
                cursorCharacter="|"
              />
            </span>
          </h1>

          <p className="mb-8 text-base leading-relaxed text-zinc-300 md:text-lg">
            I craft digital experiences with clean code, modern design, and a
            passion for performance. Let&apos;s build something amazing
            together.
          </p>

          <div className="mb-8 flex flex-wrap items-center gap-4">
            <button className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-black shadow-[0_0_35px_rgba(255,255,255,0.35)] transition hover:bg-zinc-200">
              View Projects
              <ArrowRight className="h-4 w-4" />
            </button>
            <button className="group relative overflow-hidden rounded-full border border-white/40 px-6 py-2.5 text-sm font-semibold text-zinc-100 backdrop-blur-sm transition hover:border-white">
              <span className="absolute inset-0 translate-y-[-100%] bg-white transition-transform duration-300 group-hover:translate-y-0" />
              <span className="relative z-10 transition-colors duration-300 group-hover:text-black">
                Contact Me
              </span>
            </button>
          </div>

          <div className="flex items-center gap-4 text-sm text-zinc-400">
            <span className="text-xs uppercase tracking-[0.25em] text-zinc-500">
              Connect
            </span>
            <a
              href="https://github.com/Daltonk200"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900/60 text-zinc-200 transition hover:border-white hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/mbeng-bright-041b582a0"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900/60 text-zinc-200 transition hover:border-white hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="relative flex justify-center md:justify-end">
          <div className="relative h-64 w-64 overflow-hidden rounded-full border border-white/40 bg-gradient-to-br from-zinc-200/10 via-zinc-900 to-black shadow-[0_0_80px_rgba(255,255,255,0.3)] md:h-80 md:w-80">
            <Image
              src="/images/bright.jpeg"
              alt="Portrait of Mbeng Thelvis Bright"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export { DemoOne };

