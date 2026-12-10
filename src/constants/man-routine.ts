import { type UUIDAllowed } from '@/constants/workouts';
import type { NumberOfEffectiveSets, SetType } from '@/functions/rm';
import type { BasicGroups, WorkoutRoutines } from '@/functions/training-builder';

export type WeekDay =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';

export interface PerfectRoutine {
  setType: SetType;
  workout: BasicGroups[];
  adjustments: Partial<
    Record<
      WorkoutRoutines,
      {
        uuid: UUIDAllowed;
        sets: NumberOfEffectiveSets;
        // rest: TimeOfRestBetweenSets; Puedo ajustar los descansos también si quiero - más adelante
      }[]
    >
  >;
}

export const MAN_ROUTINE: Partial<Record<WeekDay, PerfectRoutine>> = {
  monday: {
    setType: 'strength',
    workout: ['chest', 'triceps', 'forearms', 'quadriceps', 'hipAdductor'],
    adjustments: {
      chest: [
        { uuid: 'chest-1', sets: 2 },
        { uuid: 'chest-2', sets: 1 },
        { uuid: 'chest-3', sets: 1 },
      ],
      triceps: [
        { uuid: 'triceps-1', sets: 2 },
        { uuid: 'triceps-2', sets: 2 },
      ],
      forearms: [
        { uuid: 'forearms-3', sets: 2 },
        { uuid: 'forearms-4', sets: 1 },
      ],
      quadriceps: [
        { uuid: 'quadriceps-1', sets: 2 },
        { uuid: 'quadriceps-2', sets: 2 },
      ],
      hipAdductor: [{ uuid: 'hipAdductor-1', sets: 3 }],
    },
  },
  tuesday: {
    setType: 'strength',
    workout: ['back', 'traps', 'biceps', 'hamstrings', 'calves'],
    adjustments: {
      back: [
        { uuid: 'back-1', sets: 2 },
        { uuid: 'back-2', sets: 2 },
      ],
      traps: [
        { uuid: 'traps-1', sets: 2 },
        { uuid: 'traps-3', sets: 1 },
      ],
      biceps: [
        { uuid: 'biceps-1', sets: 2 },
        { uuid: 'biceps-2', sets: 2 },
      ],
      hamstrings: [
        { uuid: 'hamstrings-1', sets: 2 },
        { uuid: 'hamstrings-2', sets: 2 },
      ],
      calves: [{ uuid: 'calves-1', sets: 3 }],
    },
  },
  wednesday: {
    setType: 'hypertrophy',
    workout: ['chest', 'shoulders', 'triceps', 'quadriceps', 'hipAdductor'],
    adjustments: {
      chest: [
        { uuid: 'chest-1', sets: 2 },
        { uuid: 'chest-2', sets: 1 },
        { uuid: 'chest-3', sets: 1 },
      ],
      shoulders: [{ uuid: 'shoulders-2', sets: 3 }],
      triceps: [
        { uuid: 'triceps-1', sets: 2 },
        { uuid: 'triceps-2', sets: 2 },
      ],
      quadriceps: [
        { uuid: 'quadriceps-1', sets: 2 },
        { uuid: 'quadriceps-2', sets: 2 },
      ],
      hipAdductor: [{ uuid: 'hipAdductor-1', sets: 3 }],
    },
  },
  thursday: {
    setType: 'hypertrophy',
    workout: ['back', 'biceps', 'forearms', 'hamstrings', 'calves'],
    adjustments: {
      back: [
        { uuid: 'back-1', sets: 2 },
        { uuid: 'back-2', sets: 1 },
        { uuid: 'back-3', sets: 1 },
      ],
      biceps: [
        { uuid: 'biceps-1', sets: 2 },
        { uuid: 'biceps-2', sets: 2 },
      ],
      forearms: [
        { uuid: 'forearms-1', sets: 2 },
        { uuid: 'forearms-2', sets: 1 },
      ],
      hamstrings: [
        { uuid: 'hamstrings-1', sets: 2 },
        { uuid: 'hamstrings-2', sets: 2 },
      ],
      calves: [{ uuid: 'calves-1', sets: 3 }],
    },
  },
  friday: {
    setType: 'strength',
    workout: ['shoulders', 'traps', 'glutes', 'abs'],
    adjustments: {
      shoulders: [
        { uuid: 'shoulders-1', sets: 2 },
        { uuid: 'shoulders-3', sets: 2 },
      ],
      traps: [{ uuid: 'traps-2', sets: 3 }],
      glutes: [
        { uuid: 'glutes-1', sets: 3 },
        { uuid: 'glutes-2', sets: 3 },
      ],
      abs: [{ uuid: 'abs-1', sets: 4 }],
    },
  },
};

