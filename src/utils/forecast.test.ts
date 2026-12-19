import test from 'node:test';
import assert from 'node:assert/strict';
import { MENU_BASELINES, SCENARIOS, SAMPLE_CSV_ROWS, WEEKLY_DEMAND_BASE } from '../data/demoData';
import {
  classifyPrepStatus,
  computeSimulationRows,
  formatSalesCsv,
  roundToBatch,
  scaleWeeklyDemand,
  summarizeSimulation,
  validateManualSalesInput,
} from './forecast';

test('roundToBatch rounds upward to nearest practical batch size', () => {
  assert.equal(roundToBatch(120, 20), 120);
  assert.equal(roundToBatch(121, 20), 140);
  assert.equal(roundToBatch(0, 25), 0);
  assert.equal(roundToBatch(-5, 20), 0);
});

test('classifyPrepStatus flags stockout risk, optimal batch, and excess buffer accurately', () => {
  assert.equal(classifyPrepStatus(100, 120, 20, 124), 'STOCKOUT RISK');
  assert.equal(classifyPrepStatus(140, 120, 20, 124), 'OPTIMAL BATCH');
  assert.equal(classifyPrepStatus(180, 120, 20, 124), 'EXCESS BUFFER');
});

test('computeSimulationRows scales demand for College Fest (1.35x) and Half-Day (0.45x)', () => {
  const regular = SCENARIOS.find((s) => s.id === 'regular')!;
  const fest = SCENARIOS.find((s) => s.id === 'fest')!;
  const halfDay = SCENARIOS.find((s) => s.id === 'halfday')!;

  const regularRows = computeSimulationRows(MENU_BASELINES, regular, {});
  const festRows = computeSimulationRows(MENU_BASELINES, fest, {});
  const halfDayRows = computeSimulationRows(MENU_BASELINES, halfDay, {});

  assert.equal(regularRows[0].forecastedDemand, 120);
  assert.equal(festRows[0].forecastedDemand, 162);
  assert.equal(halfDayRows[0].forecastedDemand, 54);
  assert.ok(festRows[0].suggestedPrep > regularRows[0].suggestedPrep);
  assert.ok(halfDayRows[0].suggestedPrep < regularRows[0].suggestedPrep);
});

test('worker overrides change active prep, leftover, shortage, and summary KPIs', () => {
  const regular = SCENARIOS.find((s) => s.id === 'regular')!;
  const overridden = computeSimulationRows(MENU_BASELINES, regular, {
    'veg-biryani': 80,
    meals: 240,
  });

  const biryani = overridden.find((r) => r.id === 'veg-biryani')!;
  assert.equal(biryani.isOverridden, true);
  assert.equal(biryani.activePrep, 80);
  assert.equal(biryani.status, 'STOCKOUT RISK');
  assert.equal(biryani.shortage, 44);
  assert.equal(biryani.batchesPlanned, 4);

  const meals = overridden.find((r) => r.id === 'meals')!;
  assert.equal(meals.status, 'EXCESS BUFFER');

  const summary = summarizeSimulation(overridden);
  assert.ok(summary.stockoutRiskCount >= 1);
});

test('summarizeSimulation reports qualitative leftover direction without percentages', () => {
  const regular = SCENARIOS.find((s) => s.id === 'regular')!;
  const rows = computeSimulationRows(MENU_BASELINES, regular, {});
  const summary = summarizeSimulation(rows);
  assert.equal(summary.leftoverDirectionLabel, 'Lower leftover risk');
  assert.equal(summary.leftoverDirectionNote.includes('%'), false);
});

test('scaleWeeklyDemand scales all points cleanly', () => {
  const scaled = scaleWeeklyDemand(WEEKLY_DEMAND_BASE, 0.8);
  assert.equal(scaled.length, WEEKLY_DEMAND_BASE.length);
  assert.equal(scaled[0].baseline, 432);
  assert.equal(scaled[0].forecast, 424);
});

test('formatSalesCsv produces expected header and row count', () => {
  const csv = formatSalesCsv(SAMPLE_CSV_ROWS);
  const lines = csv.split('\n');
  assert.equal(lines[0], 'date,item,qty_sold,stockout_flag');
  assert.equal(lines.length, SAMPLE_CSV_ROWS.length + 1);
});

test('validateManualSalesInput validates required fields and rejects bad numbers', () => {
  const badQty = validateManualSalesInput({
    date: '2026-10-14',
    item: 'Idli',
    qtySoldRaw: 'abc',
    stockoutFlag: false,
  });
  assert.equal(badQty.ok, false);

  const negativeQty = validateManualSalesInput({
    date: '2026-10-14',
    item: 'Idli',
    qtySoldRaw: '-4',
    stockoutFlag: false,
  });
  assert.equal(negativeQty.ok, false);

  const valid = validateManualSalesInput({
    date: '2026-10-14',
    item: 'Idli',
    qtySoldRaw: '95',
    stockoutFlag: true,
  });
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.row.qty_sold, 95);
    assert.equal(valid.row.stockout_flag, 1);
  }
});
