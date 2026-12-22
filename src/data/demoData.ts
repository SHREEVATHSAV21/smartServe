export type ScenarioId = 'regular' | 'exam' | 'fest' | 'halfday';

export interface Scenario {
  id: ScenarioId;
  label: string;
  shortLabel: string;
  multiplier: number;
  note: string;
}

export interface MenuItemBaseline {
  id: string;
  name: string;
  category: string;
  batchSize: number;
  unitLabel: string;
  baseForecast: number;
  baseActualSold: number;
  unplannedPrep: number;
  stockoutFlagHistory: boolean;
  image: string;
  imagePosition?: string;
}

export interface WeeklyDemandPoint {
  day: string;
  baselineDemand: number;
  predictedDemand: number;
  leftoverUnits: number;
}

export interface SampleCsvRow {
  date: string;
  item: string;
  qty_sold: number;
  stockout_flag: 0 | 1;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export interface TeamMember {
  name: string;
  role: string;
  initials: string;
  focus: string;
}

export const DEMO_DATA_LABEL = 'Illustrative demo data — not live canteen records.';
export const SIMULATOR_BADGE_LABEL = 'Interactive Demo Data (Pilot Baseline)';
export const GITHUB_REPO_URL = 'https://github.com/SHREEVATHSAV21/smartServe/tree/main';

export const DISH_IMAGES = {
  biryani: '/src/assets/images/dish_veg_biryani_1797611320918.jpg',
  idliDosa: '/src/assets/images/dish_idli_dosa_1797611319095.jpg',
  meals: '/src/assets/images/dish_south_meals_1797611319924.jpg',
  friedRice: '/src/assets/images/dish_fried_rice_1797611322037.jpg',
  kitchenPrep: '/assets/aistudio/watermark-removed-Gemini_Generated_Image_f1f0f7f1105250de_d1c0fb64.png',
} as const;

export const SCENARIOS: Scenario[] = [
  {
    id: 'regular',
    label: 'Regular Day',
    shortLabel: 'Regular',
    multiplier: 1.0,
    note: 'Baseline weekday timetable assumption (1.00x).',
  },
  {
    id: 'exam',
    label: 'Exam Week',
    shortLabel: 'Exam Week',
    multiplier: 0.8,
    note: 'Adjustable planning assumption for staggered exam hours (0.80x).',
  },
  {
    id: 'fest',
    label: 'College Fest',
    shortLabel: 'Fest',
    multiplier: 1.35,
    note: 'Adjustable planning assumption for peak campus footfall (1.35x).',
  },
  {
    id: 'halfday',
    label: 'Half-Day/Holiday',
    shortLabel: 'Half-Day',
    multiplier: 0.45,
    note: 'Adjustable planning assumption for reduced schedule (0.45x).',
  },
];

export const MENU_BASELINES: MenuItemBaseline[] = [
  {
    id: 'veg-biryani',
    name: 'Vegetable Biryani',
    category: 'Rice Special',
    batchSize: 20,
    unitLabel: 'plates',
    baseForecast: 120,
    baseActualSold: 124,
    unplannedPrep: 150,
    stockoutFlagHistory: true,
    image: DISH_IMAGES.biryani,
    imagePosition: 'center center',
  },
  {
    id: 'idli',
    name: 'Idli',
    category: 'Breakfast',
    batchSize: 25,
    unitLabel: 'plates',
    baseForecast: 95,
    baseActualSold: 91,
    unplannedPrep: 125,
    stockoutFlagHistory: false,
    image: DISH_IMAGES.idliDosa,
    imagePosition: '28% 66%',
  },
  {
    id: 'dosa',
    name: 'Dosa',
    category: 'Breakfast',
    batchSize: 20,
    unitLabel: 'plates',
    baseForecast: 110,
    baseActualSold: 118,
    unplannedPrep: 100,
    stockoutFlagHistory: true,
    image: DISH_IMAGES.idliDosa,
    imagePosition: '76% 62%',
  },
  {
    id: 'meals',
    name: 'Meals',
    category: 'Lunch Thali',
    batchSize: 25,
    unitLabel: 'plates',
    baseForecast: 150,
    baseActualSold: 142,
    unplannedPrep: 185,
    stockoutFlagHistory: false,
    image: DISH_IMAGES.meals,
    imagePosition: 'center center',
  },
  {
    id: 'fried-rice',
    name: 'Fried Rice',
    category: 'Quick Bowl',
    batchSize: 20,
    unitLabel: 'plates',
    baseForecast: 80,
    baseActualSold: 84,
    unplannedPrep: 105,
    stockoutFlagHistory: false,
    image: DISH_IMAGES.friedRice,
    imagePosition: 'center center',
  },
];

export const WEEKLY_DEMAND_BASE: WeeklyDemandPoint[] = [
  { day: 'Mon', baselineDemand: 540, predictedDemand: 530, leftoverUnits: 28 },
  { day: 'Tue', baselineDemand: 515, predictedDemand: 520, leftoverUnits: 22 },
  { day: 'Wed', baselineDemand: 565, predictedDemand: 555, leftoverUnits: 30 },
  { day: 'Thu', baselineDemand: 590, predictedDemand: 580, leftoverUnits: 26 },
  { day: 'Fri', baselineDemand: 555, predictedDemand: 560, leftoverUnits: 24 },
  { day: 'Sat', baselineDemand: 320, predictedDemand: 335, leftoverUnits: 18 },
];

export const HERO_MINI_TREND = [
  { day: 'M', forecast: 510, actual: 522 },
  { day: 'T', forecast: 495, actual: 488 },
  { day: 'W', forecast: 545, actual: 552 },
  { day: 'T', forecast: 575, actual: 566 },
  { day: 'F', forecast: 555, actual: 560 },
  { day: 'S', forecast: 330, actual: 318 },
];

export const SAMPLE_CSV_ROWS: SampleCsvRow[] = [
  { date: '2026-10-12', item: 'Vegetable Biryani', qty_sold: 124, stockout_flag: 1 },
  { date: '2026-10-12', item: 'Idli', qty_sold: 91, stockout_flag: 0 },
  { date: '2026-10-12', item: 'Dosa', qty_sold: 118, stockout_flag: 1 },
  { date: '2026-10-12', item: 'Meals', qty_sold: 142, stockout_flag: 0 },
  { date: '2026-10-12', item: 'Fried Rice', qty_sold: 84, stockout_flag: 0 },
  { date: '2026-10-13', item: 'Vegetable Biryani', qty_sold: 116, stockout_flag: 0 },
  { date: '2026-10-13', item: 'Meals', qty_sold: 148, stockout_flag: 0 },
];

export const FAQ_ITEMS: FaqEntry[] = [
  {
    id: 'no-csv',
    question: "What if the billing software can't export CSVs?",
    answer:
      'The manual form works from day one. Kitchen staff can type in date, item, quantity sold, and whether an item ran out early in a couple of minutes after each service shift.',
  },
  {
    id: 'stockout-distortion',
    question: 'How do early stockouts avoid distorting the forecast?',
    answer:
      'Explicit stockout flags mark days where an item sold out before service ended. Keeping that flag visible prevents the moving-average model from mistaking capped sales for lower student demand.',
  },
  {
    id: 'holidays-fests',
    question: 'How are holidays and fests handled?',
    answer:
      'Event tags apply adjustable planning multipliers—such as Exam Week, Half-Day/Holiday, rain days, or College Fest—to scale item forecasts before cooking starts. Kitchen leads can review or fine-tune each multiplier.',
  },
  {
    id: 'human-override',
    question: 'Does SmartServe auto-order or override cooks?',
    answer:
      'Never. Every suggested batch quantity is strictly a planning recommendation. Staff always review the numbers and can override any item quantity before preparation begins.',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'SHREEVATHSAV',
    role: 'Team Lead, System Architecture, Data Pipeline, Forecasting Logic and Integration',
    initials: 'SV',
    focus: 'Pipeline & Forecasting',
  },
  {
    name: 'SRIDUTT',
    role: 'Frontend Development, Dashboard UI and Testing',
    initials: 'SD',
    focus: 'Interface & Verification',
  },
  {
    name: 'BHAVANEESH',
    role: 'Dataset Preparation, Validation and Documentation',
    initials: 'BH',
    focus: 'Data Quality & Docs',
  },
];

export const PLANNED_STACK = [
  { name: 'Python', role: 'Core forecasting logic' },
  { name: 'Pandas', role: 'Cleaning & grouping' },
  { name: 'SQLite', role: 'Local sales & actuals store' },
  { name: 'Streamlit / Web Dashboard', role: 'Operator review UI' },
];
