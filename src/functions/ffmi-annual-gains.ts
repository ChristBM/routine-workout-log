interface GrowthStage {
  min: number;
  max: number;
  gainKg: number;
  years: number;
}

interface MuscleGainEstimate {
  currentFFMI: number;
  targetFFMI: number;
  muscleGainKg: number;
  muscleGainLb: number;
  estimatedYears: number;
  estimatedMonths: number;
  stages: {
    ffmiRange: [number, number];
    gainKg: number;
    gainLb: number;
    years: number;
  }[];
}

const GROWTH_STAGES: GrowthStage[] = [
  { min: 16, max: 18, gainKg: 8, years: 1 },
  { min: 18, max: 20, gainKg: 7, years: 1 },
  { min: 20, max: 22, gainKg: 5, years: 2 },
  { min: 22, max: 23, gainKg: 4, years: 2 },
  { min: 23, max: 24, gainKg: 3, years: 3 },
  { min: 24, max: 25, gainKg: 2, years: 3 },
];

const KG_TO_LB = 2.20462;

export function estimateMuscleGain(currentFFMI: number, targetFFMI: number): MuscleGainEstimate {
  if (
    !Number.isFinite(currentFFMI) ||
    !Number.isFinite(targetFFMI) ||
    currentFFMI < 16 ||
    targetFFMI > 25 ||
    targetFFMI < currentFFMI
  ) {
    throw new Error('FFMI must be between 16 and 25, with target >= current.');
  }

  const stages: MuscleGainEstimate['stages'] = [];

  let muscleGainKg = 0;
  let estimatedYears = 0;

  for (const stage of GROWTH_STAGES) {
    const start = Math.max(currentFFMI, stage.min);
    const end = Math.min(targetFFMI, stage.max);

    if (end <= start) {
      continue;
    }

    const progress = (end - start) / (stage.max - stage.min);

    const gainKg = stage.gainKg * progress;
    const years = stage.years * progress;

    muscleGainKg += gainKg;
    estimatedYears += years;

    stages.push({
      ffmiRange: [start, end],
      gainKg,
      gainLb: gainKg * KG_TO_LB,
      years,
    });
  }

  return {
    currentFFMI,
    targetFFMI,
    muscleGainKg,
    muscleGainLb: muscleGainKg * KG_TO_LB,
    estimatedYears,
    estimatedMonths: estimatedYears * 12,
    stages,
  };
}
