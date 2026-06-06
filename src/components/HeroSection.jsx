import React, { useEffect, useState } from "react";
import ContactButton from './ContactButton';
import Magnet from './Magnet';
import FadeIn from './FadeIn';
import image from '../assest/image.png'

export default function HeroSection() {
  const roles = ["FULL-STACK DEVELOPER ", "UI/UX DESIGNER "];

  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setText(currentRole.substring(0, text.length + 1));

        if (text === currentRole) {
          setTimeout(() => {
            setIsDeleting(true);
          }, 1200);
        }
      } else {
        setText(currentRole.substring(0, text.length - 1));

        if (text === "") {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex]);
  return (
    <section className="h-screen flex flex-col bg-[#0C0C0C] overflow-x-clip">
      {/* Navbar */}
      <FadeIn delay={0} duration={0.7} y={-20} as="nav">
        <nav className="flex justify-between items-center px-6 md:px-10 pt-6 md:pt-8">
          <div className="text-[#D7E2EA] font-medium uppercase tracking-wider" style={{ fontSize: 'clamp(0.75rem, 1.6vw, 6rem)' }}>
            👩‍💻
          </div>
          <div className="flex gap-3 md:gap-12 lg:gap-16">
            {['About', 'Experience', 'Projects', 'Contact'].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-[#D7E2EA] font-medium uppercase tracking-wider transition-opacity duration-200 hover:opacity-70"
                style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.4rem)' }}
              >
                {link}
              </a>
            ))}
          </div>
        </nav>
      </FadeIn>

      {/* Main Content Container */}
      <div className="flex-1 flex flex-col justify-between relative">
        {/* Hero Heading */}
       <section className="min-h-screen bg-[#0C0C0C] flex items-center px-6 md:px-10 overflow-hidden">
      <div>

        {/* Small Intro Text */}
        <p className="text-[#A7B3C0] text-lg md:text-2xl mb-4 uppercase tracking-[0.2em]">
           HI, I'M
        </p>

        {/* Big Heading */}
        <h1
          className="
            text-[#A7B3C0]
            font-black
            uppercase
            leading-[0.9]
            tracking-[-0.06em]
            
          "
          style={{
            fontSize: "clamp(2rem, 15vw, 12rem)",
          }}
        >
         
          
          MONIKA
        </h1>

        {/* Typing Animation */}
        <h2
          className="
            text-[#779ac0] text-lg md:text-2xl mb-4 uppercase tracking-[0.2em] mt-5
          "
          style={{
            fontSize: "clamp(2rem, 2vw, 6rem)",
          }}
        >
          {text}
          <span className="animate-pulse">|</span>
        </h2>

      </div>
   

        
         </section>

        {/* Mobile Portrait */}
       

        {/* Bottom Bar */}
        <div className="flex justify-between items-end pb-7 sm:pb-8 md:pb-10">
          <FadeIn delay={0.35} duration={0.7} y={20}>
            <p
              className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px]"
              style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
            >
              a 3d creator driven by crafting striking and unforgettable projects
            </p>
          </FadeIn>
          <FadeIn delay={0.5} duration={0.7} y={20}>
            <ContactButton />
          </FadeIn>
        </div>
      </div>

      {/* Hero Portrait - Fade In */}
      <FadeIn delay={0.6} duration={0.7} y={30} as="div">
        <div className="hidden" />
      </FadeIn>
    </section>
  );
}
