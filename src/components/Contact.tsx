import React, { useState } from 'react';

export const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const [emailError, setEmailError] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const validateEmail = (val: string) => {
    if (!val) {
      return 'Por favor, introduce un correo electrónico.';
    }
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(val)) {
      return 'Por favor, introduce un correo electrónico válido.';
    }
    return '';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const err = validateEmail(email);
    if (err) {
      setEmailError(err);
      return;
    }

    setEmailError('');
    // Simulate successful form submission
    setIsSuccess(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setEmailError('');
    setIsSuccess(false);
  };

  return (
    <section
      className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop py-24 border-t border-outline-variant/30 text-left"
      id="contactos"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        {/* Left Column - Details */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
            Contactos
          </h2>
          <p className="font-body text-base md:text-lg text-on-surface-variant mb-12 leading-relaxed">
            ¿Listo para construir algo extraordinario? Envíanos un mensaje y discutiremos los requerimientos técnicos de tu proyecto.
          </p>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <span className="material-symbols-outlined text-primary mt-1">
                location_on
              </span>
              <div>
                <h4 className="font-label text-sm text-primary font-bold mb-1">
                  Oficina Central
                </h4>
                <p className="font-body text-sm md:text-base text-on-surface-variant leading-relaxed">
                  Tech Hub Building, Suite 404
                  <br />
                  Distrito de Innovación
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="material-symbols-outlined text-primary mt-1">
                mail
              </span>
              <div>
                <h4 className="font-label text-sm text-primary font-bold mb-1">
                  Correo Electrónico
                </h4>
                <p className="font-body text-sm md:text-base text-on-surface-variant leading-relaxed">
                  hello@altdevs.com
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Form / Success State */}
        <div className="card-minimal p-8">
          {isSuccess ? (
            <div className="flex flex-col items-center text-center py-8">
              <span className="material-symbols-outlined text-[#FF6600] text-6xl mb-6">
                check_circle
              </span>
              <h3 className="text-2xl font-bold text-primary mb-4">
                ¡Mensaje Enviado!
              </h3>
              <p className="font-body text-sm md:text-base text-on-surface-variant mb-8 leading-relaxed">
                Gracias por contactarnos, nos pondremos en contacto contigo pronto.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="btn-primary w-full text-center"
              >
                Enviar otro mensaje
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="input-label" htmlFor="name">
                  Nombre
                </label>
                <input
                  className="input-minimal"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ej. Jane Doe"
                  type="text"
                  required
                />
              </div>

              <div>
                <label className="input-label" htmlFor="email">
                  Correo
                </label>
                <input
                  className={`input-minimal ${
                    emailError ? 'border-[#ba1a1a] border-2 py-[11px]' : ''
                  }`}
                  id="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError(validateEmail(e.target.value));
                  }}
                  placeholder="jane@empresa.com"
                  type="email"
                />
                {emailError && (
                  <p className="text-[#ba1a1a] font-label text-xs mt-1">
                    {emailError}
                  </p>
                )}
              </div>

              <div>
                <label className="input-label" htmlFor="message">
                  Mensaje
                </label>
                <textarea
                  className="input-minimal"
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Cuéntanos sobre tu proyecto..."
                  rows={4}
                  required
                />
              </div>

              <button type="submit" className="btn-primary w-full">
                Enviar Mensaje
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