export const MAN_4DAYS: Partial<Record<WeekDay, PerfectRoutine>> = {
  monday: {
    setType: 'strength',
    workout: ['chest', 'shoulders', 'triceps', 'quadriceps', 'hipAdductor', 'calves'],
    adjustments: {
      chest: [
        { uuid: 'chest-1', sets: 2 },
        { uuid: 'chest-2', sets: 1 },
        { uuid: 'chest-3', sets: 1 },
      ],
      shoulders: [
        { uuid: 'shoulders-1', sets: 1 },
        { uuid: 'shoulders-2', sets: 2 },
        { uuid: 'shoulders-3', sets: 1 },
      ],
      triceps: [
        { uuid: 'triceps-1', sets: 2 },
        { uuid: 'triceps-2', sets: 1 },
      ],
      quadriceps: [
        { uuid: 'quadriceps-1', sets: 2 },
        { uuid: 'quadriceps-2', sets: 2 },
      ],
      hipAdductor: [{ uuid: 'hipAdductor-1', sets: 2 }],
      calves: [{ uuid: 'calves-1', sets: 3 }],
    },
  },
  tuesday: {
    setType: 'strength',
    workout: ['back', 'traps', 'biceps', 'forearms', 'glutes', 'hamstrings'],
    adjustments: {
      back: [
        { uuid: 'back-1', sets: 2 },
        { uuid: 'back-2', sets: 2 },
      ],
      traps: [
        { uuid: 'traps-1', sets: 2 },
        { uuid: 'traps-3', sets: 1 },
      ],
      biceps: [
        { uuid: 'biceps-1', sets: 2 },
        { uuid: 'biceps-2', sets: 1 },
      ],
      forearms: [
        { uuid: 'forearms-1', sets: 1 },
        { uuid: 'forearms-2', sets: 2 },
      ],
      glutes: [
        { uuid: 'glutes-1', sets: 2 },
        { uuid: 'glutes-2', sets: 2 },
      ],
      hamstrings: [
        { uuid: 'hamstrings-1', sets: 2 },
        { uuid: 'hamstrings-2', sets: 1 },
      ],
    },
  },
  wednesday: {
    setType: 'hypertrophy',
    workout: ['chest', 'shoulders', 'triceps', 'quadriceps', 'hipAdductor', 'calves'],
    adjustments: {
      chest: [
        { uuid: 'chest-1', sets: 2 },
        { uuid: 'chest-2', sets: 1 },
        { uuid: 'chest-3', sets: 1 },
      ],
      shoulders: [
        { uuid: 'shoulders-1', sets: 1 },
        { uuid: 'shoulders-2', sets: 2 },
        { uuid: 'shoulders-3', sets: 1 },
      ],
      triceps: [
        { uuid: 'triceps-1', sets: 2 },
        { uuid: 'triceps-2', sets: 1 },
      ],
      quadriceps: [
        { uuid: 'quadriceps-1', sets: 2 },
        { uuid: 'quadriceps-2', sets: 2 },
      ],
      hipAdductor: [{ uuid: 'hipAdductor-1', sets: 2 }],
      calves: [{ uuid: 'calves-1', sets: 3 }],
    },
  },
  thursday: {
    setType: 'hypertrophy',
    workout: ['back', 'traps', 'biceps', 'forearms', 'glutes', 'hamstrings'],
    adjustments: {
      back: [
        { uuid: 'back-1', sets: 2 },
        { uuid: 'back-2', sets: 2 },
      ],
      traps: [
        { uuid: 'traps-1', sets: 2 },
        { uuid: 'traps-3', sets: 1 },
      ],
      biceps: [
        { uuid: 'biceps-1', sets: 2 },
        { uuid: 'biceps-2', sets: 1 },
      ],
      forearms: [
        { uuid: 'forearms-1', sets: 1 },
        { uuid: 'forearms-2', sets: 1 },
      ],
      glutes: [
        { uuid: 'glutes-1', sets: 2 },
        { uuid: 'glutes-2', sets: 2 },
      ],
      hamstrings: [
        { uuid: 'hamstrings-1', sets: 2 },
        { uuid: 'hamstrings-2', sets: 1 },
      ],
    },
  },
};

