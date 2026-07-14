import React from 'react';
import { Briefcase, Github, Linkedin } from 'lucide-react';
import FadeIn from './FadeIn';

function SocialLink({ href, label, Icon }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="group flex h-12 w-12 items-center justify-center rounded-full border border-white/10 text-[#9CA3AF] transition duration-300 hover:border-cyan-400 hover:text-cyan-300 hover:shadow-[0_0_30px_rgba(34,211,238,0.18)]"
    >
      <Icon className="h-5 w-5" />
    </a>
  );
}

export default function ContactSection() {
  return (
    <section id="contact" className="relative overflow-hidden bg-[#0C0C0C] py-10 sm:py-28 lg:py-5">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-80 w-[520px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-[380px] w-[380px] rounded-full bg-slate-700/20 blur-3xl" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100vh-5rem)] max-w-7xl flex-col items-center justify-center px-6 sm:px-8 lg:px-10">
        <FadeIn delay={0.1} duration={0.75} y={40} as="div">
          <div className="text-center">
            <p className="text-cyan-300/70 uppercase tracking-[0.35em] text-sm sm:text-base mb-6">
              let’s build something unforgettable
            </p>
            <h2
              className="font-black uppercase tracking-[-0.08em] text-white"
              style={{ fontSize: 'clamp(2.8rem, 5.5vw, 4.2rem)', lineHeight: 0.92,letterSpacing:3 }}
            >
              GET IN TOUCH
            </h2>
            <p className="mx-auto mt-8 max-w-3xl text-[#C7D0DB] text-xs sm:text-base md:text-xl leading-6 sm:leading-8 md:leading-9">
              I’m currently open to Job, Internship opportunities, full stack roles, freelance projects, and creative collaborations. Feel free to reach out if you want to work together or discuss ideas.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.2} duration={0.75} y={40} as="div">
          <a
            href="mailto:moni.kaaa12131@gmail.com"
            className="group mt-12 inline-flex items-center justify-center rounded-full border border-cyan-400/70 px-6 sm:px-12 py-3 sm:py-4 text-xs sm:text-sm uppercase tracking-[0.35em] text-white transition duration-300 hover:border-cyan-300 hover:text-cyan-100 hover:shadow-[0_0_30px_rgba(34,211,238,0.22)]"
          >
            Say Hello
          </a>
        </FadeIn>

        <FadeIn delay={0.15} duration={0.75} y={40} as="div">
          <div className="mt-10 flex flex-col items-center gap-6 lg:hidden">
            <div className="flex items-center gap-4">
              <SocialLink
                href="https://www.linkedin.com/in/monika-kumari13/"
                label="LinkedIn"
                Icon={Linkedin}
              />
              <SocialLink href="https://www.behance.net/monikakumari54" label="Behance" Icon={Briefcase} />
              <SocialLink href="https://github.com/Monika12131" label="GitHub" Icon={Github} />
            </div>
            <a
              href="mailto:moni.kaaa12131@gmail.com"
              className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#94A3B8] transition duration-300 hover:text-cyan-300"
            >
              moni.kaaa12131@gmail.com
            </a>
          </div>
        </FadeIn>

        <FadeIn delay={0.25} duration={0.75} y={40} as="p">
          <p className="mt-20 text-center text-xs sm:text-sm uppercase tracking-[0.4em] text-[#8B95A1]">
            Built and designed by Monika
          </p>
        </FadeIn>

        <div className="pointer-events-none absolute left-6 top-1/2 hidden h-72 w-[1px] -translate-y-1/2 bg-white/10 lg:block" />
        <div className="pointer-events-none absolute right-6 top-1/2 hidden h-72 w-[1px] -translate-y-1/2 bg-white/10 lg:block" />

        <div className="absolute left-10 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-6 lg:flex">
          <span className="text-[#6B7280] uppercase tracking-[0.35em] text-[0.7rem]"></span>
          <div className="flex flex-col items-center gap-4">
            <SocialLink
              href="https://www.linkedin.com/in/monika-kumari13/"
              label="LinkedIn"
              Icon={Linkedin}
            />
            <SocialLink href="https://www.behance.net/monikakumari54" label="Behance" Icon={Briefcase} />
            <SocialLink href="https://github.com/Monika12131" label="GitHub" Icon={Github} />
          </div>
        </div>

        <div className="absolute right-1 top-1/2 hidden -translate-y-2 lg:flex\">
          <a
            href="mailto:moni.kaaa12131@gmail.com"
            className="rotate-90 origin-center text-xs sm:text-sm uppercase tracking-[0.35em] text-[#6B7280] transition duration-300 hover:text-cyan-300"
          >
            moni.kaaa12131@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
}
