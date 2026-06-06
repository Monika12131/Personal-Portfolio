import React from 'react';
import { motion } from 'framer-motion';
import FadeIn from './FadeIn';

export default function SkillsSection() {
  const skills = [
    {
      name: 'HTML',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg',
      color: '#E34C26',
    },
    {
      name: 'Tailwind CSS',
      logo: 'https://d2ooyrflu7lhqd.cloudfront.net/Tailwind_CSS_Logo_svg_8b0ad2e3d4.png',
      color: '#563D7C',
    },
    {
      name: 'JavaScript',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
      color: '#F7DF1E',
    },
    {
      name: 'React',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
      color: '#61DAFB',
    },
    {
      name: 'Node.js',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg',
      color: '#339933',
    },
    {
      name: 'Express',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg',
      color: '#000000',
    },
    {
      name: 'MongoDB',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg',
      color: '#13AA52',
    },
    {
      name: 'Figma',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg',
      color: '#F24E1E',
    },
    {
      name: 'Framer',
      logo: 'https://cdn.icon-icons.com/icons2/2429/PNG/512/framer_logo_icon_147284.png',
      color: '#0055FF',
    },
    {
      name: 'Canva',
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/canva/canva-original.svg',
      color: '#00C4CC',
    },
  ];

  return (
    <section className="bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32">
      {/* Heading */}
      <FadeIn delay={0} duration={0.7} y={40} as="div">
        <h2
          className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-20 sm:mb-24 md:mb-32"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Skills
        </h2>
      </FadeIn>

      {/* Skills Grid */}
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 sm:gap-8 md:gap-10">
          {skills.map((skill, index) => (
            <FadeIn
              key={skill.name}
              delay={index * 0.08}
              duration={0.7}
              y={20}
              as="div"
            >
              <motion.div
                className="flex flex-col items-center gap-4 p-6 sm:p-8 rounded-3xl bg-[#0C0C0C] border border-[#D7E2EA]/20 hover:border-[#D7E2EA] transition-all duration-300 group cursor-pointer"
                whileHover={{ scale: 1.07, borderColor: skill.color }}
                transition={{
                  type: 'spring',
                  stiffness: 400,
                  damping: 17,
                }}
              >
                {/* Logo */}
                <div className="w-16 sm:w-20 h-16 sm:h-20 relative">
                  <img
                    src={skill.logo}
                    alt={skill.name}
                    className="w-full h-full object-contain filter group-hover:drop-shadow-lg transition-all duration-300"
                    style={{
                      filter: 'drop-shadow(0 0 0px transparent)',
                    }}
                    loading="lazy"
                  />
                </div>

                {/* Name */}
                <p className="text-[#D7E2EA] font-medium text-center text-sm sm:text-base uppercase tracking-wider group-hover:text-white transition-colors duration-300">
                  {skill.name}
                </p>

                {/* Hover Glow Effect */}
                <div
                  className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-xl pointer-events-none"
                  style={{ backgroundColor: skill.color }}
                />
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
