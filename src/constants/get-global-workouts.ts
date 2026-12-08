import type { BasicGroups } from './training';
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
  type TrainingStats,
  type UUIDAllowed,
} from './workouts';

export type BasicGroupsExercises = Record<BasicGroups, TrainingStats[]>;

const exercisesByGroup = {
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
} satisfies Record<BasicGroups, { uuid: UUIDAllowed; rm: number }[]>;

export function getGlobalExercises(): BasicGroupsExercises {
  return Object.fromEntries(
    Object.entries(exercisesByGroup).map(([group, exercises]) => [
      group,
      exercises.map(({ uuid, rm, naturalReps }) => ({ uuid, rm, naturalReps })),
    ])
  ) as BasicGroupsExercises;
}
