import React from 'react';
import HeroSection from './components/HeroSection';
import MarqueeSection from './components/MarqueeSection';
import AboutSection from './components/AboutSection';
import ExperienceSection from './components/ExperienceSection';
import ServicesSection from './components/ServicesSection';
import ProjectsSection from './components/ProjectsSection';
import UIUXProjectsSection from './components/UIUXProjectsSection';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';
import ProjectSectionnew from './components/Projectsectionnew';

export default function App() {
  return (
    <main
      className="bg-[#0C0C0C]"
      style={{
        overflowX: 'clip',
      }}
    >
      <HeroSection />
      
      <AboutSection />
      <ExperienceSection />
      
      <SkillsSection />
       
      
      <ProjectSectionnew/>
      <UIUXProjectsSection /> 
      <ContactSection />
    </main>
  );
}
