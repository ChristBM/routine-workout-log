import { useEffect } from 'react';
import { useS } from 'use-s-react';
import { trainingBuilder } from '@/functions/training-builder';
import { updateExercises } from '@/functions/update-exercises';
import { store } from '@/store';

export default function useUpdateTraining() {
  const [_, setTraining] = useS(store.globalTraining);
  const [exercises] = useS(store.globalExercises);
  const [{ workouts }] = useS(store.globalTodaysWorkout);

  useEffect(() => {
    if (workouts.length > 0) {
      const tb = trainingBuilder({ workouts, exercises: updateExercises(exercises) });
      const train = Object.values(tb).flat(1);
      setTraining(train);
    } else {
      setTraining([]);
    }
  }, [exercises, workouts]);
}
