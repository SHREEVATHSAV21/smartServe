import React from 'react';
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { AlertTriangle, ArrowDownRight, ArrowRight, CheckCircle2, Play } from 'lucide-react';
import {
  DEMO_DATA_LABEL,
  HERO_MINI_TREND,
  MENU_BASELINES,
  SCENARIOS,
} from '../data/demoData';
import { computeSimulationRows, summarizeSimulation } from '../utils/forecast';
import { DishPhoto } from './BrandMark';

const HERO_PREVIEW_ITEMS = computeSimulationRows(MENU_BASELINES, SCENARIOS[0], {});
const HERO_SUMMARY = summarizeSimulation(HERO_PREVIEW_ITEMS);

export function Hero() {
  return (
    <section
      id="home"
      className="relative scroll-mt-16 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column: Value proposition */}
          <div className="lg:col-span-6 lg:pt-4 animate-fade-rise">
            <div className="inline-flex items-center rounded-full border border-[#CEC4B2] bg-white px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wider text-[#12372A]">
              SANKALP 2.0 · TRACK DE · SK-DE-03
            </div>

            <h1 className="mt-6 text-[clamp(2.35rem,4.4vw,3.85rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#12372A]">
              Stop Guessing. Start Serving Smarter.
            </h1>

            <p className="mt-5 max-w-[54ch] text-base sm:text-lg leading-relaxed text-[#202820]/85">
              SmartServe transforms everyday canteen sales data into actionable
              demand forecasts, helping kitchens prepare the right quantities and
              reduce avoidable food waste.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <a
                href="#simulator"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#12372A] px-6 py-3.5 text-sm font-semibold text-[#FFF9EF] hover:bg-[#1B4D3B] transition-colors whitespace-nowrap"
              >
                Explore SmartServe
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#CEC4B2] bg-white px-6 py-3.5 text-sm font-semibold text-[#12372A] hover:border-[#12372A] hover:bg-[#F5ECDC]/50 transition-colors whitespace-nowrap"
              >
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                See How It Works
              </a>
            </div>

            <p className="mt-8 pt-6 border-t border-[#E4DDD0] text-xs sm:text-[13px] font-medium text-[#556157] leading-relaxed">
              Explainable moving-average model
              <span aria-hidden="true"> · </span>
              Human-in-the-loop staff override
              <span aria-hidden="true"> · </span>
              No POS lock-in
            </p>

            <p className="mt-3 text-xs font-mono text-[#556157]">
              Prepare smarter. Waste less. Serve better.
            </p>
          </div>

          {/* Right column: Kitchen Prep Command Card */}
          <div className="lg:col-span-6 animate-fade-rise animate-delay-1">
            <div className="rounded-2xl border border-[#E4DDD0] bg-white p-5 sm:p-6">
              {/* Card Header */}
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#E4DDD0]">
                <div>
                  <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#556157]">
                    Kitchen Prep Command Card
                  </p>
                  <h2 className="mt-1 text-lg font-bold tracking-tight text-[#12372A]">
                    Today&apos;s Lunch Forecast
                  </h2>
                </div>
                <div className="text-right">
                  <p className="font-mono text-xs font-medium text-[#12372A] tabular-nums">
                    {HERO_SUMMARY.totalSuggestedPrep} plates
                  </p>
                  <p className="text-[11px] text-[#556157]">
                    Suggested total prep
                  </p>
                </div>
              </div>

              {/* Dish list with thumbnails and status pills */}
              <div className="divide-y divide-[#E4DDD0]/75">
                {HERO_PREVIEW_ITEMS.map((item) => {
                  const isRisk = item.status === 'STOCKOUT RISK';
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 py-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <DishPhoto
                          src={item.image}
                          alt={item.name}
                          objectPosition={item.imagePosition}
                          className="h-10 w-10 rounded-lg border border-[#E4DDD0] shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#12372A] truncate">
                            {item.name}
                          </p>
                          <p className="font-mono text-[11px] text-[#556157] tabular-nums">
                            {item.shortage > 0
                              ? `Prep ${item.suggestedPrep} · Shortfall ${item.shortage}`
                              : `Prep ${item.suggestedPrep} · Est. leftover ${item.leftover}`}
                          </p>
                        </div>
                      </div>

                      <div className="shrink-0">
                        {isRisk ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF1E4] border border-[#F4A261]/60 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wide text-[#8C460E] whitespace-nowrap">
                            <AlertTriangle className="h-3 w-3 shrink-0" aria-hidden="true" />
                            STOCKOUT RISK
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#EAF5EE] border border-[#2E8B57]/40 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wide text-[#12372A] whitespace-nowrap">
                            <CheckCircle2 className="h-3 w-3 shrink-0 text-[#2E8B57]" aria-hidden="true" />
                            OPTIMAL BATCH
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Mini demand trend + leftover tracking */}
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-12 gap-4 pt-4 border-t border-[#E4DDD0]">
                <div className="sm:col-span-8">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#556157]">
                      6-Day Demand Trend
                    </span>
                    <span className="font-mono text-[10px] text-[#2E8B57]">
                      Forecast vs Sold
                    </span>
                  </div>
                  <div className="h-[92px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={HERO_MINI_TREND} margin={{ top: 6, right: 8, bottom: 0, left: 8 }}>
                        <defs>
                          <linearGradient id="heroForestFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#2E8B57" stopOpacity={0.26} />
                            <stop offset="95%" stopColor="#2E8B57" stopOpacity={0.02} />
                          </linearGradient>
                        </defs>
                        <YAxis hide domain={[260, 610]} />
                        <XAxis
                          dataKey="day"
                          interval={0}
                          axisLine={false}
                          tickLine={false}
                          tick={{ fill: '#556157', fontSize: 10, fontFamily: 'JetBrains Mono' }}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#12372A',
                            border: 'none',
                            borderRadius: '8px',
                            color: '#FFF9EF',
                            fontSize: '11px',
                            fontFamily: 'JetBrains Mono',
                          }}
                        />
                        <Area
                          type="monotone"
                          dataKey="forecast"
                          name="Forecast"
                          stroke="#12372A"
                          strokeWidth={1.85}
                          fill="url(#heroForestFill)"
                        />
                        <Area
                          type="monotone"
                          dataKey="actual"
                          name="Sold"
                          stroke="#F4A261"
                          strokeWidth={1.6}
                          fill="none"
                          strokeDasharray="3 3"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="sm:col-span-4 flex flex-col justify-between rounded-xl bg-[#FFF9EF] border border-[#E4DDD0] p-3">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#556157]">
                    Leftover Tracking
                  </span>
                  <div className="mt-2">
                    <p className="font-mono text-xl font-semibold text-[#12372A] tabular-nums">
                      {HERO_SUMMARY.totalLeftover} plates
                    </p>
                    <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-medium text-[#2E8B57]">
                      <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                      Illustrative buffer
                    </p>
                  </div>
                </div>
              </div>

              {/* Mandatory honesty label */}
              <p className="mt-4 pt-3 border-t border-[#E4DDD0]/70 font-mono text-[11px] text-[#556157]">
                {DEMO_DATA_LABEL}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
