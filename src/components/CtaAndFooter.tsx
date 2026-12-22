import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileSpreadsheet,
  Plus,
  X,
} from 'lucide-react';
import {
  DEMO_DATA_LABEL,
  GITHUB_REPO_URL,
  MENU_BASELINES,
  type SampleCsvRow,
} from '../data/demoData';
import { formatSalesCsv, validateManualSalesInput } from '../utils/forecast';
import { GitHubIcon } from './BrandMark';
import Logo from './Logo.jsx';

interface CtaAndFooterProps {
  onViewSampleCsv: () => void;
}

export function CtaAndFooter({ onViewSampleCsv }: CtaAndFooterProps) {
  return (
    <>
      {/* Final CTA Banner */}
      <section className="py-14 sm:py-20 border-t border-[#E4DDD0]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#E4DDD0] bg-white px-6 py-12 sm:px-12 sm:py-16 text-center">
            <p className="font-mono text-xs font-medium tracking-wider text-[#2E8B57]">
              EXPLORE THE PROTOTYPE
            </p>
            <h2 className="mt-3 mx-auto max-w-2xl text-2xl sm:text-4xl font-bold tracking-tight text-[#12372A]">
              Ready to turn billing history into zero-guesswork kitchens?
            </h2>
            <p className="mt-3 mx-auto max-w-xl text-sm sm:text-base text-[#556157]">
              Experiment with campus scenarios, test manual overrides, or inspect
              the four-column CSV schema used by SmartServe.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3.5">
              <a
                href="#simulator"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#12372A] px-6 py-3.5 text-sm font-semibold text-[#FFF9EF] hover:bg-[#1B4D3B] transition-colors whitespace-nowrap"
              >
                Test Simulator Again
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onViewSampleCsv}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#CEC4B2] bg-[#FFF9EF] px-6 py-3.5 text-sm font-semibold text-[#12372A] hover:border-[#12372A] transition-colors whitespace-nowrap"
              >
                <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
                View Sample CSV Format
              </button>
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#CEC4B2] bg-white px-6 py-3.5 text-sm font-semibold text-[#12372A] hover:border-[#12372A] hover:bg-[#F5ECDC]/60 transition-colors whitespace-nowrap"
              >
                <GitHubIcon className="h-4 w-4 shrink-0" />
                GitHub Repository
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E4DDD0] bg-[#FFF9EF] py-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10">
            {/* Brand column */}
            <div className="md:col-span-5 space-y-2.5">
              <a
                href="#home"
                className="inline-flex items-center rounded-lg"
              >
                <Logo />
              </a>
              <p className="max-w-sm text-sm leading-relaxed text-[#556157]">
                Prepare smarter. Waste less. Serve better. Explainable demand
                forecasting built to help campus kitchens plan practical batch
                quantities.
              </p>
              <p className="font-mono text-xs text-[#12372A] font-medium pt-1">
                Team DataDucks · SANKALP 2.0 | MVGR College of Engineering (A)
              </p>
            </div>

            {/* Quick Navigation */}
            <nav aria-label="Footer quick navigation" className="md:col-span-3">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#12372A] mb-3">
                Quick Links
              </p>
              <ul className="space-y-2 text-sm text-[#556157]">
                <li><a href="#home" className="hover:text-[#12372A] transition-colors">Home</a></li>
                <li><a href="#features" className="hover:text-[#12372A] transition-colors">Features</a></li>
                <li><a href="#how-it-works" className="hover:text-[#12372A] transition-colors">How It Works</a></li>
                <li><a href="#simulator" className="hover:text-[#12372A] transition-colors">Dashboard</a></li>
                <li><a href="#impact" className="hover:text-[#12372A] transition-colors">Impact</a></li>
                <li><a href="#about" className="hover:text-[#12372A] transition-colors">About Us</a></li>
                <li>
                  <a
                    href={GITHUB_REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#12372A] hover:text-[#2E8B57] transition-colors"
                  >
                    <GitHubIcon className="h-3.5 w-3.5 shrink-0" />
                    <span>GitHub Repository</span>
                    <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </nav>

            {/* Core Feature links */}
            <nav aria-label="Footer core features" className="md:col-span-4">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#12372A] mb-3">
                Core Features
              </p>
              <ul className="space-y-2 text-sm text-[#556157]">
                <li><a href="#features" className="hover:text-[#12372A] transition-colors">Demand Forecasting</a></li>
                <li><a href="#features" className="hover:text-[#12372A] transition-colors">Preparation Planner</a></li>
                <li><a href="#features" className="hover:text-[#12372A] transition-colors">Waste &amp; Leftover Tracking</a></li>
                <li><a href="#simulator" className="hover:text-[#12372A] transition-colors">Holiday &amp; Event Multipliers</a></li>
                <li><a href="#pipeline" className="hover:text-[#12372A] transition-colors">Data Pipeline &amp; Stack</a></li>
                <li>
                  <button
                    type="button"
                    onClick={onViewSampleCsv}
                    className="hover:text-[#12372A] transition-colors text-left"
                  >
                    Sample CSV Intake Format
                  </button>
                </li>
              </ul>
            </nav>
          </div>

          <div className="mt-10 pt-6 border-t border-[#E4DDD0] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 font-mono text-[11px] text-[#556157]">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
              <span>Problem ID: SK-DE-03 · Track: Data Engineering</span>
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#12372A] hover:text-[#2E8B57] transition-colors"
              >
                <GitHubIcon className="h-3.5 w-3.5 shrink-0" />
                <span>github.com/SHREEVATHSAV21/smartServe</span>
                <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
              </a>
            </div>
            <span>{DEMO_DATA_LABEL}</span>
          </div>
        </div>
      </footer>
    </>
  );
}

