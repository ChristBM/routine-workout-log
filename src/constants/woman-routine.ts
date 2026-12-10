import type { PerfectRoutine, WeekDay } from './man-routine';

export const WOMAN_ROUTINE: Partial<Record<WeekDay, PerfectRoutine>> = {
  monday: {
    setType: 'strength',
    workout: ['glutes', 'hamstrings', 'calves', 'back', 'triceps'],
    adjustments: {
      glutes: [
        { uuid: 'glutes-1', sets: 2 },
        { uuid: 'glutes-2', sets: 1 },
        { uuid: 'glutes-3', sets: 1 },
      ],
      hamstrings: [{ uuid: 'hamstrings-1', sets: 2 }],
      calves: [{ uuid: 'calves-1', sets: 2 }],
      back: [{ uuid: 'back-2', sets: 2 }],
      triceps: [{ uuid: 'triceps-2', sets: 2 }],
    },
  },
  tuesday: {
    setType: 'strength',
    workout: ['quadriceps', 'hipAdductor', 'abs', 'chest', 'biceps'],
    adjustments: {
      quadriceps: [
        { uuid: 'quadriceps-1', sets: 2 },
        { uuid: 'quadriceps-2', sets: 2 },
      ],
      hipAdductor: [{ uuid: 'hipAdductor-1', sets: 2 }],
      abs: [{ uuid: 'abs-1', sets: 2 }],
      chest: [{ uuid: 'chest-1', sets: 2 }],
      biceps: [{ uuid: 'biceps-2', sets: 2 }],
    },
  },
  wednesday: {
    setType: 'hypertrophy',
    workout: ['glutes', 'hamstrings', 'calves', 'back', 'triceps'],
    adjustments: {
      glutes: [
        { uuid: 'glutes-1', sets: 2 },
        { uuid: 'glutes-2', sets: 1 },
        { uuid: 'glutes-3', sets: 1 },
      ],
      hamstrings: [{ uuid: 'hamstrings-1', sets: 2 }],
      calves: [{ uuid: 'calves-1', sets: 2 }],
      back: [{ uuid: 'back-2', sets: 2 }],
      triceps: [{ uuid: 'triceps-2', sets: 2 }],
    },
  },
  thursday: {
    setType: 'hypertrophy',
    workout: ['quadriceps', 'hipAdductor', 'abs', 'chest', 'biceps'],
    adjustments: {
      quadriceps: [
        { uuid: 'quadriceps-1', sets: 2 },
        { uuid: 'quadriceps-2', sets: 2 },
      ],
      hipAdductor: [{ uuid: 'hipAdductor-1', sets: 2 }],
      abs: [{ uuid: 'abs-1', sets: 2 }],
      chest: [{ uuid: 'chest-1', sets: 2 }],
      biceps: [{ uuid: 'biceps-2', sets: 2 }],
    },
  },
  friday: {
    setType: 'hypertrophy',
    workout: ['shoulders', 'traps', 'forearms'],
    adjustments: {
      shoulders: [{ uuid: 'shoulders-1', sets: 2 }],
      traps: [{ uuid: 'traps-1', sets: 2 }],
      forearms: [
        { uuid: 'forearms-3', sets: 1 },
        { uuid: 'forearms-4', sets: 1 },
      ],
    },
  },
};
