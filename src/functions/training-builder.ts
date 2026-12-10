import {
  MAN_3DAYS,
  MAN_4DAYS,
  MAN_4DAYS_WEDNESDAY_OFF,
  MAN_ROUTINE,
  type PerfectRoutine,
  type WeekDay,
} from '@/constants/man-routine';
import { WOMAN_ROUTINE } from '@/constants/woman-routine';
import { type TrainingSet } from '../constants/workouts';
import { type Exercises } from './get-global-workouts';

export type BasicGroups =
  | 'neck'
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
  MAN4DAYS: MAN_4DAYS,
  MAN4DAYSWEDNESDAYOFF: MAN_4DAYS_WEDNESDAY_OFF,
  MAN3DAYS: MAN_3DAYS,
  WOMAN: WOMAN_ROUTINE,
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
        const auto = getAutomaticRoutine({
          routine: AUTOMATIC_ROUTINES[cur as AutoTraining],
          exercises,
        });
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

type getAutomaticRoutineArgs = {
  routine: Partial<Record<WeekDay, PerfectRoutine>>;
  exercises: Exercises;
};

function getAutomaticRoutine({ routine, exercises }: getAutomaticRoutineArgs): TrainingSet[] {
  const today = new Date();
  const day = today.getDay();
  const dayName = new Date().toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();

  if (day === 0 || day === 6) {
    return [];
  }

  // FIX: evitar que se muestren rutinas en dias OFF
  const workout = routine[dayName as WeekDay]?.workout ?? routine.monday!.workout;
  const adjustments = routine[dayName as WeekDay]?.adjustments ?? routine.monday!.adjustments;
  const setType = routine[dayName as WeekDay]?.setType ?? 'hypertrophy';

  const train = workout.map((w) => {
    const group = exercises[w];
    const adj = adjustments[w];
    const groupAdjusted = group.reduce((acc, cur) => {
      const update = adj?.find((a) => a.uuid === cur.uuid);
      if (update) {
        cur.effective[setType].sets = update.sets; // updating sets
        acc.push(cur);
      }
      return acc;
    }, [] as TrainingSet[]);

    return groupAdjusted;
  });

  return train.flat(1);
}
