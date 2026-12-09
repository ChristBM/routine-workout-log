import {
  ABS,
  BACK,
  BICEPS,
  CALVES,
  CHEST,
  FOREARMS,
  GLUTES,
  HAMSTRINGS,
  HIPADDUCTOR,
  QUADRICEPS,
  SHOULDERS,
  TRAPS,
  TRICEPS,
  type TrainingSet,
  type TrainingStats,
} from '../constants/workouts';
import type { BasicGroups } from './training-builder';

export type BasicGroupsExercises = Record<BasicGroups, TrainingStats[]>;
export type Exercises = Record<BasicGroups, TrainingSet[]>;

export const EXERCISES: Exercises = {
  neck: [],
  traps: TRAPS,
  shoulders: SHOULDERS,
  chest: CHEST,
  back: BACK,
  triceps: TRICEPS,
  biceps: BICEPS,
  forearms: FOREARMS,
  abs: ABS,
  glutes: GLUTES,
  quadriceps: QUADRICEPS,
  hipAdductor: HIPADDUCTOR,
  hamstrings: HAMSTRINGS,
  calves: CALVES,
} satisfies Record<BasicGroups, TrainingStats[]>;

export function getGlobalExercises(): BasicGroupsExercises {
  return Object.fromEntries(
    Object.entries(EXERCISES).map(([group, exercises]) => [
      group,
      exercises.map(({ uuid, rm, naturalReps }) => ({ uuid, rm, naturalReps })),
    ])
  ) as BasicGroupsExercises;
}
