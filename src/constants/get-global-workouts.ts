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
  type UUIDAllowed,
} from './workouts';

interface ExerciseData {
  uuid: UUIDAllowed;
  rm: number;
}

export type BasicGroupsExercises = Record<BasicGroups, ExerciseData[]>;

export function getGlobalExercises(): BasicGroupsExercises {
  return {
    traps: TRAPS.map((i) => {
      return {
        uuid: i.uuid,
        rm: i.rm,
      };
    }),
    shoulders: SHOULDERS.map((i) => {
      return {
        uuid: i.uuid,
        rm: i.rm,
      };
    }),
    chest: CHEST.map((i) => {
      return {
        uuid: i.uuid,
        rm: i.rm,
      };
    }),
    back: BACK.map((i) => {
      return {
        uuid: i.uuid,
        rm: i.rm,
      };
    }),
    triceps: TRICEPS.map((i) => {
      return {
        uuid: i.uuid,
        rm: i.rm,
      };
    }),
    biceps: BICEPS.map((i) => {
      return {
        uuid: i.uuid,
        rm: i.rm,
      };
    }),
    forearms: FOREARMS.map((i) => {
      return {
        uuid: i.uuid,
        rm: i.rm,
      };
    }),
    abs: ABS.map((i) => {
      return {
        uuid: i.uuid,
        rm: i.rm,
      };
    }),
    glutes: GLUTES.map((i) => {
      return {
        uuid: i.uuid,
        rm: i.rm,
      };
    }),
    quadriceps: QUADRICEPS.map((i) => {
      return {
        uuid: i.uuid,
        rm: i.rm,
      };
    }),
    hipAdductor: HIPADDUCTOR.map((i) => {
      return {
        uuid: i.uuid,
        rm: i.rm,
      };
    }),
    hamstrings: HAMSTRINGS.map((i) => {
      return {
        uuid: i.uuid,
        rm: i.rm,
      };
    }),
    calves: CALVES.map((i) => {
      return {
        uuid: i.uuid,
        rm: i.rm,
      };
    }),
  };
}
