/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import {Header} from '@/src/components/Header';
import {Hero} from '@/src/components/Hero';
import {HistoireSection} from '@/src/components/HistoireSection';
import {HeroIntroSection} from '@/src/components/HeroIntroSection';
import {ParcoursSection} from '@/src/components/ParcoursSection';
import {DiagnosticSection} from '@/src/components/DiagnosticSection';
import {InstitutSection} from '@/src/components/InstitutSection';
import {SoinsSection} from '@/src/components/SoinsSection';
import {ProduitsSection} from '@/src/components/ProduitsSection';
import {FaqSection} from '@/src/components/FaqSection';
import {AvisSection} from '@/src/components/AvisSection';
import {NewsletterSection} from '@/src/components/NewsletterSection';
import {VenirSection} from '@/src/components/VenirSection';
import {Footer} from '@/src/components/Footer';
import {ChatbotToast} from '@/src/components/ChatbotToast';

export default function App() {
  const [momentSelection, setMomentSelection] = useState<{
    label: string;
    seq: number;
  } | null>(null);
  const [soinSelection, setSoinSelection] = useState<{
    titre: string;
    seq: number;
  } | null>(null);
  const [produitSelection, setProduitSelection] = useState<{
    nom: string;
    seq: number;
  } | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#1E1D1A]">
      <Header />

      <main className="flex-1">
        <Hero />
        <HeroIntroSection />
        <ParcoursSection
          onSelectMomentForBooking={(label) =>
            setMomentSelection({label, seq: Date.now()})
          }
        />
        <DiagnosticSection />
        <InstitutSection />
        <SoinsSection
          onSelectSoinForBooking={(titre) =>
            setSoinSelection({titre, seq: Date.now()})
          }
        />
        <ProduitsSection
          onSelectProduitForBooking={(nom) =>
            setProduitSelection({nom, seq: Date.now()})
          }
        />
        <FaqSection />
        <AvisSection />
        <HistoireSection />
        <NewsletterSection />
        <VenirSection
          selectedMoment={momentSelection}
          selectedSoin={soinSelection}
          selectedProduit={produitSelection}
        />
      </main>

      <Footer />
      <ChatbotToast />
    </div>
  );
}
