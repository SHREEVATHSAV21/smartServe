import React from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Database,
  FileSpreadsheet,
  Filter,
  SlidersHorizontal,
  UserCheck,
} from 'lucide-react';
import { GITHUB_REPO_URL, PLANNED_STACK } from '../data/demoData';
import { GitHubIcon } from './BrandMark';

const PIPELINE_NODES = [
  {
    step: '01',
    title: 'Billing CSV / Form',
    subtitle: 'Daily sales intake',
    icon: FileSpreadsheet,
  },
  {
    step: '02',
    title: 'Clean & Group (Pandas)',
    subtitle: 'Item & weekday rollup',
    icon: Filter,
  },
  {
    step: '03',
    title: 'Forecast + Events',
    subtitle: 'Moving average & tags',
    icon: SlidersHorizontal,
  },
  {
    step: '04',
    title: 'Staff Review & Override',
    subtitle: 'Human-in-the-loop check',
    icon: UserCheck,
  },
  {
    step: '05',
    title: 'Log Actuals (SQLite)',
    subtitle: 'Sold & leftover history',
    icon: Database,
  },
];

export function PipelineSection() {
  return (
    <section
      id="pipeline"
      className="py-16 sm:py-20 lg:py-24 scroll-mt-16 border-t border-[#E4DDD0] bg-[#F5ECDC]/45"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wider text-[#2E8B57]">
              05 / DATA PIPELINE &amp; TECH STACK
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#12372A]">
              Lightweight, Transparent Data Engineering.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#556157]">
              Designed to stay easy to inspect, audit, and run on modest campus
              hardware without complex cloud dependencies.
            </p>
          </div>
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 self-start md:self-auto rounded-full border border-[#CEC4B2] bg-white px-4 py-2 font-mono text-xs font-semibold text-[#12372A] hover:border-[#12372A] hover:bg-[#EAF5EE] transition-colors whitespace-nowrap shrink-0"
          >
            <GitHubIcon className="h-3.5 w-3.5 shrink-0" />
            <span>Inspect Source on GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>

        {/* Horizontal pipeline flow (stacked on mobile) */}
        <div className="mt-10 flex flex-col lg:flex-row lg:items-stretch gap-3">
          {PIPELINE_NODES.map((node, index) => {
            const Icon = node.icon;
            return (
              <React.Fragment key={node.step}>
                <div className="flex-1 rounded-2xl border border-[#E4DDD0] bg-white p-5 hover-lift flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#EAF5EE] text-[#12372A]">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-[11px] font-semibold text-[#556157]">
                      {node.step}
                    </span>
                  </div>
                  <div className="mt-4">
                    <h3 className="text-sm font-bold text-[#12372A] leading-snug">
                      {node.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#556157]">
                      {node.subtitle}
                    </p>
                  </div>
                </div>

                {index < PIPELINE_NODES.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="flex items-center justify-center text-[#556157] py-0.5 lg:py-0 shrink-0"
                  >
                    <ArrowRight className="hidden lg:block h-4 w-4" />
                    <ArrowDown className="lg:hidden h-4 w-4" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Planned stack pills */}
        <div className="mt-8 rounded-2xl border border-[#E4DDD0] bg-white p-5 sm:p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#556157]">
                Planned Stack (Prototype Architecture)
              </p>
              <p className="mt-1 text-sm text-[#556157]">
                Selected for data clarity, low maintenance, and local SQLite persistence.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {PLANNED_STACK.map((item) => (
                <div
                  key={item.name}
                  className="inline-flex items-center gap-2 rounded-full border border-[#CEC4B2] bg-[#FFF9EF] px-3.5 py-1.5"
                >
                  <span className="font-mono text-xs font-semibold text-[#12372A]">
                    {item.name}
                  </span>
                  <span className="text-[11px] text-[#556157] hidden sm:inline">
                    · {item.role}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
