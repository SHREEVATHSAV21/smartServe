import React from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  HelpCircle,
  Trash2,
  X,
} from 'lucide-react';

const PROBLEMS = [
  {
    icon: HelpCircle,
    title: 'Uncertain Demand',
    description:
      'Staff often have limited visibility into upcoming daily demand when weekdays, exam schedules, and campus attendance shift quickly.',
  },
  {
    icon: Trash2,
    title: 'Food Waste',
    description:
      'Preparing more than needed to stay safe can leave unsold food at the end of service, straining ingredients and kitchen effort.',
  },
  {
    icon: AlertCircle,
    title: 'Unexpected Shortages',
    description:
      'Underestimating demand for popular items can lead to early stockouts, leaving students waiting or settling for alternatives.',
  },
];

const TELEMETRY_STEPS = [
  { step: '01', label: 'Variable Lunch Demand' },
  { step: '02', label: 'Blind Batch Cooking' },
  { step: '03', label: 'Stockouts & Leftovers' },
  { step: '04', label: 'Measure, Learn & Improve' },
];

export function ProblemSection() {
  return (
    <section
      id="problem"
      className="py-16 sm:py-20 lg:py-24 border-t border-[#E4DDD0]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wider text-[#2E8B57]">
            01 / THE PROBLEM
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#12372A]">
            Every Unplanned Meal Has a Cost.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#556157]">
            College canteens cook high-volume batches against shifting daily
            schedules. Without structured sales visibility, teams rely on rough
            memory from previous days.
          </p>
        </div>

        {/* 3 problem cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {PROBLEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="hover-lift rounded-2xl border border-[#E4DDD0] bg-white p-6"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FEF1E4] text-[#8C460E]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#12372A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#556157]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* 4-step telemetry strip with arrows */}
        <div className="mt-8 rounded-2xl border border-[#E4DDD0] bg-[#F5ECDC]/60 p-4 sm:p-5">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
            {TELEMETRY_STEPS.map((node, index) => (
              <React.Fragment key={node.step}>
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-mono text-xs font-semibold text-[#12372A] shrink-0">
                    {node.step}
                  </span>
                  <span
                    className={`text-sm font-semibold ${
                      index === 3 ? 'text-[#2E8B57]' : 'text-[#12372A]'
                    }`}
                  >
                    {node.label}
                  </span>
                </div>
                {index < TELEMETRY_STEPS.length - 1 && (
                  <ArrowRight
                    className="hidden lg:block h-4 w-4 text-[#556157] shrink-0"
                    aria-hidden="true"
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Contrast cards: orange top border vs green top border */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-[#E4DDD0] border-t-4 border-t-[#F4A261] bg-white p-6 sm:p-7">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-lg font-bold text-[#12372A]">
                Today (Guesswork)
              </h3>
              <span className="font-mono text-[11px] font-medium text-[#8C460E]">
                Unstructured
              </span>
            </div>
            <ul className="mt-5 space-y-3 text-sm text-[#202820]/85">
              <li className="flex items-start gap-2.5">
                <X className="h-4 w-4 text-[#8C460E] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Prep quantities estimated informally from memory.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <X className="h-4 w-4 text-[#8C460E] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Early stockouts look like lower demand if not flagged.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <X className="h-4 w-4 text-[#8C460E] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Leftovers rarely recorded per item after busy lunch hours.</span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-[#E4DDD0] border-t-4 border-t-[#2E8B57] bg-white p-6 sm:p-7">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-lg font-bold text-[#12372A]">
                With SmartServe (Data-Backed)
              </h3>
              <span className="font-mono text-[11px] font-medium text-[#2E8B57]">
                Explainable
              </span>
            </div>
            <ul className="mt-5 space-y-3 text-sm text-[#202820]/85">
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-[#2E8B57] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Item-wise demand baseline built from past sales records.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-[#2E8B57] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Explicit stockout flags preserve true demand signals.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-[#2E8B57] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Staff review every batch and log actuals to refine tomorrow.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
