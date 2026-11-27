import {useState, type FormEvent} from 'react';
import {AlertCircle, ArrowRight, CheckCircle2, Mail} from 'lucide-react';
import {SITE_DATA} from '@/src/data/content';

export function NewsletterSection() {
  const {newsletter, site} = SITE_DATA;
  const [email, setEmail] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

  const validateEmail = (value: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !validateEmail(cleaned)) {
      setErrorMsg('Merci de saisir une adresse e-mail valide.');
      return;
    }
    setErrorMsg(null);
    setSubmittedEmail(cleaned);
    setEmail('');
  };

  const buildMailtoHref = (subscribedAddress: string) => {
    const subject = encodeURIComponent(
      `Inscription newsletter L'épifemme — ${subscribedAddress}`
    );
    const body = encodeURIComponent(
      [
        `Bonjour L'épifemme,`,
        ``,
        `Je souhaite m'inscrire à votre newsletter avec l'adresse suivante : ${subscribedAddress}.`,
        ``,
        `Bien cordialement,`,
      ].join('\n')
    );
    return `mailto:${site.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="newsletter"
      className="py-16 lg:py-24 bg-[#FAF8F4] border-b border-[#DDD6C9]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Colonne gauche : présentation de la lettre d'information */}
          <div className="lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.12em] font-medium text-[#2C4033]">
              {newsletter.surtitre}
            </p>
            <h2 className="mt-2 font-display text-[clamp(2.1rem,3.6vw,3rem)] font-normal leading-[1.1] tracking-[-0.015em] text-[#1E1D1A] lg:whitespace-pre-line">
              {newsletter.titre}
            </h2>
            <p className="mt-4 text-base text-[#5F5A52] leading-relaxed">
              {newsletter.texte}
            </p>

            <ul className="mt-8 divide-y divide-[#DDD6C9] border-t border-b border-[#DDD6C9]">
              {newsletter.points.map((point) => (
                <li
                  key={point}
                  className="py-3.5 flex items-baseline gap-3 text-sm sm:text-base text-[#1E1D1A]"
                >
                  <span aria-hidden="true" className="text-[#2C4033] shrink-0">
                    —
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne droite : carte d'inscription par e-mail */}
          <div className="lg:col-span-6 bg-[#F2EDE4]/80 border border-[#DDD6C9] rounded-[2px] p-6 sm:p-8 lg:p-10">
            <h3 className="font-display text-2xl sm:text-3xl font-normal text-[#1E1D1A]">
              {newsletter.formTitre}
            </h3>
            <p className="mt-2 text-sm sm:text-base text-[#5F5A52] leading-relaxed">
              {newsletter.formTexte}
            </p>

            {submittedEmail ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 pt-6 border-t border-[#DDD6C9] space-y-5"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-[#2C4033] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h4 className="text-base font-semibold text-[#1E1D1A]">
                      Inscription confirmée
                    </h4>
                    <p className="mt-1 text-sm text-[#5F5A52] leading-relaxed">
                      L’adresse{' '}
                      <span className="font-medium text-[#1E1D1A]">
                        {submittedEmail}
                      </span>{' '}
                      a bien été enregistrée pour recevoir la prochaine lettre de
                      L’épifemme.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildMailtoHref(submittedEmail)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#FAF8F4] bg-[#2C4033] rounded-[2px] hover:bg-[#213127] transition-colors whitespace-nowrap min-h-[44px]"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Confirmer aussi par e-mail</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmittedEmail(null)}
                    className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-[#5F5A52] hover:text-[#1E1D1A] border border-[#DDD6C9] bg-[#FAF8F4] rounded-[2px] transition-colors whitespace-nowrap min-h-[44px] cursor-pointer"
                  >
                    Inscrire une autre adresse
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                {errorMsg && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 p-3.5 rounded-[2px] border border-[#8B3A3A]/30 bg-[#8B3A3A]/5 text-sm text-[#6E2626]"
                  >
                    <AlertCircle
                      className="w-4 h-4 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="newsletter-email"
                    className="block text-xs font-medium text-[#1E1D1A] mb-1.5"
                  >
                    {newsletter.emailLabel}
                  </label>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      id="newsletter-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errorMsg) setErrorMsg(null);
                      }}
                      placeholder={newsletter.emailPlaceholder}
                      className="flex-1 px-3.5 py-2.5 text-sm text-[#1E1D1A] bg-[#FAF8F4] border border-[#DDD6C9] rounded-[2px] focus:border-[#2C4033] focus:outline-none min-h-[44px]"
                    />

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#FAF8F4] bg-[#2C4033] rounded-[2px] hover:bg-[#213127] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer"
                    >
                      <span>{newsletter.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <p className="text-xs text-[#5F5A52] leading-relaxed">
                  {newsletter.rgpdNote}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
