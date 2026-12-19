import type {
  MenuItemBaseline,
  SampleCsvRow,
  Scenario,
  WeeklyDemandPoint,
} from '../data/demoData';

export type BatchStatus = 'STOCKOUT RISK' | 'OPTIMAL BATCH' | 'EXCESS BUFFER';

export interface SimulatedItemRow {
  id: string;
  name: string;
  category: string;
  batchSize: number;
  unitLabel: string;
  forecastedDemand: number;
  suggestedPrep: number;
  activePrep: number;
  isOverridden: boolean;
  actualSold: number;
  leftover: number;
  shortage: number;
  batchesPlanned: number;
  unplannedPrep: number;
  unplannedLeftover: number;
  status: BatchStatus;
  stockoutFlagHistory: boolean;
  image: string;
  imagePosition?: string;
}

export interface SimulatorSummary {
  totalBatchesPlanned: number;
  totalSuggestedPrep: number;
  totalActualSold: number;
  totalLeftover: number;
  unplannedTotalLeftover: number;
  stockoutRiskCount: number;
  optimalBatchCount: number;
  leftoverDirectionLabel: 'Lower leftover risk' | 'Balanced buffer' | 'Higher leftover risk';
  leftoverDirectionNote: string;
}

/**
 * Round planned preparation up to the nearest practical kitchen batch.
 */
export function roundToBatch(quantity: number, batchSize: number): number {
  const safeQty = Math.max(0, Math.round(quantity));
  const safeBatch = Math.max(1, batchSize);
  return Math.ceil(safeQty / safeBatch) * safeBatch;
}

/**
 * Classify preparation status by comparing active planned prep against expected demand.
 */
export function classifyPrepStatus(
  activePrep: number,
  forecastedDemand: number,
  batchSize: number,
  actualSold: number
): BatchStatus {
  if (activePrep < actualSold || activePrep < Math.ceil(forecastedDemand * 0.96)) {
    return 'STOCKOUT RISK';
  }
  if (activePrep - forecastedDemand > batchSize * 1.25) {
    return 'EXCESS BUFFER';
  }
  return 'OPTIMAL BATCH';
}

/**
 * Compute per-item simulation rows given a selected day-type scenario and optional worker overrides.
 */
export function computeSimulationRows(
  items: MenuItemBaseline[],
  scenario: Scenario,
  overrides: Record<string, number | undefined>
): SimulatedItemRow[] {
  return items.map((item) => {
    const forecastedDemand = Math.max(0, Math.round(item.baseForecast * scenario.multiplier));
    const suggestedPrep = roundToBatch(forecastedDemand, item.batchSize);
    const rawOverride = overrides[item.id];
    const hasOverride = typeof rawOverride === 'number' && Number.isFinite(rawOverride) && rawOverride >= 0;
    const activePrep = hasOverride ? Math.round(rawOverride) : suggestedPrep;

    const actualSold = Math.max(0, Math.round(item.baseActualSold * scenario.multiplier));
    const leftover = Math.max(0, activePrep - actualSold);
    const shortage = Math.max(0, actualSold - activePrep);
    const batchesPlanned = Math.ceil(activePrep / Math.max(1, item.batchSize));

    const unplannedPrep = roundToBatch(item.unplannedPrep * scenario.multiplier, item.batchSize);
    const unplannedLeftover = Math.max(0, unplannedPrep - actualSold);

    const status = classifyPrepStatus(activePrep, forecastedDemand, item.batchSize, actualSold);

    return {
      id: item.id,
      name: item.name,
      category: item.category,
      batchSize: item.batchSize,
      unitLabel: item.unitLabel,
      forecastedDemand,
      suggestedPrep,
      activePrep,
      isOverridden: hasOverride && Math.round(rawOverride!) !== suggestedPrep,
      actualSold,
      leftover,
      shortage,
      batchesPlanned,
      unplannedPrep,
      unplannedLeftover,
      status,
      stockoutFlagHistory: item.stockoutFlagHistory,
      image: item.image,
      imagePosition: item.imagePosition,
    };
  });
}

