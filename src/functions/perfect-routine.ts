import type { PerfectRoutine, WeekDay } from '@/constants/man-routine';
import type { TrainingSet } from '@/constants/workouts';
import type { WorkoutRoutines } from '@/functions/training-builder';
import { trainingAdvice } from './rm';

export type PerfectRoutineArgs = {
  routine: Partial<Record<WeekDay, PerfectRoutine>>;
};

export function perfectRoutine({ routine }: PerfectRoutineArgs): TrainingSet[] {
  const today = new Date();
  const day = today.getDay();
  const dayName = new Date().toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();

  if (day === 0 || day === 6) {
    return [];
  }

  const workout = routine[dayName as WeekDay]?.workout ?? routine.monday!.workout;
  const adjustments = routine[dayName as WeekDay]?.adjustments ?? routine.monday!.adjustments;

  const x = workout.reduce((acc, cur) => {
    const muscle = cur.uuid.split('-')[0];
    const adj = adjustments[muscle as WorkoutRoutines];
    const isIncluded = adj?.find((a) => a.uuid === cur.uuid);

    if (isIncluded && isIncluded.sets) {
      const effStrength = trainingAdvice({ rm: cur.rm, ...cur.effective.strength });
      const effHypertrophy = trainingAdvice({ rm: cur.rm, ...cur.effective.hypertrophy });

      const Stimes = [...effStrength.times];
      const Htimes = [...effHypertrophy.times];

      if (Stimes.length > isIncluded.sets) {
        Stimes.pop();
        Htimes.pop();
      }

      if (Stimes.length < isIncluded.sets) {
        Stimes.push(Stimes[0]);
        Htimes.push(Htimes[0]);
      }

      const wCopy: TrainingSet = {
        ...cur,
      };

      acc.push(wCopy);
    }

    return acc;
  }, [] as TrainingSet[]);

  return x;
}

// Volumen semanal 6 - 8 sets x grupo muscular
// Dias de entrenamiento necesarios 5 Lunes-Viernes
// R1 = "chest", "triceps", "quadriceps", "hipAdductor"
// R2 = "back", "biceps", "hamstrings", "calves"
// R3 = "shoulders", "traps", "glutes", "forearms"
// Orden => R1(Fuerza) R2(Fuerza) R1(Hipertrofia) R2(Hipertrofia) R3(Hipertrofia)
// Fuerza => 3 - 5 reps - calculado para 5
// Hipertrofia => 8 - 10 reps - calculado para 10
// Estimula cada grupo muscular más de 2 veces x semana
// Se descansa 48h o más por grupo muscular
// Volumen diario -> mínimo 3 | máximo -> 6
