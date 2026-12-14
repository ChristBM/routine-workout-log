import type { BodyMeasurements } from '@/store/types';

type ShapeType = 'A' | 'H' | 'V';
type StatusType = 'below' | 'within' | 'above';
type FrameType = 'smallFrame' | 'mediumFrame' | 'largeFrame';
export type TagetMusclesType =
  | 'neck'
  | 'shoulderCircumference'
  | 'chest'
  | 'upperArm'
  | 'forearm'
  | 'waist'
  | 'abdomen'
  | 'thigh'
  | 'calf';
export type BodyRatioType =
  | 'armToNeck'
  | 'shoulderToWaist'
  | 'calfToArm'
  | 'forearmToArm'
  | 'thighToCalf'
  | 'waistToHeight'
  | 'chestToWaist';
type BMIResultType = 'underweight' | 'healthy' | 'overweight' | 'obesity';
type FFMILevel =
  | 'low'
  | 'belowAverage'
  | 'average'
  | 'good'
  | 'veryGood'
  | 'exceptional'
  | 'extremelyHigh'
  | 'unusuallyHigh';

type FFMIRange = {
  min: number;
  max: number;
  level: FFMILevel;
};

interface BodyType {
  frame: FrameType;
  heightToWristRatio: number;
  heightWeightRatio: number;
  bmi: {
    value: number;
    result: BMIResultType;
  };
  bodyShape: {
    shape: ShapeType;
    shoulderToWaist: number;
    vAestheticPercentage: number | null;
  };
}

export interface Proportion {
  value: number;
  ideal: [number, number];
  status: StatusType;
}

export interface NameAndOptions {
  name: TagetMusclesType | 'ffmi' | 'strength';
  dynamicName?: string;
}
interface BodyAnalysis {
  bodyType: BodyType;
  proportions: Record<BodyRatioType, Proportion>;
  targets: Record<TagetMusclesType, Proportion>;
  measurementsToImprove: Array<Proportion & NameAndOptions>;
  FFMI: {
    USNavy: {
      bodyFatPercentage: number;
      fatMass: number;
      fatFreeMass: number;
      ffmi: number;
      adjustedFFMI: number;
      level: string;
    };
  };
}

const ffmiRanges: FFMIRange[] = [
  { min: -Infinity, max: 17, level: 'low' },
  { min: 17, max: 19, level: 'belowAverage' },
  { min: 19, max: 21, level: 'average' },
  { min: 21, max: 23, level: 'good' },
  { min: 23, max: 25, level: 'veryGood' },
  { min: 25, max: 27, level: 'exceptional' },
  { min: 27, max: 29, level: 'extremelyHigh' },
  { min: 29, max: Infinity, level: 'unusuallyHigh' },
];