interface CsvIntakeModalProps {
  open: boolean;
  onClose: () => void;
  rows: SampleCsvRow[];
  onAddRow: (row: SampleCsvRow) => void;
}

export function CsvIntakeModal({
  open,
  onClose,
  rows,
  onAddRow,
}: CsvIntakeModalProps) {
  const [date, setDate] = useState('2026-10-14');
  const [item, setItem] = useState(MENU_BASELINES[0].name);
  const [qtySoldRaw, setQtySoldRaw] = useState('112');
  const [stockoutFlag, setStockoutFlag] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const csvText = formatSalesCsv(rows);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateManualSalesInput({
      date,
      item,
      qtySoldRaw,
      stockoutFlag,
    });
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setError('');
    onAddRow(result.row);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(csvText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([csvText], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'smartserve_sample_sales.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#12372A]/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="csv-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#E4DDD0] bg-[#FFF9EF] p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E4DDD0]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#2E8B57]">
              Daily Sales Intake Preview
            </p>
            <h2 id="csv-modal-title" className="mt-1 text-xl font-bold text-[#12372A]">
              Sample CSV Schema &amp; Manual Entry Form
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sample CSV dialog"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#CEC4B2] bg-white text-[#12372A] hover:bg-[#F5ECDC]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Manual entry form */}
        <form onSubmit={handleSubmit} className="mt-5 rounded-xl border border-[#E4DDD0] bg-white p-4">
          <p className="text-sm font-semibold text-[#12372A]">
            Add a demo row manually (no CSV export needed)
          </p>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
            <div>
              <label htmlFor="intake-date" className="block font-mono text-[11px] text-[#556157] mb-1">
                date
              </label>
              <input
                id="intake-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-lg border border-[#CEC4B2] bg-[#FFF9EF] px-2.5 py-2 font-mono text-xs text-[#12372A]"
              />
            </div>
            <div>
              <label htmlFor="intake-item" className="block font-mono text-[11px] text-[#556157] mb-1">
                item
              </label>
              <select
                id="intake-item"
                value={item}
                onChange={(e) => setItem(e.target.value)}
                className="w-full rounded-lg border border-[#CEC4B2] bg-[#FFF9EF] px-2.5 py-2 text-xs text-[#12372A]"
              >
                {MENU_BASELINES.map((m) => (
                  <option key={m.id} value={m.name}>
                    {m.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="intake-qty" className="block font-mono text-[11px] text-[#556157] mb-1">
                qty_sold
              </label>
              <input
                id="intake-qty"
                type="number"
                min={0}
                step={1}
                value={qtySoldRaw}
                onChange={(e) => setQtySoldRaw(e.target.value)}
                className="w-full rounded-lg border border-[#CEC4B2] bg-[#FFF9EF] px-2.5 py-2 font-mono text-xs text-[#12372A] tabular-nums"
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#12372A] px-3.5 py-2 text-xs font-semibold text-[#FFF9EF] hover:bg-[#1B4D3B] transition-colors whitespace-nowrap"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Append Row
            </button>
          </div>
          <label className="mt-3 inline-flex items-center gap-2 text-xs text-[#202820] cursor-pointer">
            <input
              type="checkbox"
              checked={stockoutFlag}
              onChange={(e) => setStockoutFlag(e.target.checked)}
              className="rounded border-[#CEC4B2] text-[#2E8B57]"
            />
            <span>Mark <code className="font-mono">stockout_flag = 1</code> (item ran out before service ended)</span>
          </label>
          {error && (
            <p className="mt-2 text-xs font-medium text-[#8C460E]" role="alert">
              {error}
            </p>
          )}
        </form>

        {/* Live CSV preview */}
        <div className="mt-4 rounded-xl bg-[#12372A] p-4 overflow-x-auto">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-white/15">
            <span className="font-mono text-[11px] text-[#FFF9EF]/75">
              smartserve_sample_sales.csv ({rows.length} rows)
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] text-[#FFF9EF] hover:bg-white/20 transition-colors"
              >
                {copied ? <Check className="h-3 w-3 text-[#F4A261]" /> : <Copy className="h-3 w-3" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center gap-1 rounded-full bg-[#FFF9EF] px-3 py-1 font-mono text-[11px] font-semibold text-[#12372A] hover:bg-[#F5ECDC] transition-colors"
              >
                <Download className="h-3 w-3" />
                Download
              </button>
            </div>
          </div>
          <pre className="font-mono text-xs leading-6 text-[#FFF9EF] whitespace-pre">
            <code>{csvText}</code>
          </pre>
        </div>

        <p className="mt-3 font-mono text-[11px] text-[#556157]">
          {DEMO_DATA_LABEL} Changes stay in this browser session only.
        </p>
      </div>
    </div>
  );
}
