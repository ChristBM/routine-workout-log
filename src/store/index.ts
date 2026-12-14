import type { TrainingSet } from '@/constants/workouts';
import { getGlobalExercises, type BasicGroupsExercises } from '@/functions/get-global-workouts';
import type { SetType } from '@/functions/rm';
import { type WorkoutRoutines } from '@/functions/training-builder';
import type { BodyMeasurements, Lang, SetImprovement } from './types';

export type StoreType = {
  globalLang: {
    value: Lang;
    readonly key: 'global-lang';
    persist?: boolean;
  };
  globalToday: {
    value: Date;
    readonly key: 'global-today';
  };
  globalTrainingTime: {
    value: string;
    readonly key: 'global-training-time';
    persist?: boolean;
  };
  globalTodaysWorkout: {
    value: {
      day: string;
      workouts: WorkoutRoutines[];
    };
    readonly key: 'global-todays-workout';
    persist?: boolean;
  };
  globalSelectedExercises: {
    value: {
      selected: string[];
      setType: SetType;
      showActionBar: boolean;
    };
    readonly key: 'global-selected-exercises';
    persist?: boolean;
  };
  globalTraining: {
    value: TrainingSet[];
    readonly key: 'global-training';
  };
  globalUpdateModal: {
    value: {
      show: boolean;
      modalData: SetImprovement;
    };
    readonly key: 'global-update-modal';
  };
  globalExercises: {
    value: BasicGroupsExercises;
    readonly key: 'global-exercises';
    persist?: boolean;
  };
  globalActive: {
    value: number;
    readonly key: 'global-active';
    persist?: boolean;
  };
  globalBodyMeasurements: {
    value: BodyMeasurements;
    readonly key: 'global-body-measurements';
    persist?: boolean;
  };
  globalFFMITarget: {
    value: number;
    readonly key: 'global-ffmi-target';
    persist?: boolean;
  };
  globalStrengthTarget: {
    value: number;
    readonly key: 'global-strength-target';
    persist?: boolean;
  };
};

export const store: StoreType = {
  globalLang: {
    value: 'es',
    key: 'global-lang',
    persist: true,
  },
  globalToday: {
    value: new Date(),
    key: 'global-today',
  },
  globalTrainingTime: {
    value: '',
    key: 'global-training-time',
    persist: true,
  },
  globalTodaysWorkout: {
    value: {
      day: '',
      workouts: [],
    },
    key: 'global-todays-workout',
    persist: true,
  },
  globalSelectedExercises: {
    value: {
      selected: [],
      setType: 'hypertrophy',
      showActionBar: false,
    },
    key: 'global-selected-exercises',
    persist: true,
  },
  globalTraining: {
    value: [],
    key: 'global-training',
  },
  globalUpdateModal: {
    value: {
      show: false,
      modalData: {
        id: 'back-1',
        reps: 1,
        weight: 0,
        naturalReps: 0,
      },
    },
    key: 'global-update-modal',
  },
  globalExercises: {
    value: getGlobalExercises(),
    key: 'global-exercises',
    persist: true,
  },
  globalActive: {
    value: 0,
    key: 'global-active',
    persist: true,
  },
  globalBodyMeasurements: {
    value: {
      height: 0, // ft
      weight: 0, // lb
      neck: 0, // in
      shoulderCircumference: 0, // in
      upperArm: 0, // in
      forearm: 0, // in
      wrist: 0, // in
      chest: 0, // in
      waist: 0, // in
      abdomen: 0, // in
      thigh: 0, // in
      calf: 0, // in
    },
    key: 'global-body-measurements',
    persist: true,
  },
  globalFFMITarget: {
    value: 22,
    key: 'global-ffmi-target',
    persist: true,
  },
  globalStrengthTarget: {
    value: 5,
    key: 'global-strength-target',
    persist: true,
  },
} as const;