// Analizador
export function analyzeBody(measurements: BodyMeasurements): BodyAnalysis {
  const {
    height,
    weight,
    neck,
    shoulderCircumference,
    chest,
    upperArm,
    forearm,
    wrist,
    waist,
    abdomen,
    thigh,
    calf,
  } = measurements;

  // --- proportions
  const heightInches = height * 12;
  const proportions: Record<BodyRatioType, Proportion> = {
    armToNeck: {
      value: +(upperArm / neck).toFixed(2),
      ideal: [0.95, 1.05],
      status: upperArm / neck > 1.05 ? 'above' : upperArm / neck < 0.95 ? 'below' : 'within',
    },
    shoulderToWaist: {
      value: +(shoulderCircumference / waist).toFixed(2),
      ideal: [1.4, 1.6],
      status:
        shoulderCircumference / waist > 1.6
          ? 'above'
          : shoulderCircumference / waist < 1.4
            ? 'below'
            : 'within',
    },
    calfToArm: {
      value: +(calf / upperArm).toFixed(2),
      ideal: [0.95, 1.05],
      status: calf / upperArm > 1.05 ? 'above' : calf / upperArm < 0.95 ? 'below' : 'within',
    },
    forearmToArm: {
      value: +(forearm / upperArm).toFixed(2),
      ideal: [0.78, 0.85],
      status: forearm / upperArm > 0.85 ? 'above' : forearm / upperArm < 0.78 ? 'below' : 'within',
    },
    thighToCalf: {
      value: +(thigh / calf).toFixed(2),
      ideal: [1.45, 1.6],
      status: thigh / calf > 1.6 ? 'above' : thigh / calf < 1.45 ? 'below' : 'within',
    },
    waistToHeight: {
      value: +(waist / heightInches).toFixed(2),
      ideal: [0.45, 0.48],
      status:
        waist / heightInches > 0.48 ? 'above' : waist / heightInches < 0.45 ? 'below' : 'within',
    },
    chestToWaist: {
      value: +(chest / waist).toFixed(2),
      ideal: [1.3, 1.4],
      status: chest / waist > 1.4 ? 'above' : chest / waist < 1.3 ? 'below' : 'within',
    },
  };

  // --- bodyType
  const heightToWristRatio = heightInches / wrist;
  const frame =
    heightToWristRatio > 10.4
      ? 'smallFrame'
      : heightToWristRatio >= 9.6
        ? 'mediumFrame'
        : 'largeFrame';

  const bmi = (weight * 0.453592) / ((heightInches * 2.54) / 100) ** 2;
  const shape: ShapeType =
    proportions.shoulderToWaist.value > 1.05
      ? 'V'
      : proportions.shoulderToWaist.value < 0.95
        ? 'A'
        : 'H';
  const vAestheticPercentage =
    shape === 'V'
      ? Math.min(100, Math.round(((proportions.shoulderToWaist.value - 1.05) / (1.5 - 1.05)) * 100))
      : null;

  const bodyType: BodyType = {
    frame,
    heightToWristRatio: +heightToWristRatio.toFixed(2),
    heightWeightRatio: +((heightInches * 2.54) / Math.cbrt(weight * 0.453592)).toFixed(2),
    bmi: {
      value: +bmi.toFixed(2),
      result:
        bmi < 18.5 ? 'underweight' : bmi < 25 ? 'healthy' : bmi < 30 ? 'overweight' : 'obesity',
    },
    bodyShape: {
      shape,
      shoulderToWaist: +proportions.shoulderToWaist.value.toFixed(2),
      vAestheticPercentage,
    },
  };

  // --- targets
  const targetsPartial: Partial<Record<TagetMusclesType, Proportion>> = {};
  function assess(name: TagetMusclesType, current: number, min: number, max: number) {
    const status = current < min ? 'below' : current > max ? 'above' : 'within';

    targetsPartial[name] = {
      value: current,
      ideal: [+min.toFixed(2), +max.toFixed(2)],
      status,
    };
  }
  assess('neck', neck, upperArm * 0.95, upperArm * 1.05);
  assess('shoulderCircumference', shoulderCircumference, waist * 1.4, waist * 1.6);
  assess('chest', chest, waist * 1.3, waist * 1.4);
  assess('upperArm', upperArm, neck * 0.95, neck * 1.05);
  assess('forearm', forearm, upperArm * 0.78, upperArm * 0.85);
  assess('waist', waist, heightInches * 0.45, heightInches * 0.48);
  assess('abdomen', abdomen, heightInches * 0.45, heightInches * 0.48);
  assess('thigh', thigh, calf * 1.45, calf * 1.6);
  assess('calf', calf, upperArm * 0.95, upperArm * 1.05);

  // --- measurementsToImprove
  const measurementsToImprove: Array<Proportion & NameAndOptions> = Object.entries(targetsPartial)
    .filter(([, value]) => value.status !== 'within')
    .map((i) => ({ ...i[1], name: i[0] as TagetMusclesType }));

  // --- FFMI
  function calculateUSNavyBodyFat(): number {
    if (abdomen <= neck || neck <= 0 || height <= 0) {
      return 1;
    }

    const density =
      1.0324 -
      0.19077 * Math.log10(abdomen * 2.54 - neck * 2.54) +
      0.15456 * Math.log10(heightInches * 2.54);

    return Number((495 / density - 450).toFixed(2));
  }
  const bodyFatPercentage = calculateUSNavyBodyFat();
  const fatMass = (weight / 2.204623) * (bodyFatPercentage / 100);
  const fatFreeMass = weight / 2.204623 - fatMass;
  const ffmi = fatFreeMass / (height * 0.3048) ** 2;
  const adjustedFFMI = ffmi + 6.1 * (1.8 - height * 0.3048);

  function getFFMILevel(ffmi: number): FFMILevel {
    const range = ffmiRanges.find(({ min, max }) => ffmi >= min && ffmi < max);

    return range?.level ?? 'low';
  }

  return {
    proportions,
    targets: targetsPartial as Record<TagetMusclesType, Proportion>,
    measurementsToImprove,
    bodyType,
    FFMI: {
      USNavy: {
        bodyFatPercentage: Number(bodyFatPercentage.toFixed(2)),
        fatMass: Number((fatMass * 2.204623).toFixed(2)),
        fatFreeMass: Number((fatFreeMass * 2.204623).toFixed(2)),
        ffmi: Number(ffmi.toFixed(2)),
        adjustedFFMI: Number(adjustedFFMI.toFixed(2)),
        level: getFFMILevel(ffmi),
      },
    },
  };
}