export const MAN_4DAYS_WEDNESDAY_OFF: Partial<Record<WeekDay, PerfectRoutine>> = {
  monday: {
    setType: 'strength',
    workout: ['chest', 'shoulders', 'triceps', 'quadriceps', 'hipAdductor', 'calves'],
    adjustments: {
      chest: [
        { uuid: 'chest-1', sets: 2 },
        { uuid: 'chest-2', sets: 1 },
        { uuid: 'chest-3', sets: 1 },
      ],
      shoulders: [
        { uuid: 'shoulders-1', sets: 1 },
        { uuid: 'shoulders-2', sets: 2 },
        { uuid: 'shoulders-3', sets: 1 },
      ],
      triceps: [
        { uuid: 'triceps-1', sets: 2 },
        { uuid: 'triceps-2', sets: 1 },
      ],
      quadriceps: [
        { uuid: 'quadriceps-1', sets: 2 },
        { uuid: 'quadriceps-2', sets: 2 },
      ],
      hipAdductor: [{ uuid: 'hipAdductor-1', sets: 2 }],
      calves: [{ uuid: 'calves-1', sets: 3 }],
    },
  },
  tuesday: {
    setType: 'strength',
    workout: ['back', 'traps', 'biceps', 'forearms', 'glutes', 'hamstrings'],
    adjustments: {
      back: [
        { uuid: 'back-1', sets: 2 },
        { uuid: 'back-2', sets: 2 },
      ],
      traps: [
        { uuid: 'traps-1', sets: 2 },
        { uuid: 'traps-3', sets: 1 },
      ],
      biceps: [
        { uuid: 'biceps-1', sets: 2 },
        { uuid: 'biceps-2', sets: 1 },
      ],
      forearms: [
        { uuid: 'forearms-1', sets: 1 },
        { uuid: 'forearms-2', sets: 2 },
      ],
      glutes: [
        { uuid: 'glutes-1', sets: 2 },
        { uuid: 'glutes-2', sets: 2 },
      ],
      hamstrings: [
        { uuid: 'hamstrings-1', sets: 2 },
        { uuid: 'hamstrings-2', sets: 1 },
      ],
    },
  },
  thursday: {
    setType: 'strength',
    workout: ['chest', 'shoulders', 'triceps', 'quadriceps', 'hipAdductor', 'calves'],
    adjustments: {
      chest: [
        { uuid: 'chest-1', sets: 2 },
        { uuid: 'chest-2', sets: 1 },
        { uuid: 'chest-3', sets: 1 },
      ],
      shoulders: [
        { uuid: 'shoulders-1', sets: 1 },
        { uuid: 'shoulders-2', sets: 2 },
        { uuid: 'shoulders-3', sets: 1 },
      ],
      triceps: [
        { uuid: 'triceps-1', sets: 2 },
        { uuid: 'triceps-2', sets: 1 },
      ],
      quadriceps: [
        { uuid: 'quadriceps-1', sets: 2 },
        { uuid: 'quadriceps-2', sets: 2 },
      ],
      hipAdductor: [{ uuid: 'hipAdductor-1', sets: 2 }],
      calves: [{ uuid: 'calves-1', sets: 3 }],
    },
  },
  friday: {
    setType: 'strength',
    workout: ['back', 'traps', 'biceps', 'forearms', 'glutes', 'hamstrings'],
    adjustments: {
      back: [
        { uuid: 'back-1', sets: 2 },
        { uuid: 'back-2', sets: 2 },
      ],
      traps: [
        { uuid: 'traps-1', sets: 2 },
        { uuid: 'traps-3', sets: 1 },
      ],
      biceps: [
        { uuid: 'biceps-1', sets: 2 },
        { uuid: 'biceps-2', sets: 1 },
      ],
      forearms: [
        { uuid: 'forearms-1', sets: 1 },
        { uuid: 'forearms-2', sets: 1 },
      ],
      glutes: [
        { uuid: 'glutes-1', sets: 2 },
        { uuid: 'glutes-2', sets: 2 },
      ],
      hamstrings: [
        { uuid: 'hamstrings-1', sets: 2 },
        { uuid: 'hamstrings-2', sets: 1 },
      ],
    },
  },
};

export const MAN_3DAYS: Partial<Record<WeekDay, PerfectRoutine>> = {
  monday: {
    setType: 'strength',
    workout: ['chest', 'shoulders', 'triceps'],
    adjustments: {
      chest: [
        { uuid: 'chest-1', sets: 2 },
        { uuid: 'chest-2', sets: 2 },
        { uuid: 'chest-3', sets: 2 },
      ],
      shoulders: [
        { uuid: 'shoulders-1', sets: 2 },
        { uuid: 'shoulders-2', sets: 2 },
        { uuid: 'shoulders-3', sets: 2 },
      ],
      triceps: [
        { uuid: 'triceps-1', sets: 3 },
        { uuid: 'triceps-2', sets: 3 },
      ],
    },
  },
  wednesday: {
    setType: 'strength',
    workout: ['back', 'traps', 'biceps', 'forearms'],
    adjustments: {
      back: [
        { uuid: 'back-1', sets: 3 },
        { uuid: 'back-2', sets: 2 },
      ],
      traps: [
        { uuid: 'traps-1', sets: 2 },
        { uuid: 'traps-3', sets: 2 },
      ],
      biceps: [
        { uuid: 'biceps-1', sets: 2 },
        { uuid: 'biceps-2', sets: 2 },
      ],
      forearms: [
        { uuid: 'forearms-1', sets: 2 },
        { uuid: 'forearms-2', sets: 2 },
      ],
    },
  },
  friday: {
    setType: 'strength',
    workout: ['glutes', 'hipAdductor', 'quadriceps', 'hamstrings', 'calves'],
    adjustments: {
      glutes: [
        { uuid: 'glutes-1', sets: 3 },
        { uuid: 'glutes-2', sets: 3 },
      ],
      hipAdductor: [{ uuid: 'hipAdductor-1', sets: 3 }],
      quadriceps: [
        { uuid: 'quadriceps-1', sets: 3 },
        { uuid: 'quadriceps-2', sets: 3 },
      ],
      hamstrings: [
        { uuid: 'hamstrings-1', sets: 3 },
        { uuid: 'hamstrings-2', sets: 3 },
      ],
      calves: [{ uuid: 'calves-1', sets: 3 }],
    },
  },
};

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
