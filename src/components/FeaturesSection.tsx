import React, { useState } from 'react';
import {
  BarChart3,
  CalendarDays,
  Check,
  ClipboardList,
  Copy,
  Download,
  FileSpreadsheet,
  Layers,
  Scale,
  TrendingUp,
} from 'lucide-react';
import { DEMO_DATA_LABEL, SAMPLE_CSV_ROWS, SCENARIOS } from '../data/demoData';
import { formatSalesCsv } from '../utils/forecast';

interface FeaturesSectionProps {
  onOpenCsvModal: () => void;
  highlightCsv?: boolean;
}

export function FeaturesSection({
  onOpenCsvModal,
  highlightCsv = false,
}: FeaturesSectionProps) {
  const [copied, setCopied] = useState(false);
  const [previewScenarioId, setPreviewScenarioId] = useState('regular');
  const csvSnippet = formatSalesCsv(SAMPLE_CSV_ROWS.slice(0, 5));
  const selectedScenario =
    SCENARIOS.find((s) => s.id === previewScenarioId) ?? SCENARIOS[0];

  const handleCopyCsv = async () => {
    try {
      await navigator.clipboard.writeText(formatSalesCsv(SAMPLE_CSV_ROWS));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadCsv = () => {
    const blob = new Blob([formatSalesCsv(SAMPLE_CSV_ROWS)], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'smartserve_sample_sales.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="features"
      className="py-16 sm:py-20 lg:py-24 scroll-mt-20 border-t border-[#E4DDD0]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wider text-[#2E8B57]">
              02 / SOLUTION &amp; FEATURES
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#12372A]">
              Meet Your Smarter Canteen Assistant.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#556157]">
              Practical workflows designed to help kitchen managers move from
              daily billing logs to clear, reviewable preparation plans.
            </p>
          </div>
          <p className="font-mono text-[11px] text-[#556157] shrink-0">
            {DEMO_DATA_LABEL}
          </p>
        </div>

        {/* Asymmetric bento grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Card 1: Demand Forecasting */}
          <div className="md:col-span-5 hover-lift rounded-2xl border border-[#E4DDD0] bg-white p-6 flex flex-col justify-between">
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF5EE] text-[#12372A]">
                <TrendingUp className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-[#12372A]">
                Demand Forecasting
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#556157]">
                Per-item estimates using an explainable time-series
                moving-average baseline grouped by menu item and weekday.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#E4DDD0] flex items-center justify-between font-mono text-xs text-[#556157]">
              <span>Moving-average window</span>
              <span className="text-[#12372A] font-medium">Explainable math</span>
            </div>
          </div>

          {/* Card 2: Waste Tracking (Wide card) */}
          <div className="md:col-span-7 hover-lift rounded-2xl border border-[#E4DDD0] bg-white p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF5EE] text-[#12372A]">
                  <Scale className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="font-mono text-[11px] text-[#556157]">
                  End-of-service log
                </span>
              </div>
              <h3 className="mt-4 text-xl font-bold text-[#12372A]">
                Waste Tracking
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#556157] max-w-xl">
                Compare prepared, sold, stockout, and leftover quantities in one
                consistent ledger so kitchens spot recurring over-prep patterns
                without manual spreadsheets.
              </p>
            </div>

            {/* Visual breakdown bars */}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-[#E4DDD0]">
              {[
                { label: 'Prepared', value: '120', width: 'w-full', color: 'bg-[#12372A]' },
                { label: 'Sold', value: '112', width: 'w-[92%]', color: 'bg-[#2E8B57]' },
                { label: 'Stockout', value: '0', width: 'w-[8%]', color: 'bg-[#F4A261]' },
                { label: 'Leftover', value: '8', width: 'w-[18%]', color: 'bg-[#CEC4B2]' },
              ].map((metric) => (
                <div key={metric.label} className="space-y-1.5">
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-[#556157]">{metric.label}</span>
                    <span className="font-semibold text-[#12372A] tabular-nums">
                      {metric.value}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#F5ECDC] overflow-hidden">
                    <div className={`h-full rounded-full ${metric.color} ${metric.width}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Card 3: Preparation Planner */}
          <div className="md:col-span-4 hover-lift rounded-2xl border border-[#E4DDD0] bg-white p-6 flex flex-col justify-between">
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF5EE] text-[#12372A]">
                <Layers className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#12372A]">
                Preparation Planner
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#556157]">
                Rounds raw demand estimates into practical cooking batches that
                match real canteen vessels and tray capacities.
              </p>
            </div>
            <p className="mt-5 font-mono text-xs text-[#556157]">
              e.g. 114 forecast → <span className="text-[#12372A] font-medium">6 × 20-plate batches</span>
            </p>
          </div>

          {/* Card 4: Smart Insights */}
          <div className="md:col-span-4 hover-lift rounded-2xl border border-[#E4DDD0] bg-white p-6 flex flex-col justify-between">
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF5EE] text-[#12372A]">
                <BarChart3 className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#12372A]">
                Smart Insights
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#556157]">
                Clear predicted-versus-actual comparisons highlight which dishes
                consistently overshoot or run short.
              </p>
            </div>
            <a
              href="#insights"
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2E8B57] hover:text-[#12372A] transition-colors"
            >
              Inspect live demo charts →
            </a>
          </div>

          {/* Card 5: Holiday & Campus Event Engine */}
          <div className="md:col-span-4 hover-lift rounded-2xl border border-[#E4DDD0] bg-white p-6 flex flex-col justify-between">
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEF1E4] text-[#8C460E]">
                <CalendarDays className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#12372A]">
                Holiday &amp; Campus Event Engine
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#556157]">
                Scale forecasts for exam weeks, holidays, rain days, and fests
                using adjustable planning multipliers.
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-[#E4DDD0]">
              <div className="flex flex-wrap gap-1.5">
                {SCENARIOS.map((sc) => {
                  const active = sc.id === previewScenarioId;
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => setPreviewScenarioId(sc.id)}
                      className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-medium transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-[#12372A] text-[#FFF9EF]'
                          : 'bg-[#FFF9EF] border border-[#E4DDD0] text-[#202820] hover:border-[#12372A]'
                      }`}
                    >
                      {sc.shortLabel} {sc.multiplier.toFixed(2)}x
                    </button>
                  );
                })}
              </div>
              <p className="mt-2.5 text-[11px] text-[#556157]">
                {selectedScenario.note}
              </p>
            </div>
          </div>

          {/* Card 6: Daily Sales Intake (Full width monochrome CSV snippet) */}
          <div
            id="csv-sample"
            className={`md:col-span-12 scroll-mt-24 rounded-2xl border bg-white p-6 transition-colors ${
              highlightCsv
                ? 'border-[#2E8B57] ring-2 ring-[#2E8B57]/25'
                : 'border-[#E4DDD0]'
            }`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF5EE] text-[#12372A]">
                  <FileSpreadsheet className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-xl font-bold text-[#12372A]">
                  Daily Sales Intake
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#556157]">
                  Import a simple billing CSV or use a quick manual entry form
                  from day one. Only four columns are needed—no POS lock-in.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={onOpenCsvModal}
                    className="inline-flex items-center gap-2 rounded-full bg-[#12372A] px-4 py-2 text-xs font-semibold text-[#FFF9EF] hover:bg-[#1B4D3B] transition-colors whitespace-nowrap"
                  >
                    <ClipboardList className="h-3.5 w-3.5" aria-hidden="true" />
                    Try Manual Form / Full CSV
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyCsv}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#CEC4B2] bg-[#FFF9EF] px-3.5 py-2 text-xs font-medium text-[#12372A] hover:border-[#12372A] transition-colors whitespace-nowrap"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#2E8B57]" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy CSV
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadCsv}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#CEC4B2] bg-[#FFF9EF] px-3.5 py-2 text-xs font-medium text-[#12372A] hover:border-[#12372A] transition-colors whitespace-nowrap"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Download
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-xl bg-[#12372A] p-4 sm:p-5 overflow-x-auto">
                  <div className="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-white/15 font-mono text-[11px] text-[#FFF9EF]/70">
                    <span>sample_canteen_sales.csv</span>
                    <span>UTF-8 · 4 columns</span>
                  </div>
                  <pre className="font-mono text-xs leading-6 text-[#FFF9EF] whitespace-pre">
                    <code>{csvSnippet}</code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
