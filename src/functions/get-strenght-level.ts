import {
  ageRange,
  Levels,
  LEVELS,
  LEVELS_PERCENT,
  STRENGTH_LEVEL,
} from '@/constants/strenght-level';
import type { UUIDAllowed } from '@/constants/workouts';
import type { Lang } from '@/store/types';

type GetSLArgs = {
  uuid: UUIDAllowed;
  rm?: number;
  gender?: 'male' | 'famale';
  age?: number;
  lang?: Lang;
};

type SLReturn = {
  text: string;
  lvl: string;
  percent: number;
  range: [number, number];
};

export function getStrenghtLevel({
  uuid,
  rm,
  gender = 'male',
  age = 34,
  lang = 'es',
}: GetSLArgs): SLReturn {
  if (age < ageRange[0] || age > ageRange[1]) {
    return {
      text: '・',
      lvl: LEVELS[lang][0],
      percent: 0,
      range: [0, 0],
    };
  }

  const exercise = STRENGTH_LEVEL.find((e) => e.uuid === uuid);

  if (exercise) {
    const data: number[] = gender === 'male' ? exercise.byWeight : exercise.byWeightWoman;
    const realRM = rm ? rm : exercise.rm;

    const idx = data.findIndex((e) => realRM <= e);

    if (idx < 0) {
      return {
        text: `${LEVELS[lang][4]} ↑${LEVELS_PERCENT.Elite}%`,
        lvl: LEVELS[lang][4],
        percent: LEVELS_PERCENT.Elite,
        range: [3, 4],
      };
    }
    return {
      text: `${LEVELS[lang][idx - 1]} ↑${LEVELS_PERCENT[Levels[idx - 1]]}%`,
      lvl: LEVELS[lang][idx - 1],
      percent: LEVELS_PERCENT[Levels[idx - 1]],
      range: [idx - 1, idx],
    };
  }

  return {
    text: '・',
    lvl: LEVELS[lang][0],
    percent: 0,
    range: [0, 0],
  };
}
