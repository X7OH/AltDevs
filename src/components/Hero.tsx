import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-margin-mobile py-xl md:px-margin-desktop md:py-24 grid grid-cols-4 md:grid-cols-12 gap-gutter items-center">
      {/* Text column */}
      <div className="col-span-4 md:col-span-7 flex flex-col justify-center text-left">
        <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl text-primary font-bold leading-tight tracking-tight mb-6">
          Ingeniería de Precisión para la Web Moderna.
        </h1>
        <p className="font-body text-base md:text-lg text-on-surface-variant mb-8 max-w-xl leading-relaxed">
          Construimos soluciones de software escalables y de alto rendimiento con una estética minimalista y una arquitectura sólida y mantenible.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="#contactos"
            className="btn-action px-6 py-3 text-center transition-all duration-200"
          >
            Empezar proyecto
          </a>
          <a
            href="#servicios"
            className="btn-secondary px-6 py-3 text-center transition-all duration-200"
          >
            Nuestros Servicios
          </a>
        </div>
      </div>

      {/* Image column */}
      <div className="col-span-4 md:col-span-5 mt-12 md:mt-0">
        <div className="w-full aspect-square border border-outline-variant/20 rounded-xl overflow-hidden relative bg-surface-container-low p-2">
          <img
            className="w-full h-full object-cover rounded-lg"
            alt="Espacio de trabajo minimalista de AltDevs con código en pantalla y ambiente premium"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9AeXqzTc0N8lUK5JwA0z4Hrc-ex29dOPV_tgUpi5-N2T7bTJhojKH_YGxXEfAzcqen-SI3M_It-7LRN3w8ZkBFcyeF78Ba1GZavRIz2Kp6-acrAD7sNWfs9CHP5k6UJ_pxl77OdcajjTee9cfp1WanS5v3BkDfWASe-RLmi70hvh_WeIqQy80SgWoTF_XAYWXOFYueFP1yDWfIi0417keu_a3ISD70AwrTBquzC1ruWyluIh8ZSA3bg"
          />
        </div>
      </div>
    </section>
  );
};
