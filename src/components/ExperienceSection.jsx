import React from 'react';
import { motion } from 'framer-motion';
import FadeIn from './FadeIn';

export default function ExperienceSection() {
  const experiences = [
    {
      id: 1,
      role: 'Full Stack Developer Intern',
      company: 'Sortiq Solutions Pvt. Ltd.',
      duration: 'Jan 2026 – Present',
      description: [
        'Working on frontend and backend development tasks',
        'Building responsive UI components and improving user experience',
        'Working with React, JavaScript, APIs, and modern web technologies',
        'Collaborating with the development team on real-world projects',
      ],
    },
  ];

  return (
    <section id="experience" className="bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32">
      {/* Heading */}
      <FadeIn delay={0} duration={0.7} y={40} as="div">
        <h2
          className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-20 sm:mb-24 md:mb-32 text-[#D7E2EA]"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Experience
        </h2>
      </FadeIn>

      {/* Experience Timeline */}
      <div className="max-w-8xl mx-auto ">
        {/* Timeline Container */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-[#D7E2EA]/30 to-[#D7E2EA]/10" />

          {/* Experience Items */}
          <div className="space-y-12 md:space-y-16">
            {experiences.map((exp, index) => (
              <div key={exp.id} className="relative">
                {/* Timeline Dot */}
                <FadeIn delay={0.2} duration={0.7} as="div">
                  <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 top-0 z-10">
                    <motion.div
                      className="w-4 h-4 rounded-full bg-[#D7E2EA] shadow-lg shadow-[#D7E2EA]/50"
                      whileInView={{ scale: 1.2 }}
                      transition={{ duration: 0.5 }}
                      viewport={{ once: true }}
                    />
                  </div>
                </FadeIn>

                {/* Card Content */}
                <FadeIn delay={0.3} duration={0.7} y={30} as="div">
                  <motion.div
                    className="md:w-1/2 md:ml-auto md:pr-12 group cursor-pointer"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                  >
                    <div className="bg-[#0C0C0C] border border-[#D7E2EA]/20 rounded-2xl p-6 sm:p-8 md:p-10 hover:border-[#D7E2EA]/60 transition-all duration-500 relative overflow-hidden">
                      {/* Gradient Background Accent */}
                      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#D7E2EA]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                      {/* Content */}
                      <div>
                        {/* Duration */}
                        <FadeIn delay={0.4} duration={0.6} as="div">
                          <span className="inline-block px-3 py-1 rounded-full bg-[#D7E2EA]/10 text-[#D7E2EA]/70 text-xs sm:text-sm font-medium tracking-wide mb-4 group-hover:bg-[#D7E2EA]/20 transition-colors duration-300">
                            {exp.duration}
                          </span>
                        </FadeIn>

                        {/* Role */}
                        <FadeIn delay={0.45} duration={0.6} as="div">
                          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#D7E2EA] mb-2 group-hover:text-white transition-colors duration-300">
                            {exp.role}
                          </h3>
                        </FadeIn>

                        {/* Company */}
                        <FadeIn delay={0.5} duration={0.6} as="div">
                          <p className="text-base sm:text-lg text-[#D7E2EA]/70 font-medium mb-6 group-hover:text-[#D7E2EA] transition-colors duration-300">
                            {exp.company}
                          </p>
                        </FadeIn>

                        {/* Description */}
                        <FadeIn delay={0.55} duration={0.6} as="div">
                          <div className="space-y-3">
                            {exp.description.map((point, idx) => (
                              <motion.div
                                key={idx}
                                className="flex gap-3 items-start"
                                initial={{ opacity: 0, x: -10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{
                                  delay: 0.6 + idx * 0.08,
                                  duration: 0.6,
                                  ease: [0.25, 0.1, 0.25, 1],
                                }}
                                viewport={{ once: true, margin: '50px', amount: 0 }}
                              >
                                {/* Bullet Point */}
                                <div className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-[#D7E2EA]/50 mt-2 group-hover:bg-[#D7E2EA] transition-colors duration-300" />
                                
                                {/* Text */}
                                <p className="text-sm sm:text-base text-[#D7E2EA]/70 leading-relaxed group-hover:text-[#D7E2EA]/80 transition-colors duration-300">
                                  {point}
                                </p>
                              </motion.div>
                            ))}
                          </div>
                        </FadeIn>
                      </div>

                      {/* Hover Glow Effect */}
                      <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-[#D7E2EA]/5 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none blur-xl" />
                    </div>
                  </motion.div>
                </FadeIn>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Accent Line */}
      <FadeIn delay={0.8} duration={0.7} as="div">
        <div className="max-w-4xl mx-auto mt-16 sm:mt-20 md:mt-24 h-px bg-gradient-to-r from-transparent via-[#D7E2EA]/30 to-transparent" />
      </FadeIn>
    </section>
  );
}
