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
      number: '01',
      name: 'Grocery Store',
      category: 'Client',
      images: {
        col1_1: 'https://images.unsplash.com/photo-1542838132-92c53300491e?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Z3JvY2VyeSUyMHN0b3JlfGVufDB8fDB8fHww',
        col1_2: 'https://images.unsplash.com/photo-1516594798947-e65505dbb29d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Dhttps://plus.unsplash.com/premium_photo-1664391960037-8aefeab6482b?q=80&w=763&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Dhttps://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
        col2: 'https://images.unsplash.com/photo-1628102491629-778571d893a3?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
       },
       live:'https://grocery-store-kappa-seven.vercel.app/'
    },
    {
      number: '02',
      name: 'ToDo Web App',
      category: 'Personal',
      images: {
        col1_1: 'https://plus.unsplash.com/premium_photo-1669904022315-359805c8c9c2?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Dhttps://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
        col1_2: 'https://images.unsplash.com/photo-1512314889357-e157c22f938d?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Dhttps://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
        col2: 'https://plus.unsplash.com/premium_photo-1706191097438-a86238a40cfd?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Dhttps://plus.unsplash.com/premium_photo-1706191097326-cd317671d1fb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Dhttps://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85',
      },
      live:'https://do-trackk.vercel.app/'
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
              key={project.number}
              style={{
                scale,
                top: `${y}px`,
              }}
              className="sticky top-32  mb-8 sm:mb-12"
            >
              <FadeIn delay={index * 0.15} duration={0.7} y={20} as="div">
                <div className="rounded-[30px] sm:rounded-[50px] md:rounded-[30px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 h-full flex flex-col">
                  {/* Top Section */}
                  <div className="flex justify-between items-start gap-8 sm:gap-3 mb-6 sm:mb-8">
                    <div className="flex flex-col gap-2 flex-1">
                      <div
                        className="text-[#D7E2EA] font-black leading-none tracking-tight"
                        style={{ fontSize: 'clamp(2rem, 8vw, 120px)' }}
                      >
                        {project.number}
                      </div>
                      <div className="flex gap-3 sm:gap-4 items-start">
                        <div className="text-[#D7E2EA] text-xs sm:text-sm uppercase tracking-widest opacity-60 whitespace-nowrap">
                          {project.category}
                        </div>
                        <h3
                          className="text-[#D7E2EA] font-medium uppercase "
                          style={{ fontSize: 'clamp(1rem, 2.2vw, 2rem)' }}
                        >
                          {project.name}
                        </h3>
                      </div>
                    </div>
                    <LiveProjectButton liveLink={project.live} />
                  </div>

                  {/* Image Grid */}
                  <div className="flex gap-3 flex-1">
                    {/* Left Column - 2 stacked images */}
                    <div className="w-[40%] h-[60%] flex flex-col gap-3">
                      <img
                        src={project.images.col1_1}
                        alt={`${project.name} preview 1`}
                        className="rounded-[20px] sm:rounded-[20px] md:rounded-[20px] object-cover w-full flex-1"
                        style={{ height: 'clamp(130px, 16vw, 230px)' }}
                        loading="lazy"
                      />
                      <img
                        src={project.images.col1_2}
                        alt={`${project.name} preview 2`}
                        className="rounded-[20px] sm:rounded-[20px] md:rounded-[20px] object-cover w-full flex-1"
                        style={{ height: 'clamp(160px, 22vw, 340px)' }}
                        loading="lazy"
                      />
                    </div>

                    {/* Right Column - 1 tall image */}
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
          );
        })}
      </div>

      {/* Bottom spacing */}
      <div className="  h-300 lg:h-screen" />
    </section>
  );
}
