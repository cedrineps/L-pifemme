/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import {Header} from '@/src/components/Header';
import {Hero} from '@/src/components/Hero';
import {ParcoursSection} from '@/src/components/ParcoursSection';
import {DiagnosticSection} from '@/src/components/DiagnosticSection';
import {InstitutSection} from '@/src/components/InstitutSection';
import {SoinsSection} from '@/src/components/SoinsSection';
import {FaqSection} from '@/src/components/FaqSection';
import {VenirSection} from '@/src/components/VenirSection';
import {Footer} from '@/src/components/Footer';

export default function App() {
  const [momentSelection, setMomentSelection] = useState<{
    label: string;
    seq: number;
  } | null>(null);
  const [soinSelection, setSoinSelection] = useState<{
    titre: string;
    seq: number;
  } | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1E1D1B]">
      <Header />
      <main className="flex-1">
        <Hero />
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
        <FaqSection />
        <VenirSection
          selectedMoment={momentSelection}
          selectedSoin={soinSelection}
        />
      </main>
      <Footer />
    </div>
  );
}
