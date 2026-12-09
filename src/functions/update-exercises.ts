import {
  EXERCISES,
  type BasicGroupsExercises,
  type Exercises,
} from '@/functions/get-global-workouts';
import type { BasicGroups } from '@/functions/training-builder';

export function updateExercises(exe: BasicGroupsExercises): Exercises {
  return Object.fromEntries(
    (Object.keys(EXERCISES) as BasicGroups[]).map((group) => [
      group,
      EXERCISES[group].map((exercise, index) => ({
        ...exercise,
        rm: exe[group][index]?.rm,
        naturalReps: exe[group][index]?.naturalReps,
      })),
    ])
  ) as Exercises;
}