/**
 * Compute aggregate summary KPIs using honest qualitative wording for potential leftover change.
 */
export function summarizeSimulation(rows: SimulatedItemRow[]): SimulatorSummary {
  const totalBatchesPlanned = rows.reduce((sum, row) => sum + row.batchesPlanned, 0);
  const totalSuggestedPrep = rows.reduce((sum, row) => sum + row.activePrep, 0);
  const totalActualSold = rows.reduce((sum, row) => sum + row.actualSold, 0);
  const totalLeftover = rows.reduce((sum, row) => sum + row.leftover, 0);
  const unplannedTotalLeftover = rows.reduce((sum, row) => sum + row.unplannedLeftover, 0);
  const stockoutRiskCount = rows.filter((row) => row.status === 'STOCKOUT RISK').length;
  const optimalBatchCount = rows.filter((row) => row.status === 'OPTIMAL BATCH').length;

  let leftoverDirectionLabel: SimulatorSummary['leftoverDirectionLabel'] = 'Balanced buffer';
  let leftoverDirectionNote = 'Close to illustrative unplanned prep';

  if (totalLeftover < unplannedTotalLeftover - 15) {
    leftoverDirectionLabel = 'Lower leftover risk';
    leftoverDirectionNote = 'Downward direction vs unplanned demo baseline';
  } else if (totalLeftover > unplannedTotalLeftover + 15) {
    leftoverDirectionLabel = 'Higher leftover risk';
    leftoverDirectionNote = 'Upward buffer added above demo baseline';
  }

  return {
    totalBatchesPlanned,
    totalSuggestedPrep,
    totalActualSold,
    totalLeftover,
    unplannedTotalLeftover,
    stockoutRiskCount,
    optimalBatchCount,
    leftoverDirectionLabel,
    leftoverDirectionNote,
  };
}

/**
 * Scale weekly illustrative trend series by the selected day-type planning multiplier.
 */
export function scaleWeeklyDemand(
  series: WeeklyDemandPoint[],
  multiplier: number
): Array<{ day: string; baseline: number; forecast: number; leftover: number }> {
  return series.map((point) => ({
    day: point.day,
    baseline: Math.round(point.baselineDemand * multiplier),
    forecast: Math.round(point.predictedDemand * multiplier),
    leftover: Math.max(0, Math.round(point.leftoverUnits * multiplier)),
  }));
}

/**
 * Format sample sales rows into valid RFC 4180 CSV text.
 */
export function formatSalesCsv(rows: SampleCsvRow[]): string {
  const header = 'date,item,qty_sold,stockout_flag';
  const lines = rows.map((row) => {
    const safeItem = row.item.includes(',') ? `"${row.item}"` : row.item;
    return `${row.date},${safeItem},${row.qty_sold},${row.stockout_flag}`;
  });
  return [header, ...lines].join('\n');
}

/**
 * Validate a manual daily sales intake row before appending in the sample intake preview.
 */
export function validateManualSalesInput(input: {
  date: string;
  item: string;
  qtySoldRaw: string;
  stockoutFlag: boolean;
}): { ok: true; row: SampleCsvRow } | { ok: false; error: string } {
  if (!input.date.trim() || !/^\d{4}-\d{2}-\d{2}$/.test(input.date.trim())) {
    return { ok: false, error: 'Please select a valid date (YYYY-MM-DD).' };
  }
  if (!input.item.trim()) {
    return { ok: false, error: 'Please choose a menu item.' };
  }
  const qty = Number(input.qtySoldRaw);
  if (!input.qtySoldRaw.trim() || !Number.isFinite(qty) || qty < 0 || !Number.isInteger(qty)) {
    return { ok: false, error: 'Quantity sold must be a whole number of 0 or more.' };
  }
  return {
    ok: true,
    row: {
      date: input.date.trim(),
      item: input.item.trim(),
      qty_sold: qty,
      stockout_flag: input.stockoutFlag ? 1 : 0,
    },
  };
}
