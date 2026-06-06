import React from 'react';
import FadeIn from './FadeIn';

export default function ServicesSection() {
  const services = [
    {
      number: '01',
      name: '3D Modeling',
      description: 'Creation of detailed objects, characters, or environments tailored to specific client needs, ideal for games, products, and visualizations.',
    },
    {
      number: '02',
      name: 'Rendering',
      description: 'High-quality, photorealistic renders that showcase designs with custom lighting, textures, and materials to bring concepts to life.',
    },
    {
      number: '03',
      name: 'Motion Design',
      description: 'Dynamic animations and motion graphics that add energy and storytelling to brands, products, and digital experiences.',
    },
    {
      number: '04',
      name: 'Branding',
      description: 'Crafting cohesive visual identities -- from logos to full brand systems -- that communicate a clear and memorable presence.',
    },
    {
      number: '05',
      name: 'Web Design',
      description: 'Designing clean, modern, and conversion-focused websites with attention to layout, typography, and user experience.',
    },
  ];

  return (
    <section className="bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32">
      {/* Heading */}
      <FadeIn delay={0} duration={0.7} y={40}>
        <h2
          className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Services
        </h2>
      </FadeIn>

      {/* Services List */}
      <div className="max-w-5xl mx-auto">
        {services.map((service, idx) => (
          <FadeIn
            key={service.number}
            delay={idx * 0.1}
            duration={0.7}
            y={20}
            as="div"
          >
            <div
              className={`flex gap-8 sm:gap-12 md:gap-16 py-8 sm:py-10 md:py-12 ${
                idx !== services.length - 1 ? 'border-b border-[rgba(12,12,12,0.15)]' : ''
              }`}
            >
              {/* Number */}
              <div
                className="text-[#0C0C0C] font-black leading-none tracking-tight flex-shrink-0"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {service.number}
              </div>

              {/* Content */}
              <div className="flex flex-col gap-2 sm:gap-3 flex-1">
                <h3
                  className="text-[#0C0C0C] font-medium uppercase"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {service.name}
                </h3>
                <p
                  className="text-[#0C0C0C] font-light leading-relaxed opacity-60 max-w-2xl"
                  style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                >
                  {service.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
