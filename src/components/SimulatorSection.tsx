import React, { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle2,
  Minus,
  RotateCcw,
} from 'lucide-react';
import {
  DEMO_DATA_LABEL,
  MENU_BASELINES,
  SCENARIOS,
  SIMULATOR_BADGE_LABEL,
  WEEKLY_DEMAND_BASE,
  type ScenarioId,
} from '../data/demoData';
import {
  computeSimulationRows,
  scaleWeeklyDemand,
  summarizeSimulation,
} from '../utils/forecast';
import { DishPhoto } from './BrandMark';

export function SimulatorSection() {
  const [scenarioId, setScenarioId] = useState<ScenarioId>('regular');
  const [overrides, setOverrides] = useState<Record<string, number | undefined>>({});

  const activeScenario = useMemo(
    () => SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0],
    [scenarioId]
  );

  const rows = useMemo(
    () => computeSimulationRows(MENU_BASELINES, activeScenario, overrides),
    [activeScenario, overrides]
  );

  const summary = useMemo(() => summarizeSimulation(rows), [rows]);

  const weeklySeries = useMemo(
    () => scaleWeeklyDemand(WEEKLY_DEMAND_BASE, activeScenario.multiplier),
    [activeScenario.multiplier]
  );

  const comparisonChartData = useMemo(
    () =>
      rows.map((row) => ({
        name: row.name === 'Vegetable Biryani' ? 'Biryani' : row.name,
        forecast: row.forecastedDemand,
        prep: row.activePrep,
        actual: row.actualSold,
      })),
    [rows]
  );

  const hasOverrides = Object.values(overrides).some((val) => val !== undefined);

  const handleOverrideChange = (itemId: string, rawValue: string) => {
    if (rawValue.trim() === '') {
      setOverrides((prev) => ({ ...prev, [itemId]: undefined }));
      return;
    }
    const parsed = Number(rawValue);
    if (!Number.isFinite(parsed) || parsed < 0) {
      return;
    }
    setOverrides((prev) => ({ ...prev, [itemId]: Math.min(999, Math.round(parsed)) }));
  };

  const handleReset = () => {
    setOverrides({});
  };

  return (
    <section
      id="simulator"
      className="py-16 sm:py-20 lg:py-24 scroll-mt-16 border-t border-[#E4DDD0]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <p className="font-mono text-xs font-medium tracking-wider text-[#2E8B57]">
                04 / INTERACTIVE SIMULATOR &amp; DASHBOARD
              </p>
              <span className="inline-flex items-center rounded-full border border-[#CEC4B2] bg-white px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#12372A]">
                {SIMULATOR_BADGE_LABEL}
              </span>
            </div>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#12372A]">
              Test Tomorrow&apos;s Kitchen Plan.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#556157]">
              Switch campus day types to see how planning multipliers adjust
              demand forecasts and batch plans, then override any dish manually
              like a kitchen lead.
            </p>
          </div>

          <p className="font-mono text-[11px] text-[#556157] shrink-0">
            {DEMO_DATA_LABEL}
          </p>
        </div>

        {/* Control Bar: Day-type selector pills + Reset */}
        <div className="mt-8 rounded-2xl border border-[#E4DDD0] bg-white p-4 sm:p-5">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#556157]">
                Day-Type Assumption (Editable planning multipliers)
              </p>
              <div
                className="mt-2.5 flex flex-wrap gap-2"
                role="group"
                aria-label="Select campus day type scenario"
              >
                {SCENARIOS.map((sc) => {
                  const isActive = sc.id === scenarioId;
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setScenarioId(sc.id)}
                      className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                        isActive
                          ? 'bg-[#12372A] text-[#FFF9EF]'
                          : 'bg-[#FFF9EF] border border-[#CEC4B2] text-[#12372A] hover:border-[#12372A]'
                      }`}
                    >
                      {sc.label}{' '}
                      <span
                        className={`ml-1 font-mono text-[11px] ${
                          isActive ? 'text-[#F4A261]' : 'text-[#556157]'
                        }`}
                      >
                        ({sc.multiplier.toFixed(2)}x)
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-3 lg:self-end">
              <button
                type="button"
                onClick={handleReset}
                disabled={!hasOverrides}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  hasOverrides
                    ? 'border-[#12372A] bg-white text-[#12372A] hover:bg-[#F5ECDC]'
                    : 'border-[#E4DDD0] bg-[#FFF9EF] text-[#556157]/60 cursor-not-allowed'
                }`}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset overrides
              </button>
            </div>
          </div>

          <p className="mt-3 text-xs text-[#556157]">{activeScenario.note}</p>
        </div>

        {/* Summary Bar */}
        <div
          className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4"
          data-testid="simulator-summary"
        >
          <div className="rounded-2xl border border-[#E4DDD0] bg-white p-5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#556157]">
              Total Batches Planned
            </p>
            <p className="mt-2 font-mono text-2xl sm:text-3xl font-semibold text-[#12372A] tabular-nums">
              {summary.totalBatchesPlanned} batches
            </p>
            <p className="mt-1 text-xs text-[#556157] tabular-nums">
              {summary.totalSuggestedPrep} plates across {rows.length} menu items
            </p>
          </div>

          <div className="rounded-2xl border border-[#E4DDD0] bg-white p-5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#556157]">
              Stockout Risk
            </p>
            <div className="mt-2 flex items-center gap-2.5">
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#12372A] tabular-nums">
                {summary.stockoutRiskCount}{' '}
                <span className="text-base font-medium text-[#556157]">
                  {summary.stockoutRiskCount === 1 ? 'item' : 'items'}
                </span>
              </p>
              {summary.stockoutRiskCount > 0 ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF1E4] border border-[#F4A261]/60 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#8C460E]">
                  <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                  Review prep
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#EAF5EE] border border-[#2E8B57]/40 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#12372A]">
                  <CheckCircle2 className="h-3 w-3 text-[#2E8B57]" aria-hidden="true" />
                  Covered
                </span>
              )}
            </div>
            <p className="mt-1 text-xs text-[#556157]">
              Items where active prep trails forecast or demo sales
            </p>
          </div>

          <div className="rounded-2xl border border-[#E4DDD0] bg-white p-5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#556157]">
              Potential Leftover Change
            </p>
            <div className="mt-2 flex items-center gap-2">
              {summary.leftoverDirectionLabel === 'Lower leftover risk' ? (
                <ArrowDownRight className="h-6 w-6 text-[#2E8B57] shrink-0" aria-hidden="true" />
              ) : summary.leftoverDirectionLabel === 'Higher leftover risk' ? (
                <ArrowUpRight className="h-6 w-6 text-[#8C460E] shrink-0" aria-hidden="true" />
              ) : (
                <Minus className="h-6 w-6 text-[#556157] shrink-0" aria-hidden="true" />
              )}
              <p className="text-xl sm:text-2xl font-bold tracking-tight text-[#12372A]">
                {summary.leftoverDirectionLabel}
              </p>
            </div>
            <p className="mt-1 text-xs text-[#556157]">
              {summary.leftoverDirectionNote} (qualitative direction only)
            </p>
          </div>
        </div>

        {/* Menu Planning Table with Worker Override */}
        <div className="mt-5 rounded-2xl border border-[#E4DDD0] bg-white overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-4 border-b border-[#E4DDD0] bg-[#FFF9EF]/50">
            <div>
              <h3 className="text-base font-bold text-[#12372A]">
                Item-Wise Preparation &amp; Override Table
              </h3>
              <p className="text-xs text-[#556157]">
                Enter a number in Worker Override to simulate staff judgement before cooking.
              </p>
            </div>
            <span className="font-mono text-[11px] text-[#556157]">
              Scenario: {activeScenario.label} ({activeScenario.multiplier.toFixed(2)}x)
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E4DDD0] bg-[#FFF9EF]/80 font-mono text-[11px] uppercase tracking-wider text-[#556157]">
                  <th className="py-3 px-5 font-medium">Today&apos;s Menu</th>
                  <th className="py-3 px-4 font-medium text-right">Forecasted Demand</th>
                  <th className="py-3 px-4 font-medium text-right">Suggested Prep</th>
                  <th className="py-3 px-4 font-medium text-right">Worker Override</th>
                  <th className="py-3 px-4 font-medium text-right">Actual Sold</th>
                  <th className="py-3 px-4 font-medium text-right">Leftover</th>
                  <th className="py-3 px-5 font-medium text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4DDD0]/70 text-sm">
                {rows.map((row) => {
                  const isRisk = row.status === 'STOCKOUT RISK';
                  const isExcess = row.status === 'EXCESS BUFFER';
                  const overrideVal = overrides[row.id];

                  return (
                    <tr
                      key={row.id}
                      className="hover:bg-[#FFF9EF]/60 transition-colors"
                    >
                      <td className="py-3.5 px-5">
                        <div className="flex items-center gap-3">
                          <DishPhoto
                            src={row.image}
                            alt={row.name}
                            objectPosition={row.imagePosition}
                            className="h-9 w-9 rounded-lg border border-[#E4DDD0] shrink-0"
                          />
                          <div>
                            <p className="font-semibold text-[#12372A]">
                              {row.name}
                            </p>
                            <p className="font-mono text-[10px] text-[#556157]">
                              Batch of {row.batchSize} {row.unitLabel}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums text-[#202820]">
                        {row.forecastedDemand}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums text-[#12372A] font-medium">
                        {row.suggestedPrep}
                        <span className="block text-[10px] font-normal text-[#556157]">
                          {row.batchesPlanned} {row.batchesPlanned === 1 ? 'batch' : 'batches'}
                        </span>
                      </td>
                      <td className="relative py-3.5 px-4 text-right">
                        <label htmlFor={`override-${row.id}`} className="sr-only">
                          Worker Override for {row.name}
                        </label>
                        <input
                          id={`override-${row.id}`}
                          type="number"
                          min={0}
                          max={999}
                          step={5}
                          placeholder={String(row.suggestedPrep)}
                          value={overrideVal === undefined ? '' : overrideVal}
                          onChange={(e) => handleOverrideChange(row.id, e.target.value)}
                          className={`w-24 rounded-lg border px-2.5 py-1.5 text-right font-mono text-sm tabular-nums bg-white transition-colors ${
                            row.isOverridden
                              ? 'border-[#12372A] text-[#12372A] font-semibold bg-[#FFF9EF]'
                              : 'border-[#CEC4B2] text-[#202820]'
                          }`}
                        />
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums text-[#202820]">
                        {row.actualSold}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums">
                        {row.shortage > 0 ? (
                          <span className="text-[#8C460E] font-medium">
                            -{row.shortage} short
                          </span>
                        ) : (
                          <span className="text-[#202820]">{row.leftover}</span>
                        )}
                      </td>
                      <td className="py-3.5 px-5 text-right">
                        {isRisk ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF1E4] border border-[#F4A261]/60 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#8C460E] whitespace-nowrap">
                            <AlertTriangle className="h-3 w-3" aria-hidden="true" />
                            STOCKOUT RISK
                          </span>
                        ) : isExcess ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#F5ECDC] border border-[#CEC4B2] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#202820] whitespace-nowrap">
                            EXCESS BUFFER
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#EAF5EE] border border-[#2E8B57]/40 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#12372A] whitespace-nowrap">
                            <CheckCircle2 className="h-3 w-3 text-[#2E8B57]" aria-hidden="true" />
                            OPTIMAL BATCH
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Charts Row (#insights) */}
        <div
          id="insights"
          className="mt-6 scroll-mt-24 grid grid-cols-1 lg:grid-cols-2 gap-5"
        >
          {/* Weekly Demand Chart */}
          <div className="rounded-2xl border border-[#E4DDD0] bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <div>
                <h3 className="text-base font-bold text-[#12372A]">
                  Weekly Demand Pattern
                </h3>
                <p className="text-xs text-[#556157]">
                  Scaled by {activeScenario.label} ({activeScenario.multiplier.toFixed(2)}x) assumption
                </p>
              </div>
              <div className="flex items-center gap-3 font-mono text-[11px] text-[#556157]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-sm bg-[#12372A]" aria-hidden="true" />
                  Baseline
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-sm bg-[#2E8B57]" aria-hidden="true" />
                  Forecast
                </span>
              </div>
            </div>

            <div className="h-[260px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={weeklySeries}
                  margin={{ top: 8, right: 12, bottom: 4, left: -12 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#E4DDD0" vertical={false} />
                  <XAxis
                    dataKey="day"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#556157', fontSize: 12, fontFamily: 'JetBrains Mono' }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#556157', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#12372A',
                      border: 'none',
                      borderRadius: '10px',
                      color: '#FFF9EF',
                      fontSize: '12px',
                      fontFamily: 'JetBrains Mono',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="baseline"
                    name="Baseline Demand"
                    stroke="#12372A"
                    strokeWidth={2.25}
                    dot={{ r: 3.5, fill: '#12372A' }}
                    activeDot={{ r: 5 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="forecast"
                    name="Predicted Demand"
                    stroke="#2E8B57"
                    strokeWidth={2.25}
                    strokeDasharray="5 4"
                    dot={{ r: 3.5, fill: '#2E8B57' }}
                    activeDot={{ r: 5 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Forecast vs Actual Bar Chart */}
          <div className="rounded-2xl border border-[#E4DDD0] bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
              <div>
                <h3 className="text-base font-bold text-[#12372A]">
                  Forecast vs Actual Comparison
                </h3>
                <p className="text-xs text-[#556157]">
                  Updates live when you change day type or worker overrides
                </p>
              </div>
              <div className="flex items-center gap-3 font-mono text-[11px] text-[#556157]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-sm bg-[#12372A]" aria-hidden="true" />
                  Prep
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-sm bg-[#2E8B57]" aria-hidden="true" />
                  Forecast
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-sm bg-[#F4A261]" aria-hidden="true" />
                  Sold
                </span>
              </div>
            </div>

            <div className="h-[260px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={comparisonChartData}
                  margin={{ top: 8, right: 8, bottom: 4, left: -12 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#E4DDD0" vertical={false} />
                  <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#556157', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#556157', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#12372A',
                      border: 'none',
                      borderRadius: '10px',
                      color: '#FFF9EF',
                      fontSize: '12px',
                      fontFamily: 'JetBrains Mono',
                    }}
                  />
                  <Bar dataKey="prep" name="Planned Prep" fill="#12372A" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="forecast" name="Forecast" fill="#2E8B57" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="actual" name="Actual Sold" fill="#F4A261" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <p className="mt-4 font-mono text-[11px] text-[#556157] text-center">
          {DEMO_DATA_LABEL} Event multipliers are adjustable planning assumptions, not measured results.
        </p>
      </div>
    </section>
  );
}
