import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import FadeIn from './FadeIn';
import LiveProjectButton from './LiveProjectButton';



export default function ProjectsSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const projects = [
    {
      name: 'Dice Arena',
      description:
        'Developed an interactive dice game using React.js, featuring random dice generation, score tracking, and efficient state management.',
      image:
        '/dicegame.png',
      stack: ['React', 'Javascript' ],
      live: 'https://dice-arenaa.vercel.app/',
    },
    {
      name: 'Grocery Store',
      description:
        'Built a full-stack grocery store web application using the MERN stack, enabling product browsing, shopping cart management, and order placement.',
      image:
        '/grocery.png',
      stack: ['Javascript','React.js', 'MongoDB', 'Node.js'],
      live: 'https://grocery-store-kappa-seven.vercel.app/',
    },
    {
      name: 'Do Track',
      description:
        'a task management application using React.js that allows users to create, delete, and organize tasks efficiently.',
      image:
        '/todo.png',
      stack: ['React', 'Javascript','Tailwind'],
      live: 'https://do-trackk.vercel.app/',
    },
    {
      name: 'Tool Verse',
      description:
        'An AI tool showcase platform built with React.js that allows users to discover, explore, search, and compare the latest AI tools through a modern, responsive, and user-friendly interface.',
      image:
        '/aitool.png',
      stack: ['React', 'Javascript', 'Tailwind css' ],
      live: 'https://tool-versee.vercel.app/',
    },
  ];

  const totalCards = projects.length;

  return (
    <section
      id="projects"
      ref={containerRef}
      className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 z-10 relative px-5 sm:px-8 md:px-10 pt-20"
    >
      {/* Heading */}
      <FadeIn delay={0} duration={0.7} y={40} as="div">
        <h2
          className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-20 sm:mb-24 md:mb-32"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Project
        </h2>
      </FadeIn>

      {/* Cards Container */}
      <div className="max-w-6xl mx-auto">
        {projects.map((project, index) => {
          const targetScale = 1 - (totalCards - 1 - index) * 0.03;
          const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);
          const y = index * 28;

          return (
            <motion.div
              key={project.name}
              style={{
                scale,
                top: `${y}px`,
              }}
              className="sticky top-32 mb-8 sm:mb-12"
            >
              <FadeIn delay={index * 0.15} duration={0.7} y={20} as="div">
                <div className="rounded-[30px] sm:rounded-[40px] md:rounded-[30px] border border-white/10 bg-[#0C0C0C] overflow-hidden h-full flex flex-col">
                  {/* Preview Image */}
                  <div className="relative w-full" style={{ height: 'clamp(220px, 38vw, 420px)' }}>
                    <img
                      src={project.image}
                      alt={`${project.name} preview`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute top-4 right-4 sm:top-6 sm:right-6">
                      <LiveProjectButton liveLink={project.live} />
                    </div>
                  </div>

                  {/* Text Content */}
                  <div className="p-3 sm:p-3 md:p-6 flex flex-col gap-3 sm:gap-5">
                    <h3
                      className="text-[#F5F5F5] font-black leading-tight tracking-tight"
                      style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}
                    >
                      {project.name}
                    </h3>

                    <p
                      className="text-[#9A9A9A] leading-relaxed max-w-xl"
                      style={{ fontSize: 'clamp(0.95rem, 1vw, 0.125rem)' }}
                    >
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 sm:gap-3 mt-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-full border border-white/15 text-[#D7E2EA] text-xs sm:text-sm font-mono "
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeIn>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom spacing */}
      <div className="h-500 " />
    </section>
  );
}