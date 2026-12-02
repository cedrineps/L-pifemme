import {useEffect, useState, type FormEvent} from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import {SITE_DATA} from '@/src/data/content';

interface VenirSectionProps {
  selectedMoment: {label: string; seq: number} | null;
  selectedSoin: {titre: string; seq: number} | null;
  selectedProduit: {nom: string; seq: number} | null;
}

interface BookingFormState {
  nom: string;
  contact: string;
  moment: string;
  objet: string;
  creneau: string;
  message: string;
}

export function VenirSection({
  selectedMoment,
  selectedSoin,
  selectedProduit,
}: VenirSectionProps) {
  const [form, setForm] = useState<BookingFormState>({
    nom: '',
    contact: '',
    moment: selectedMoment?.label || 'Premier diagnostic gratuit',
    objet: selectedSoin?.titre || 'Diagnostic initial offert',
    creneau: 'Indifférent (9h – 19h)',
    message: '',
  });
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<BookingFormState | null>(null);

  useEffect(() => {
    if (selectedMoment) {
      setForm((prev) => ({...prev, moment: selectedMoment.label}));
      setSubmitted(null);
    }
  }, [selectedMoment]);

  useEffect(() => {
    if (selectedSoin) {
      setForm((prev) => ({...prev, objet: selectedSoin.titre}));
      setSubmitted(null);
    }
  }, [selectedSoin]);

  useEffect(() => {
    if (selectedProduit) {
      setForm((prev) => ({
        ...prev,
        objet: `Conseil produit : ${selectedProduit.nom}`,
      }));
      setSubmitted(null);
    }
  }, [selectedProduit]);

  const validateContact = (value: string) => {
    const trimmed = value.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    const digitsOnly = trimmed.replace(/[\s.-]/g, '');
    const isPhone = /^(\+?\d{9,15}|0\d{9})$/.test(digitsOnly);
    return isEmail || isPhone;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.nom.trim()) {
      setErrorMsg('Merci d’indiquer votre prénom ou votre nom.');
      return;
    }
    if (!validateContact(form.contact)) {
      setErrorMsg(
        'Merci de saisir un numéro de téléphone ou une adresse e-mail valide.'
      );
      return;
    }
    setErrorMsg(null);
    setSubmitted({...form});
  };

  const buildMailtoHref = (data: BookingFormState) => {
    const subject = encodeURIComponent(
      `Demande de rendez-vous — ${data.objet} (${data.nom})`
    );
    const body = encodeURIComponent(
      [
        `Bonjour L'épifemme,`,
        ``,
        `Je souhaite prendre rendez-vous :`,
        `- Nom : ${data.nom}`,
        `- Coordonnées : ${data.contact}`,
        `- Objet : ${data.objet}`,
        `- Moment de vie : ${data.moment}`,
        `- Disponibilité souhaitée : ${data.creneau}`,
        data.message ? `- Précisions : ${data.message}` : '',
        ``,
        `Bien cordialement,`,
        `${data.nom}`,
      ]
        .filter(Boolean)
        .join('\n')
    );
    return `mailto:${SITE_DATA.site.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="venir" className="py-12 lg:py-16 bg-[#F2EDE4] border-b border-[#DDD6C9]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left column: Serris location & direct contact */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-[clamp(2.1rem,3.6vw,3rem)] font-normal leading-[1.1] tracking-[-0.015em] text-[#1E1D1A]">
              {SITE_DATA.venir.titre}
            </h2>
            <p className="mt-4 text-base text-[#5F5A52] leading-relaxed">
              {SITE_DATA.venir.texte}
            </p>

            <dl className="mt-8 divide-y divide-[#DDD6C9] border-t border-b border-[#DDD6C9]">
              <div className="py-4 flex items-start gap-3.5">
                <MapPin
                  className="w-4 h-4 text-[#2C4033] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-xs font-medium text-[#5F5A52]">Adresse</dt>
                  <dd className="mt-1 text-sm sm:text-base text-[#1E1D1A]">
                    {SITE_DATA.site.adresse.rue}
                    <br />
                    <span className="tabular-nums">
                      {SITE_DATA.site.adresse.codePostal}
                    </span>{' '}
                    {SITE_DATA.site.adresse.ville}
                  </dd>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3.5">
                <Clock
                  className="w-4 h-4 text-[#2C4033] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-xs font-medium text-[#5F5A52]">Horaires</dt>
                  <dd className="mt-1 text-sm sm:text-base text-[#1E1D1A] tabular-nums">
                    {SITE_DATA.site.contact.horaires}
                  </dd>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3.5">
                <Phone
                  className="w-4 h-4 text-[#2C4033] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-xs font-medium text-[#5F5A52]">Téléphone</dt>
                  <dd className="mt-1">
                    <a
                      href={SITE_DATA.site.contact.telephoneHref}
                      className="text-sm sm:text-base font-medium text-[#1E1D1A] tabular-nums hover:text-[#2C4033] underline decoration-[#DDD6C9] underline-offset-4 hover:decoration-[#2C4033] transition-colors"
                    >
                      {SITE_DATA.site.contact.telephone}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="py-4 flex items-start gap-3.5">
                <Mail
                  className="w-4 h-4 text-[#2C4033] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-xs font-medium text-[#5F5A52]">E-mail</dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${SITE_DATA.site.contact.email}`}
                      className="text-sm sm:text-base font-medium text-[#1E1D1A] hover:text-[#2C4033] underline decoration-[#DDD6C9] underline-offset-4 hover:decoration-[#2C4033] transition-colors"
                    >
                      {SITE_DATA.site.contact.email}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href={SITE_DATA.venir.carte.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#1E1D1A] border border-[#DDD6C9] bg-[#FAF8F4] rounded-[2px] hover:border-[#2C4033] hover:text-[#2C4033] transition-colors duration-150 whitespace-nowrap min-h-[44px]"
              >
                <span>{SITE_DATA.venir.carte.label}</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={SITE_DATA.doctolib.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#2C4033] border border-[#2C4033] bg-[#FAF8F4] rounded-[2px] hover:bg-[#2C4033] hover:text-[#FAF8F4] transition-colors duration-150 whitespace-nowrap min-h-[44px]"
              >
                <span>Partenariat Doctolib</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right column: Booking request sheet */}
          <div className="lg:col-span-7 bg-[#FAF8F4] border border-[#DDD6C9] rounded-[2px] p-6 sm:p-8">
            <h3 className="font-display text-2xl sm:text-3xl font-normal text-[#1E1D1A]">
              {SITE_DATA.venir.rdvTitre}
            </h3>
            <p className="mt-2.5 text-sm sm:text-base text-[#5F5A52] leading-relaxed">
              {SITE_DATA.venir.rdvTexte}
            </p>

            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-8 pt-6 border-t border-[#DDD6C9] space-y-5"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-5 h-5 text-[#2C4033] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h4 className="text-base font-semibold text-[#1E1D1A]">
                      Demande prête pour confirmation
                    </h4>
                    <p className="mt-1 text-sm text-[#5F5A52] leading-relaxed">
                      Votre demande a bien été enregistrée pour{' '}
                      <span className="font-medium text-[#1E1D1A]">
                        {submitted.nom}
                      </span>
                      . Vous pouvez également nous l’envoyer directement par e-mail
                      ou nous appeler au{' '}
                      <a
                        href={SITE_DATA.site.contact.telephoneHref}
                        className="font-medium text-[#2C4033] tabular-nums underline underline-offset-2"
                      >
                        {SITE_DATA.site.contact.telephone}
                      </a>
                      .
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-[2px] bg-[#FAF8F4] border border-[#DDD6C9] text-sm">
                  <div>
                    <dt className="text-xs text-[#5F5A52]">Coordonnées</dt>
                    <dd className="mt-0.5 font-medium text-[#1E1D1A]">
                      {submitted.contact}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5F5A52]">Objet</dt>
                    <dd className="mt-0.5 font-medium text-[#1E1D1A]">
                      {submitted.objet}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5F5A52]">Moment de vie</dt>
                    <dd className="mt-0.5 font-medium text-[#1E1D1A]">
                      {submitted.moment}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#5F5A52]">Créneau souhaité</dt>
                    <dd className="mt-0.5 font-medium text-[#1E1D1A] tabular-nums">
                      {submitted.creneau}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildMailtoHref(submitted)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#FAF8F4] bg-[#2C4033] rounded-[2px] hover:bg-[#213127] transition-colors whitespace-nowrap min-h-[44px]"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Envoyer par e-mail à l’institut</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="inline-flex items-center justify-center px-4 py-3 text-sm font-medium text-[#5F5A52] hover:text-[#1E1D1A] border border-[#DDD6C9] rounded-[2px] bg-transparent transition-colors whitespace-nowrap min-h-[44px] cursor-pointer"
                  >
                    Modifier ma demande
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="rdv-nom"
                      className="block text-xs font-medium text-[#1E1D1A] mb-1.5"
                    >
                      Prénom et nom *
                    </label>
                    <input
                      id="rdv-nom"
                      type="text"
                      required
                      value={form.nom}
                      onChange={(e) =>
                        setForm((prev) => ({...prev, nom: e.target.value}))
                      }
                      placeholder="Camille Laurent"
                      className="w-full px-3.5 py-2.5 text-sm text-[#1E1D1A] bg-[#FAF8F4] border border-[#DDD6C9] rounded-[2px] focus:border-[#2C4033] focus:outline-none min-h-[44px]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="rdv-contact"
                      className="block text-xs font-medium text-[#1E1D1A] mb-1.5"
                    >
                      Téléphone ou e-mail *
                    </label>
                    <input
                      id="rdv-contact"
                      type="text"
                      required
                      value={form.contact}
                      onChange={(e) =>
                        setForm((prev) => ({...prev, contact: e.target.value}))
                      }
                      placeholder="06 12 34 56 78 ou nom@exemple.fr"
                      className="w-full px-3.5 py-2.5 text-sm text-[#1E1D1A] bg-[#FAF8F4] border border-[#DDD6C9] rounded-[2px] focus:border-[#2C4033] focus:outline-none min-h-[44px]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="rdv-objet"
                      className="block text-xs font-medium text-[#1E1D1A] mb-1.5"
                    >
                      Motif du rendez-vous
                    </label>
                    <select
                      id="rdv-objet"
                      value={form.objet}
                      onChange={(e) =>
                        setForm((prev) => ({...prev, objet: e.target.value}))
                      }
                      className="w-full px-3.5 py-2.5 text-sm text-[#1E1D1A] bg-[#FAF8F4] border border-[#DDD6C9] rounded-[2px] focus:border-[#2C4033] focus:outline-none min-h-[44px]"
                    >
                      <option value="Diagnostic initial offert">
                        Diagnostic initial offert
                      </option>
                      <option value="Diagnostic de suivi offert">
                        Diagnostic de suivi offert
                      </option>
                      <optgroup label="Soins en cabine">
                        {SITE_DATA.soins.liste.map((soin) => (
                          <option key={soin.id} value={soin.titre}>
                            {soin.titre} — {soin.prix} ({soin.duree})
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="Conseil huiles, crèmes &amp; compléments">
                        {SITE_DATA.produits.liste.map((produit) => (
                          <option
                            key={produit.id}
                            value={`Conseil produit : ${produit.nom}`}
                          >
                            {produit.nom}
                          </option>
                        ))}
                      </optgroup>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="rdv-moment"
                      className="block text-xs font-medium text-[#1E1D1A] mb-1.5"
                    >
                      Moment de vie concerné
                    </label>
                    <select
                      id="rdv-moment"
                      value={form.moment}
                      onChange={(e) =>
                        setForm((prev) => ({...prev, moment: e.target.value}))
                      }
                      className="w-full px-3.5 py-2.5 text-sm text-[#1E1D1A] bg-[#FAF8F4] border border-[#DDD6C9] rounded-[2px] focus:border-[#2C4033] focus:outline-none min-h-[44px]"
                    >
                      <option value="Premier diagnostic gratuit">
                        Je ne sais pas encore
                      </option>
                      {SITE_DATA.parcours.etapes.map((etape) => (
                        <option key={etape.id} value={etape.label}>
                          {etape.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rdv-creneau"
                    className="block text-xs font-medium text-[#1E1D1A] mb-1.5"
                  >
                    Créneau souhaité (du lundi au vendredi)
                  </label>
                  <select
                    id="rdv-creneau"
                    value={form.creneau}
                    onChange={(e) =>
                      setForm((prev) => ({...prev, creneau: e.target.value}))
                    }
                    className="w-full px-3.5 py-2.5 text-sm text-[#1E1D1A] bg-[#FAF8F4] border border-[#DDD6C9] rounded-[2px] focus:border-[#2C4033] focus:outline-none min-h-[44px]"
                  >
                    <option value="Indifférent (9h – 19h)">
                      Indifférent (9h – 19h)
                    </option>
                    <option value="Matin (9h – 12h)">Matin (9h – 12h)</option>
                    <option value="Début d’après-midi (12h – 15h)">
                      Début d’après-midi (12h – 15h)
                    </option>
                    <option value="Fin d’après-midi (15h – 19h)">
                      Fin d’après-midi (15h – 19h)
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="rdv-message"
                    className="block text-xs font-medium text-[#1E1D1A] mb-1.5"
                  >
                    Message ou précisions (facultatif)
                  </label>
                  <textarea
                    id="rdv-message"
                    rows={3}
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({...prev, message: e.target.value}))
                    }
                    placeholder="Parlez-nous brièvement de votre peau ou de vos disponibilités."
                    className="w-full px-3.5 py-2.5 text-sm text-[#1E1D1A] bg-[#FAF8F4] border border-[#DDD6C9] rounded-[2px] focus:border-[#2C4033] focus:outline-none resize-y"
                  />
                </div>

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-medium text-[#FAF8F4] bg-[#2C4033] rounded-[2px] hover:bg-[#213127] transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer"
                  >
                    Demander mon diagnostic gratuit
                  </button>
                  <p className="text-xs text-[#5F5A52]">
                    Ou directement au{' '}
                    <a
                      href={SITE_DATA.site.contact.telephoneHref}
                      className="font-medium text-[#1E1D1A] tabular-nums underline underline-offset-2"
                    >
                      {SITE_DATA.site.contact.telephone}
                    </a>
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
