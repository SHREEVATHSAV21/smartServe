import React from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Play,
} from 'lucide-react';
import {
  DEMO_DATA_LABEL,
  GITHUB_REPO_URL,
  HERO_MINI_TREND,
  MENU_BASELINES,
  SCENARIOS,
} from '../data/demoData';
import { computeSimulationRows, summarizeSimulation } from '../utils/forecast';
import { DishPhoto, GitHubIcon } from './BrandMark';

const HERO_PREVIEW_ITEMS = computeSimulationRows(MENU_BASELINES, SCENARIOS[0], {});
const HERO_SUMMARY = summarizeSimulation(HERO_PREVIEW_ITEMS);

const HERO_BAR_COMPARISON = HERO_PREVIEW_ITEMS.map((item) => ({
  name: item.name === 'Vegetable Biryani' ? 'Biryani' : item.name === 'Fried Rice' ? 'Rice' : item.name,
  forecast: item.forecastedDemand,
  actual: item.actualSold,
}));

export function Hero() {
  return (
    <section
      id="home"
      className="relative scroll-mt-20 pt-10 pb-16 sm:pt-12 sm:pb-20 lg:pt-14 lg:pb-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left column: Value proposition */}
          <div className="lg:col-span-5 lg:pt-4 animate-fade-rise">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center rounded-full border border-[#CEC4B2] bg-white px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wider text-[#12372A]">
                SANKALP 2.0 · TRACK DE · SK-DE-03
              </div>
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#12372A]/25 bg-[#EAF5EE] px-3 py-1.5 font-mono text-[11px] font-semibold text-[#12372A] hover:bg-[#12372A] hover:text-[#FFF9EF] hover:border-[#12372A] transition-colors whitespace-nowrap"
              >
                <GitHubIcon className="h-3.5 w-3.5 shrink-0" />
                <span>GitHub Repo</span>
                <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <h1 className="mt-6 text-[clamp(2.25rem,4.1vw,3.5rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#12372A]">
              Prepare Smarter. Waste Less. Serve Better.
            </h1>

            <p className="mt-5 max-w-[52ch] text-base sm:text-[17px] leading-relaxed text-[#202820]/85">
              SmartServe forecasts daily canteen demand from everyday sales
              records, helping kitchen operators plan item-wise preparation
              batches and reduce avoidable food waste.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3">
              <a
                href="#simulator"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#12372A] px-6 py-3.5 text-sm font-semibold text-[#FFF9EF] hover:bg-[#1B4D3B] transition-all duration-150 shadow-sm whitespace-nowrap group"
              >
                <span>Explore Dashboard</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#CEC4B2] bg-white px-6 py-3.5 text-sm font-semibold text-[#12372A] hover:border-[#12372A] hover:bg-[#F5ECDC]/50 transition-colors whitespace-nowrap"
              >
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>See How It Works</span>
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
              Stop guessing. Start serving with clear preparation plans.
            </p>
          </div>

          {/* Right column: Enhanced Kitchen Prep Command Card */}
          <div className="lg:col-span-7 animate-fade-rise animate-delay-1">
            <div className="rounded-2xl border border-[#E4DDD0] bg-white p-5 sm:p-6 shadow-[0_14px_40px_-24px_rgba(18,55,42,0.16)]">
              {/* Card Header */}
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#E4DDD0]">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#556157]">
                      Kitchen Prep Command Card
                    </p>
                    <span className="inline-flex items-center rounded-full bg-[#F5ECDC] border border-[#E4DDD0] px-2 py-0.5 font-mono text-[10px] font-medium text-[#12372A]">
                      Illustrative Demo Data
                    </span>
                  </div>
                  <h2 className="mt-1 text-lg font-bold tracking-tight text-[#12372A]">
                    Today&apos;s Menu &amp; Forecast Snapshot
                  </h2>
                </div>

                <div className="grid grid-cols-3 gap-4 text-right">
                  <div>
                    <p className="font-mono text-sm font-semibold text-[#12372A] tabular-nums">
                      {HERO_SUMMARY.totalSuggestedPrep}
                    </p>
                    <p className="text-[10px] text-[#556157]">Suggested prep</p>
                  </div>
                  <div>
                    <p className="font-mono text-sm font-semibold text-[#2E8B57] tabular-nums">
                      {HERO_SUMMARY.totalActualSold}
                    </p>
                    <p className="text-[10px] text-[#556157]">Actual sold</p>
                  </div>
                  <div>
                    <p className="font-mono text-sm font-semibold text-[#8C460E] tabular-nums">
                      {HERO_SUMMARY.totalLeftover}
                    </p>
                    <p className="text-[10px] text-[#556157]">Leftover</p>
                  </div>
                </div>
              </div>

              {/* Compact menu table header + items */}
              <div className="overflow-x-auto">
                <div className="min-w-[440px]">
                  <div className="grid grid-cols-12 items-center gap-2 py-2.5 font-mono text-[10px] uppercase tracking-wider text-[#556157] border-b border-[#E4DDD0]/70">
                    <span className="col-span-5">Today&apos;s Menu</span>
                    <span className="col-span-2 text-right">Pred.</span>
                    <span className="col-span-2 text-right">Prep</span>
                    <span className="col-span-1 text-right">Sold</span>
                    <span className="col-span-2 text-right">Status</span>
                  </div>

                  <div className="divide-y divide-[#E4DDD0]/65">
                    {HERO_PREVIEW_ITEMS.map((item) => {
                      const isRisk = item.status === 'STOCKOUT RISK';
                      return (
                        <div
                          key={item.id}
                          className="grid grid-cols-12 items-center gap-2 py-2.5 hover:bg-[#FFF9EF]/60 rounded-lg px-1 -mx-1 transition-colors"
                        >
                          <div className="col-span-5 flex items-center gap-2.5 min-w-0">
                            <DishPhoto
                              src={item.image}
                              alt={item.name}
                              objectPosition={item.imagePosition}
                              className="h-9 w-9 rounded-lg border border-[#E4DDD0] shrink-0"
                            />
                            <div className="min-w-0">
                              <p className="text-[13px] font-semibold text-[#12372A] truncate">
                                {item.name}
                              </p>
                              <p className="font-mono text-[10px] text-[#556157] tabular-nums">
                                {item.shortage > 0
                                  ? `Shortfall ${item.shortage}`
                                  : `Leftover ${item.leftover}`}
                              </p>
                            </div>
                          </div>

                          <span className="col-span-2 text-right font-mono text-xs text-[#202820] tabular-nums">
                            {item.forecastedDemand}
                          </span>
                          <span className="col-span-2 text-right font-mono text-xs font-semibold text-[#12372A] tabular-nums">
                            {item.suggestedPrep}
                          </span>
                          <span className="col-span-1 text-right font-mono text-xs text-[#556157] tabular-nums">
                            {item.actualSold}
                          </span>

                          <div className="col-span-2 flex justify-end">
                            {isRisk ? (
                              <span
                                title="Stockout risk"
                                className="inline-flex items-center gap-1 rounded-full bg-[#FEF1E4] border border-[#F4A261]/60 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-[#8C460E] whitespace-nowrap"
                              >
                                <AlertTriangle className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
                                RISK
                              </span>
                            ) : (
                              <span
                                title="Optimal batch"
                                className="inline-flex items-center gap-1 rounded-full bg-[#EAF5EE] border border-[#2E8B57]/40 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-[#12372A] whitespace-nowrap"
                              >
                                <CheckCircle2 className="h-2.5 w-2.5 shrink-0 text-[#2E8B57]" aria-hidden="true" />
                                OPTIMAL
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Dual mini charts: Weekly Demand Trend + Forecast vs Actual */}
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-12 gap-4 pt-4 border-t border-[#E4DDD0]">
                <div className="sm:col-span-6 rounded-xl bg-[#FFF9EF]/70 border border-[#E4DDD0]/80 p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#556157]">
                      Weekly Demand Trend
                    </span>
                    <span className="font-mono text-[10px] text-[#2E8B57]">
                      6 days
                    </span>
                  </div>
                  <div className="h-[92px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={HERO_MINI_TREND}
                        margin={{ top: 6, right: 6, bottom: 0, left: 6 }}
                      >
                        <defs>
                          <linearGradient id="heroForestFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#2E8B57" stopOpacity={0.28} />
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

                <div className="sm:col-span-6 rounded-xl bg-[#FFF9EF]/70 border border-[#E4DDD0]/80 p-3">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#556157]">
                      Forecast vs Actual
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#2E8B57]">
                      <ArrowDownRight className="h-3 w-3" aria-hidden="true" />
                      Demo
                    </span>
                  </div>
                  <div className="h-[92px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={HERO_BAR_COMPARISON}
                        margin={{ top: 6, right: 2, bottom: 0, left: 2 }}
                        barGap={2}
                      >
                        <XAxis
                          dataKey="name"
                          interval={0}
                          axisLine={false}
                          tickLine={false}
                          tick={{ fill: '#556157', fontSize: 9.5, fontFamily: 'JetBrains Mono' }}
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
                        <Bar dataKey="forecast" name="Forecast" fill="#2E8B57" radius={[3, 3, 0, 0]} />
                        <Bar dataKey="actual" name="Actual" fill="#F4A261" radius={[3, 3, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Mandatory honesty label */}
              <div className="mt-4 pt-3 border-t border-[#E4DDD0]/70 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#556157]">
                <span>{DEMO_DATA_LABEL}</span>
                <a
                  href="#simulator"
                  className="font-semibold text-[#2E8B57] hover:text-[#12372A] transition-colors"
                >
                  Open interactive simulator →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
