import type { UUIDAllowed } from '@/constants/workouts';
import type { AllowedReps, TimeOfRestBetweenSets } from '@/functions/rm';

export type Lang = 'es' | 'en';

export type RestTime = 'auto' & TimeOfRestBetweenSets; // ver esto

export interface SetImprovement {
  id: UUIDAllowed;
  reps: AllowedReps;
  weight: number;
  naturalReps?: number;
}

export interface BodyMeasurements {
  height: number; // ft
  weight: number; // lb
  neck: number; // in
  upperArm: number; // in
  forearm: number; // in
  chest: number; // in
  shoulderCircumference: number; // in
  wrist: number; // in
  waist: number; // in
  abdomen: number; // in
  thigh: number; // in
  calf: number; // in
}
