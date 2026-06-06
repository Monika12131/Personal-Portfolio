import React from 'react';
import FadeIn from './FadeIn';
import AnimatedText from './AnimatedText';
import ContactButton from './ContactButton';

export default function AboutSection() {
 

  return (
    <section id="about" className="min-h-screen flex flex-col items-center justify-center bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 relative ">
      

      {/* Content Container */}
      <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16 relative z-10 max-w-4xl">
        {/* Heading */}
        <FadeIn delay={0} duration={0.7} y={40}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-center"
            style={{ fontSize: 'clamp(3rem, 12vw, 100px)' }}
          >
            About me
          </h2>
        </FadeIn>

        {/* Text Block */}
        <div className="flex flex-col gap-16 sm:gap-20 md:gap-24 items-center">
          <AnimatedText text="I’m a Fullstack developer and UI/UX enthusiast focused on building clean, responsive, and user-friendly web experiences using React, JavaScript, Tailwind CSS, Express , MongoDB and modern tools. I enjoy turning ideas into visually appealing and functional interfaces while continuously improving my design and development skills." />

          {/* Contact Button */}
          <FadeIn delay={0.2} duration={0.7} y={20}>
            <ContactButton />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
