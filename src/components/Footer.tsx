import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-surface-container-low w-full border-t border-outline-variant/30 mt-auto">
      <div className="flex flex-col md:flex-row justify-between items-center max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-12 gap-8 w-full">
        {/* Brand logo and tagline */}
        <div className="flex flex-col items-center md:items-start gap-3">
          <span className="text-2xl font-bold font-headline text-primary opacity-80 hover:opacity-100 transition-opacity">
            AltDevs
          </span>
          <span className="font-body text-xs md:text-sm text-on-surface-variant text-center md:text-left">
            © {new Date().getFullYear()} AltDevs. Ingeniería de precisión para la web moderna.
          </span>
        </div>

        {/* Links */}
        <div className="flex flex-wrap justify-center md:justify-end gap-6">
          <a
            className="font-label text-sm text-on-surface-variant hover:text-primary transition-colors duration-200"
            href="#servicios"
          >
            Servicios
          </a>
          <a
            className="font-label text-sm text-on-surface-variant hover:text-primary transition-colors duration-200"
            href="#nosotros"
          >
            Nosotros
          </a>
          <a
            className="font-label text-sm text-on-surface-variant hover:text-primary transition-colors duration-200"
            href="#contactos"
          >
            Contactos
          </a>
          <a
            className="font-label text-sm text-on-surface-variant hover:text-primary transition-colors duration-200"
            href="#"
          >
            Privacidad
          </a>
          <a
            className="font-label text-sm text-on-surface-variant hover:text-primary transition-colors duration-200"
            href="#"
          >
            Términos
          </a>
        </div>
      </div>
    </footer>
  );
};
