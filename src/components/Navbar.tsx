import React, { useState } from 'react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <nav className="bg-surface text-primary sticky top-0 z-50 w-full border-b border-outline-variant/30">
        <div className="flex justify-between items-center max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop h-20">
          {/* Brand */}
          <div className="flex items-center gap-4">
            <img
              alt="AltDevs Logo"
              className="h-10 w-auto"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBEU_ZwM1aYBUVjbV4d1GKLocffjDUqasookb-HscAOMjbO-IA0LyAEPiesSbX-AAc_jYSEj5xCqOyYh8efK-w-nTAPrF4GSxhPU8Py5kNDMnFZDI3o5S6Fr7J1PUCX2bWxqxOrtVOJ2SR-p2OmWqnfNQ_rKlZqGelTbTHp_Ii84V20h_FPjnfYlqcgK6xUfk8QtPqoJxnyhjjiZn2aPkw74Qy0JgIQ0fUReuN95B2AEW-GhX8hd66dynvRpqzv5b9P2s0"
            />
            <span className="text-2xl font-bold font-headline text-primary">
              AltDevs
            </span>
          </div>

          {/* Links (Desktop) */}
          <div className="hidden md:flex gap-8 items-center">
            <a
              className="font-body text-base text-on-surface-variant hover:text-primary transition-colors duration-200"
              href="#servicios"
            >
              Servicios
            </a>
            <a
              className="font-body text-base text-on-surface-variant hover:text-primary transition-colors duration-200"
              href="#nosotros"
            >
              Más sobre nosotros
            </a>
            <a
              className="font-body text-base text-on-surface-variant hover:text-primary transition-colors duration-200"
              href="#contactos"
            >
              Contactos
            </a>
          </div>

          {/* Primary Action Button (Desktop) */}
          <div className="hidden md:block">
            <a href="#contactos" className="btn-action">
              Empezar proyecto
            </a>
          </div>

          {/* Mobile Menu Icon */}
          <button
            onClick={toggleMenu}
            className="md:hidden flex items-center text-primary focus:outline-none p-2"
            aria-label="Abrir menú"
          >
            <span className="material-symbols-outlined text-2xl">menu</span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-surface z-50 flex flex-col pt-24 px-margin-mobile transition-all duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col space-y-6">
          <a
            onClick={toggleMenu}
            className="text-2xl text-primary font-bold border-b-2 border-secondary-container pb-2"
            href="#"
          >
            Home
          </a>
          <a
            onClick={toggleMenu}
            className="text-xl text-on-surface-variant hover:text-primary font-headline"
            href="#servicios"
          >
            Servicios
          </a>
          <a
            onClick={toggleMenu}
            className="text-xl text-on-surface-variant hover:text-primary font-headline"
            href="#nosotros"
          >
            Más sobre nosotros
          </a>
          <a
            onClick={toggleMenu}
            className="text-xl text-on-surface-variant hover:text-primary font-headline"
            href="#contactos"
          >
            Contactos
          </a>
          <a
            onClick={toggleMenu}
            className="btn-action w-full mt-8 text-center"
            href="#contactos"
          >
            Empezar proyecto
          </a>
        </div>
        <button
          onClick={toggleMenu}
          className="absolute top-6 right-margin-mobile text-primary p-2 focus:outline-none"
          aria-label="Cerrar menú"
        >
          <span className="material-symbols-outlined text-2xl">close</span>
        </button>
      </div>
    </>
  );
};
