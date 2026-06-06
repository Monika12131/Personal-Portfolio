import React from 'react';
import FadeIn from './FadeIn';
import LiveProjectButton from './LiveProjectButton';

export default function DevProjectsSection() {
  const devProjects = [
    {
      number: '01',
      name: 'E-Commerce Platform',
      category: 'Full Stack',
      tech: 'React, Node.js, MongoDB, Express',
      images: {
        col1_1: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
        col1_2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
        col2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85',
      },
    },
    {
      number: '02',
      name: 'Dashboard Analytics',
      category: 'Web App',
      tech: 'React, Express, PostgreSQL',
      images: {
        col1_1: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
        col1_2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
        col2: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85',
      },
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
          Dev Projects
        </h2>
      </FadeIn>

      {/* Cards Container */}
      <div className="max-w-6xl mx-auto space-y-8 sm:space-y-12">
        {devProjects.map((project, index) => (
          <FadeIn key={project.number} delay={index * 0.15} duration={0.7} y={20} as="div">
            <div className="rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8">
              {/* Top Section */}
              <div className="flex justify-between items-start gap-4 sm:gap-6 mb-6 sm:mb-8">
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
                    <div className="flex flex-col gap-1">
                      <h3
                        className="text-[#D7E2EA] font-medium uppercase"
                        style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                      >
                        {project.name}
                      </h3>
                      <p className="text-[#D7E2EA] font-light text-xs sm:text-sm opacity-50">
                        {project.tech}
                      </p>
                    </div>
                  </div>
                </div>
                <LiveProjectButton />
              </div>

              {/* Image Grid */}
              <div className="flex gap-3">
                {/* Left Column - 2 stacked images */}
                <div className="w-[40%] flex flex-col gap-3">
                  <img
                    src={project.images.col1_1}
                    alt={`${project.name} preview 1`}
                    className="rounded-[40px] sm:rounded-[50px] md:rounded-[60px] object-cover w-full flex-1"
                    style={{ height: 'clamp(130px, 16vw, 230px)' }}
                    loading="lazy"
                  />
                  <img
                    src={project.images.col1_2}
                    alt={`${project.name} preview 2`}
                    className="rounded-[40px] sm:rounded-[50px] md:rounded-[60px] object-cover w-full flex-1"
                    style={{ height: 'clamp(160px, 22vw, 340px)' }}
                    loading="lazy"
                  />
                </div>

                {/* Right Column - 1 tall image */}
                <div className="w-[60%]">
                  <img
                    src={project.images.col2}
                    alt={`${project.name} preview 3`}
                    className="rounded-[40px] sm:rounded-[50px] md:rounded-[60px] object-cover w-full h-full"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
