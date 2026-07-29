import React, { useRef } from 'react';
import FadeIn from './FadeIn';
import LiveProjectButton from './LiveProjectButton';

import { motion, useScroll,useTransform  } from 'framer-motion';

export default function UIUXProjectsSection() {
  const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
      target: containerRef,
      offset: ['start start', 'end end'],
    });

  const uiuxProjects = [
      {
      name: 'Living Canvas',
      description:
        'An interior design website built with React.js showcasing premium home décor and modern living spaces.',
      image:
        '/livingcanvas.png',
      stack: ['Figma', 'Framer' ,'React.js' ],
      live: 'https://livingcanvass.lovable.app/',
    },
    {
      name: 'Grocery Store',
      description:
        'Designed a clean, responsive grocery shopping interface focused on intuitive navigation and a seamless user experience.',
      image:
        '/uigrocery.png',
      stack: ['Figma', 'Framer'  ],
      live: 'https://www.behance.net/gallery/250659591/Grocery-Store',
    },
  
    
  ];
  const totalCards = uiuxProjects.length;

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
              UI UX Design
            </h2>
          </FadeIn>
    
          {/* Cards Container */}
          <div className="max-w-5xl mx-auto">
            {uiuxProjects.map((project, index) => {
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
                              className="px-4 py-2 rounded-full border border-white/15 text-[#D7E2EA] text-xs sm:text-sm font-mono tracking-wide"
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
          <div className="h-150 " />
        </section>
  );
}