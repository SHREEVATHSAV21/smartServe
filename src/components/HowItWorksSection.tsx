import React from 'react';
import {
  ClipboardCheck,
  Database,
  LineChart,
  Upload,
} from 'lucide-react';

const STEPS = [
  {
    number: '01',
    title: 'Enter Data',
    description:
      'Upload daily sales CSV records or enter sold counts and stockout flags manually after service.',
    icon: Upload,
  },
  {
    number: '02',
    title: 'Analyse Demand',
    description:
      'Clean records and group patterns by menu item, weekday, and prior stockout indicators.',
    icon: Database,
  },
  {
    number: '03',
    title: 'Generate Forecast',
    description:
      'Estimate upcoming demand, apply campus event assumptions, and suggest practical batch counts.',
    icon: LineChart,
  },
  {
    number: '04',
    title: 'Track Results',
    description:
      'Record actual sold and leftover quantities so tomorrow’s moving-average baseline stays grounded.',
    icon: ClipboardCheck,
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="py-16 sm:py-20 lg:py-24 scroll-mt-16 border-t border-[#E4DDD0] bg-[#F5ECDC]/45"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wider text-[#2E8B57]">
            03 / HOW IT WORKS
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#12372A]">
            Four Simple Steps Before Every Service.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#556157]">
            A transparent cycle built around how canteen staff already plan,
            cook, and close each shift.
          </p>
        </div>

        <div className="relative mt-12">
          {/* Desktop connecting line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-12 right-12 h-px bg-[#CEC4B2]"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className={`relative rounded-2xl border border-[#E4DDD0] bg-white p-6 hover-lift animate-fade-rise ${
                    index === 1
                      ? 'animate-delay-1'
                      : index === 2
                      ? 'animate-delay-2'
                      : index === 3
                      ? 'animate-delay-3'
                      : ''
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#12372A] text-[#FFF9EF]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#556157]">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[#12372A]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#556157]">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
