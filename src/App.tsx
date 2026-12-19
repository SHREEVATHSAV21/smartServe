import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProblemSection } from './components/ProblemSection';
import { FeaturesSection } from './components/FeaturesSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { SimulatorSection } from './components/SimulatorSection';
import { PipelineSection } from './components/PipelineSection';
import { ImpactSection } from './components/ImpactSection';
import { FaqSection } from './components/FaqSection';
import { AboutTeamSection } from './components/AboutTeamSection';
import { CtaAndFooter, CsvIntakeModal } from './components/CtaAndFooter';
import { SAMPLE_CSV_ROWS, type SampleCsvRow } from './data/demoData';

export default function App() {
  const [csvModalOpen, setCsvModalOpen] = useState(false);
  const [highlightCsv, setHighlightCsv] = useState(false);
  const [csvRows, setCsvRows] = useState<SampleCsvRow[]>(SAMPLE_CSV_ROWS);

  const handleViewSampleCsv = () => {
    setCsvModalOpen(true);
    setHighlightCsv(true);
    window.setTimeout(() => setHighlightCsv(false), 2400);
  };

  const handleAddCsvRow = (row: SampleCsvRow) => {
    setCsvRows((prev) => [...prev, row]);
  };

  return (
    <div className="min-h-screen bg-[#FFF9EF] text-[#202820]">
      <Navbar />
      <main>
        <Hero />
        <ProblemSection />
        <FeaturesSection
          onOpenCsvModal={() => setCsvModalOpen(true)}
          highlightCsv={highlightCsv}
        />
        <HowItWorksSection />
        <SimulatorSection />
        <PipelineSection />
        <ImpactSection />
        <FaqSection />
        <AboutTeamSection />
        <CtaAndFooter onViewSampleCsv={handleViewSampleCsv} />
      </main>

      <CsvIntakeModal
        open={csvModalOpen}
        onClose={() => setCsvModalOpen(false)}
        rows={csvRows}
        onAddRow={handleAddCsvRow}
      />
    </div>
  );
}
