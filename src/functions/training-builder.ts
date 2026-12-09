import {
  MAN_3DAYS,
  MAN_4DAYS,
  MAN_4DAYS_WEDNESDAY_OFF,
  MAN_ROUTINE,
  type PerfectRoutine,
  type WeekDay,
} from '@/constants/man-routine';
import { WOMAN_ROUTINE } from '@/constants/woman-routine';
import { perfectRoutine } from '@/functions/perfect-routine';
import { type TrainingSet } from '../constants/workouts';
import type { Exercises } from './get-global-workouts';

export type BasicGroups =
  | 'neck' // Fix
  | 'traps'
  | 'shoulders'
  | 'chest'
  | 'back'
  | 'triceps'
  | 'biceps'
  | 'forearms'
  | 'abs'
  | 'glutes'
  | 'quadriceps'
  | 'hipAdductor'
  | 'hamstrings'
  | 'calves';

export type AutoTraining = 'MAN' | 'WOMAN' | 'MAN3DAYS' | 'MAN4DAYS' | 'MAN4DAYSWEDNESDAYOFF';

export type WorkoutRoutines = BasicGroups | AutoTraining;

const AUTOMATIC_ROUTINES: Record<AutoTraining, Partial<Record<WeekDay, PerfectRoutine>>> = {
  MAN: MAN_ROUTINE,
  WOMAN: WOMAN_ROUTINE,
  MAN3DAYS: MAN_3DAYS,
  MAN4DAYSWEDNESDAYOFF: MAN_4DAYS_WEDNESDAY_OFF,
  MAN4DAYS: MAN_4DAYS,
};

const autoTrainigArr: AutoTraining[] = [
  'MAN',
  'WOMAN',
  'MAN3DAYS',
  'MAN4DAYS',
  'MAN4DAYSWEDNESDAYOFF',
];

type TrainingBuilderArgs = {
  workouts: WorkoutRoutines[];
  exercises: Exercises;
};

export function trainingBuilder({
  workouts,
  exercises,
}: TrainingBuilderArgs): Partial<Record<WorkoutRoutines, TrainingSet[]>> {
  const train = workouts.reduce(
    (acc, cur) => {
      if (autoTrainigArr.includes(cur as any)) {
        const auto = perfectRoutine({ routine: AUTOMATIC_ROUTINES[cur as AutoTraining] });
        acc[cur] = auto;
      } else {
        acc[cur] = exercises[cur as BasicGroups];
      }
      return acc;
    },
    {} as Partial<Record<WorkoutRoutines, TrainingSet[]>>
  );

  return train;
}
