import React from 'react';

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
  tags: string[];
  isFeatured?: boolean;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  icon,
  title,
  description,
  tags,
  isFeatured = false,
}) => {
  return (
    <div
      className={`card-minimal p-8 flex flex-col justify-between ${
        isFeatured ? 'border-t-4 border-t-[#FF6600]' : ''
      }`}
    >
      <div>
        <span
          className={`material-symbols-outlined text-4xl mb-6 ${
            isFeatured ? 'text-[#FF6600]' : 'text-primary'
          }`}
          style={{ fontVariationSettings: '"FILL" 0' }}
        >
          {icon}
        </span>
        <h3 className="text-xl md:text-2xl font-semibold text-primary mb-4">
          {title}
        </h3>
        <p className="font-body text-sm md:text-base text-on-surface-variant mb-6 leading-relaxed">
          {description}
        </p>
      </div>
      <div className="flex flex-wrap gap-2 mt-auto">
        {tags.map((tag) => (
          <span
            key={tag}
            className="bg-[#4FC3F7]/10 text-primary-container px-3 py-1 rounded font-label text-xs font-medium"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export const Services: React.FC = () => {
  const servicesData = [
    {
      icon: 'web',
      title: 'Desarrollo Web',
      description: 'Arquitecturas frontend y backend modernas, diseñadas para la velocidad, SEO y escalabilidad global.',
      tags: ['React', 'Node.js'],
      isFeatured: false,
    },
    {
      icon: 'smartphone',
      title: 'Apps Móviles',
      description: 'Aplicaciones nativas y multiplataforma con interfaces pulidas que ofrecen experiencias fluidas en iOS y Android.',
      tags: ['Flutter', 'React Native'],
      isFeatured: true,
    },
    {
      icon: 'design_services',
      title: 'UI/UX Design',
      description: 'Interfaces limpias, interactivas y profesionales basadas en sistemas de diseño consistentes y enfocados en la usabilidad.',
      tags: ['Figma', 'Design Systems'],
      isFeatured: false,
    },
    {
      icon: 'precision_manufacturing',
      title: 'Automatizaciones',
      description: 'Optimización de procesos empresariales mediante integraciones a la medida y flujos de trabajo automatizados.',
      tags: ['Python', 'Zapier'],
      isFeatured: false,
    },
  ];

  return (
    <section
      className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-24 border-t border-outline-variant/30 text-left"
      id="servicios"
    >
      <div className="mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
          Servicios
        </h2>
        <p className="font-body text-base md:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
          Soluciones de desarrollo integrales centradas en el rendimiento, la seguridad y la experiencia óptima del usuario.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {servicesData.map((service, index) => (
          <ServiceCard
            key={index}
            icon={service.icon}
            title={service.title}
            description={service.description}
            tags={service.tags}
            isFeatured={service.isFeatured}
          />
        ))}
      </div>
    </section>
  );
};
