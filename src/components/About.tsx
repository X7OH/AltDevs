import React from 'react';

export const About: React.FC = () => {
  return (
    <section className="bg-surface-container-low py-24 text-left" id="nosotros">
      <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        {/* Left Column - Content */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
            Más sobre nosotros
          </h2>
          <p className="font-body text-base md:text-lg text-on-surface-variant mb-6 leading-relaxed">
            En AltDevs, creemos firmemente en la premisa de <strong>"Claridad sobre la Decoración"</strong>. Nuestro enfoque del desarrollo de software combina la precisión de la ingeniería avanzada con un diseño funcional de alta calidad.
          </p>
          <p className="font-body text-sm md:text-base text-on-surface-variant mb-8 leading-relaxed">
            Creamos productos digitales que no solo operan sin fallos, sino que también generan confianza mediante una arquitectura limpia, segura y fácil de mantener a largo plazo.
          </p>

          {/* Core Values List */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary text-xl" style={{ fontVariationSettings: '"FILL" 1' }}>
                check_circle
              </span>
              <span className="font-label text-sm text-primary font-medium">
                Código Limpio y Mantenible
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary text-xl" style={{ fontVariationSettings: '"FILL" 1' }}>
                check_circle
              </span>
              <span className="font-label text-sm text-primary font-medium">
                Diseño Centrado en el Usuario
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[#FF6600] text-xl" style={{ fontVariationSettings: '"FILL" 1' }}>
                check_circle
              </span>
              <span className="font-label text-sm text-primary font-medium">
                Entrega Continua y Calidad
              </span>
            </div>
          </div>
        </div>

        {/* Right Column - Visual */}
        <div className="relative h-[400px] md:h-[500px] w-full rounded-xl overflow-hidden bg-white border border-outline-variant/20 p-2">
          <img
            className="object-cover w-full h-full rounded-lg"
            alt="Oficina minimalista con luz natural de AltDevs, pantallas con líneas de código y diagramas"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQ3yOpfLZ7FT1Uhrzz7KeIeqBnKKL368l_LrLRQRMyBeXaU7hVdngFh3ALU2KJIxWCGAnTSaXgVLKbdc0G3_VAsJgj16PNTbvIGGNwzRcDa0o9_qMIW6UJwYLqt48JXKpJEakaBqU2qIsN2poHtYR-f5PfIctx60Blyc5NVraRxtpCe1Usp72DeZN9XcCgTwpnC0AhTMKUiosEaGYgtEiBdtVYEZ79XshsUkxljl-Bv1A2uVxKGV0mWg"
          />
        </div>
      </div>
    </section>
  );
};
