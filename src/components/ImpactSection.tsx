import React from 'react';
import { CalendarCheck2, Leaf, UtensilsCrossed } from 'lucide-react';
import { DISH_IMAGES } from '../data/demoData';
import { DishPhoto } from './BrandMark';

const BENEFITS = [
  {
    icon: CalendarCheck2,
    title: 'Better preparation planning',
    description:
      'Designed to help kitchen leads move from rough morning guesses to structured, batch-ready preparation plans grounded in past sales records.',
  },
  {
    icon: Leaf,
    title: 'Fewer avoidable leftovers',
    description:
      'Designed to help teams spot repeated over-preparation per item and adjust cooking quantities gradually over time.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Improved food availability',
    description:
      'Designed to help reduce preventable early stockouts on popular items by flagging constrained days before calculating the next forecast.',
  },
];

export function ImpactSection() {
  return (
    <section
      id="impact"
      className="py-16 sm:py-20 lg:py-24 scroll-mt-20 border-t border-[#E4DDD0]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="font-mono text-xs font-medium tracking-wider text-[#2E8B57]">
              06 / IMPACT
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#12372A]">
              Small Decisions. Meaningful Impact.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#556157]">
              SmartServe is a hackathon prototype exploring potential impact in
              daily campus kitchens. It makes no claimed deployment metrics—its
              focus is giving staff clearer data before cooking begins.
            </p>

            <div className="mt-8 space-y-4">
              {BENEFITS.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div
                    key={benefit.title}
                    className="flex items-start gap-4 rounded-2xl border border-[#E4DDD0] bg-white p-5 hover-lift"
                  >
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF5EE] text-[#12372A]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#12372A]">
                        {benefit.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#556157]">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] rounded-2xl overflow-hidden border border-[#E4DDD0]">
              <DishPhoto
                src={DISH_IMAGES.kitchenPrep}
                alt="Campus canteen kitchen with commercial griddles, exhaust hood, staff preparing pots, and stainless steel prep table with batter and fresh ingredients"
                className="h-full w-full"
                objectPosition="center 60%"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D271E]/95 via-[#12372A]/75 to-transparent p-6 pt-16">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#F4A261]">
                  Potential impact focus
                </p>
                <p className="mt-1 text-base sm:text-lg font-semibold text-[#FFF9EF] max-w-md">
                  Calm, predictable morning prep where cooks stay firmly in
                  control of every batch.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
