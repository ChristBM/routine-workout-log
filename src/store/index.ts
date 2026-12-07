import { getGlobalExercises, type BasicGroupsExercises } from '@/constants/get-global-workouts';
import { INITIAL_UPDATES, TRAINING, type MuscleGroup } from '@/constants/training';
import type { TrainingStats, TrainingSet } from '@/constants/workouts';
import type { SetType } from '@/functions/rm';
import type { BodyMeasurements, Lang, SetImprovement } from './types';

export type StoreType = {
  globalLang: {
    value: Lang;
    readonly key: 'global-lang';
    persist?: boolean;
  };
  globalToday: {
    value: {
      today: Date;
      startTime: string;
    };
    readonly key: 'global-today';
    persist?: boolean;
  };
  globalTodaysWorkout: {
    value: {
      day: string;
      workouts: MuscleGroup[];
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
    value: Partial<Record<MuscleGroup, TrainingSet[]>>;
    readonly key: 'global-training';
    persist?: boolean;
  };
  globalTrainingUpdates: {
    value: Partial<Record<MuscleGroup, TrainingStats[]>>;
    readonly key: 'global-training-updates';
    persist?: boolean;
  };
  globalActive: {
    value: number;
    readonly key: 'global-active';
    persist?: boolean;
  };
  globalUpdateModal: {
    value: {
      show: boolean;
      modalData: SetImprovement;
    };
    readonly key: 'global-update-modal';
  };
  globalBodyMeasurements: {
    value: BodyMeasurements;
    readonly key: 'global-body-measurements';
    persist?: boolean;
  };
  globalExercises: {
    value: BasicGroupsExercises;
    readonly key: 'global-exercises';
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
    value: {
      today: new Date(),
      startTime: '',
    },
    key: 'global-today',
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
    value: TRAINING,
    key: 'global-training',
    persist: false,
  },
  globalTrainingUpdates: {
    value: INITIAL_UPDATES,
    key: 'global-training-updates',
    persist: true,
  },
  globalActive: {
    value: 0,
    key: 'global-active',
    persist: true,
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

      hipCircumference: 0, // in
      shoulderWidth: 0, // in
      biacromialWidth: 0, // in
      hipBoneWidth: 0, // in
      ankle: 0, // in
    },
    key: 'global-body-measurements',
    persist: true,
  },
  globalExercises: {
    value: getGlobalExercises(),
    key: 'global-exercises',
    persist: true,
  },
} as const;
