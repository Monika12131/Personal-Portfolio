import React, { useRef } from 'react';
import FadeIn from './FadeIn';
import LiveProjectButton from './LiveProjectButton';

import { motion, useScroll } from 'framer-motion';

export default function UIUXProjectsSection() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const uiuxProjects = [
    {
      number: '01',
      name: 'Grocery Store',
      category: 'UI/UX',
      tools: 'Figma, Framer',
      images: {
        col1_1:
          'https://plus.unsplash.com/premium_photo-1683121938935-118d0a16a469?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        col1_2:
          'https://plus.unsplash.com/premium_photo-1663039978847-63f7484bf701?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        col2:
          'https://images.unsplash.com/photo-1601598851547-4302969d0614?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      },
      live:'https://www.behance.net/gallery/250659591/Grocery-Store',
    },
    
  ];

  return (
    <section
      ref={containerRef}
      className="bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-10 sm:py-24 md:py-1"
    >
      {/* Heading */}
      <FadeIn delay={0} duration={0.7} y={40} as="div">
        <h2
          className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-20 sm:mb-24 md:mb-32 text-[#D7E2EA]"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          UI/UX Design
        </h2>
      </FadeIn>

      {/* Cards Container */}
      <div className="max-w-6xl mx-auto space-y-8 sm:space-y-8 h-xl
      ">
        {uiuxProjects.map((project, index) => (
          <motion.div
            key={project.number}
            className="sticky top-32"
          >
            <FadeIn
              delay={index * 0.15}
              duration={0.7}
              y={20}
              as="div"
            >
              <div className="rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8">
                {/* Top Section */}
                <div className="flex justify-between items-start gap-4 sm:gap-6 mb-6 sm:mb-8">
                  <div className="flex gap-3 sm:gap-4 items-start">
                    <div
                        className="text-[#D7E2EA] font-black leading-none tracking-tight"
                        style={{ fontSize: 'clamp(2rem, 8vw, 120px)' }}
                      >
                        {project.number}
                      </div>

                    <div className="flex flex-col gap-1">
                      <h3
                        className="text-[#D7E2EA] font-medium uppercase"
                        style={{
                          fontSize: 'clamp(1rem, 2.2vw, 2.1rem)',
                        }}
                      >
                        {project.name}
                      </h3>

                      <p className="text-[#D7E2EA] font-light text-xs sm:text-sm opacity-50">
                        {project.tools}
                      </p>
                    </div>
                  </div>

                  <div className="text-[#D7E2EA] text-xl font-bold">
                    {/* {project.number} */}
                  </div>

                  <LiveProjectButton liveLink={project.live}/>
                </div>

                {/* Image Grid */}
                <div className="flex gap-3">
                  {/* Left Column */}
                  <div className="w-[40%] flex flex-col gap-3">
                    <img
                      src={project.images.col1_1}
                      alt={`${project.name} preview 1`}
                      className="rounded-[20px] sm:rounded-[20px] md:rounded-[20px] object-cover w-full flex-1"
                      style={{
                        height: 'clamp(130px, 16vw, 230px)',
                      }}
                      loading="lazy"
                    />

                    <img
                      src={project.images.col1_2}
                      alt={`${project.name} preview 2`}
                      className="rounded-[20px] sm:rounded-[20px] md:rounded-[20px] object-cover w-full flex-1"
                      style={{
                        height: 'clamp(160px, 22vw, 340px)',
                      }}
                      loading="lazy"
                    />
                  </div>

                  {/* Right Column */}
                  <div className="w-[60%]">
                    <img
                      src={project.images.col2}
                      alt={`${project.name} preview 3`}
                      className="rounded-[20px] sm:rounded-[20px] md:rounded-[20px] object-cover w-full h-full"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </FadeIn>
          </motion.div>
        ))}
      </div>

      {/* Bottom spacing */}
      <div className="h-20" />
    </section>
  );
}