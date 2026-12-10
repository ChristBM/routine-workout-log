import { useEffect } from 'react';
import { BarbellIcon, InfoIcon, LockIcon, LockOpenIcon, PlusIcon } from '@phosphor-icons/react';
import { useS } from 'use-s-react';
import { Blockquote, Button, Group, MultiSelect, Select, Switch, Text } from '@mantine/core';
import type { SetType } from '@/functions/rm';
import type { WorkoutRoutines } from '@/functions/training-builder';
import { store } from '@/store';
import type { Lang } from '@/store/types';
import s from './workout-selector.module.css';

interface WorkoutItem {
  value: WorkoutRoutines;
  label: string;
}

interface Workout {
  group: string;
  items: WorkoutItem[];
}

export const AUTOMATIC_WORKOUT: Record<Lang, Workout[]> = {
  es: [
    {
      group: 'Entrenamientos por días de la semana [Hombre]',
      items: [
        { value: 'MAN', label: 'Rutina 5 días [L-M-Mi-J-V]' },
        { value: 'MAN4DAYS', label: 'Rutina 4 días [L-M-Mi-J]' },
        { value: 'MAN4DAYSWEDNESDAYOFF', label: 'Rutina 4 días [L-M-J-V]' },
        { value: 'MAN3DAYS', label: 'Rutina 3 días [L-Mi-V]' },
      ],
    },
    {
      group: 'Entrenamientos por días de la semana [Mujer]',
      items: [{ value: 'WOMAN', label: 'Rutina 5 días [L-M-Mi-J-V]' }],
    },
  ],
  en: [
    {
      group: 'Workouts by Day of the Week [Men]',
      items: [
        { value: 'MAN', label: 'Routine 5 days [M-T-W-Th-F]' },
        { value: 'MAN4DAYS', label: 'Routine 4 days [M-T-W-Th]' },
        { value: 'MAN4DAYSWEDNESDAYOFF', label: 'Routine 4 days [M-T-Th-F]' },
        { value: 'MAN3DAYS', label: 'Routine 3 days [M-W-F]' },
      ],
    },
    {
      group: 'Workouts by Day of the Week [Woman]',
      items: [{ value: 'WOMAN', label: 'Routine 5 days [M-T-W-Th-F]' }],
    },
  ],
};

export const CUSTOM_WORKOUT: Record<Lang, Workout[]> = {
  es: [
    {
      group: 'Tren Superior',
      items: [
        { value: 'traps', label: 'Trapecio' },
        { value: 'shoulders', label: 'Hombros' },
        { value: 'chest', label: 'Pecho' },
        { value: 'back', label: 'Espalda' },
        { value: 'triceps', label: 'Tríceps' },
        { value: 'biceps', label: 'Bíceps' },
        { value: 'forearms', label: 'Antebrazos' },
      ],
    },
    {
      group: 'Core',
      items: [{ value: 'abs', label: 'Abdominales' }],
    },
    {
      group: 'Tren Inferior',
      items: [
        { value: 'glutes', label: 'Glúteos' },
        { value: 'quadriceps', label: 'Cuádriceps' },
        { value: 'hipAdductor', label: 'Aductores' },
        { value: 'hamstrings', label: 'Isquios' },
        { value: 'calves', label: 'Pantorrillas' },
      ],
    },
  ],
  en: [
    {
      group: 'Upper Body',
      items: [
        { value: 'traps', label: 'Traps' },
        { value: 'shoulders', label: 'Shoulders' },
        { value: 'chest', label: 'Chest' },
        { value: 'back', label: 'Back' },
        { value: 'triceps', label: 'Triceps' },
        { value: 'biceps', label: 'Biceps' },
        { value: 'forearms', label: 'Forearms' },
      ],
    },
    {
      group: 'Core',
      items: [{ value: 'abs', label: 'Abs' }],
    },
    {
      group: 'Lower Body',
      items: [
        { value: 'glutes', label: 'Glutes' },
        { value: 'quadriceps', label: 'Quadriceps' },
        { value: 'hipAdductor', label: 'Adductors' },
        { value: 'hamstrings', label: 'Hamstrings' },
        { value: 'calves', label: 'Calves' },
      ],
    },
  ],
};

const MULTI_SELECT = {
  es: ['¿Qué tipo de entrenamiento quieres hacer hoy?', 'Seleccionar o buscar', 'No encontrado...'],
  en: ['What kind of workout do you want to do today?', 'Select or search', 'Nothing found...'],
};

const setTypeTranslation: Record<Lang, Record<SetType, string>> = {
  en: {
    strength: 'Strength',
    hypertrophy: 'Hypertrophy',
  },
  es: {
    strength: 'Fuerza',
    hypertrophy: 'Hipertrofia',
  },
};

const icon = <BarbellIcon size={20} />;

export default function WorkoutSelector() {
  const {
    lang,
    value,
    locked,
    isAuto,
    setType,
    setLock,
    setValue,
    setIsAuto,
    setSelected,
    handleAddWorkout,
    setTodaysWorkout,
  } = useWorkoutSelector();

  return (
    <div className={s.selectorContainer}>
      <Blockquote
        color="green"
        iconSize={38}
        cite=""
        icon={<InfoIcon />}
        mt="xl"
        mr={10}
        ml={10}
        textWrap="balance"
      >
        <Text>
          {
            {
              en: 'There are two ways to work out with this app:',
              es: 'Hay dos formas de entrenar con esta aplicación:',
            }[lang]
          }
        </Text>
        <Text>
          {
            {
              en: '1 - Manually select the muscle groups you want to work on, or',
              es: '1 - Selecciona manualmente los grupos musculares que quieras trabajar, o',
            }[lang]
          }
        </Text>
        <Text>
          {
            {
              en: '2 - Select an Automatic routine designed for each day of the week',
              es: '2 - Seleccionas una rutina Automatica pensada para cada día de la semana',
            }[lang]
          }
        </Text>
      </Blockquote>

      <Switch
        size="md"
        defaultChecked
        checked={isAuto}
        disabled={locked}
        label={
          isAuto
            ? { en: 'Automatic', es: 'Automática' }[lang]
            : { en: 'Custom', es: 'Personalizada' }[lang]
        }
        onChange={(event) => {
          setIsAuto(event.currentTarget.checked);
          setValue([]);
        }}
      />

      <div className={s.selectorBox}>
        {isAuto ? (
          <Select
            label={<p style={{ fontSize: '15px' }}>{MULTI_SELECT[lang][0]}</p>}
            placeholder={MULTI_SELECT[lang][1]}
            data={AUTOMATIC_WORKOUT[lang]}
            w={350}
            radius="sm"
            size="md"
            disabled={locked}
            leftSection={icon}
            clearable
            onClear={() => setTodaysWorkout({ workouts: [] })}
            searchable
            value={value[0]}
            onChange={(val) => (val ? setValue([val]) : setValue([]))}
          />
        ) : (
          <MultiSelect
            label={<p style={{ fontSize: '15px' }}>{MULTI_SELECT[lang][0]}</p>}
            placeholder={MULTI_SELECT[lang][1]}
            data={CUSTOM_WORKOUT[lang]}
            nothingFoundMessage={MULTI_SELECT[lang][2]}
            onClear={() => setTodaysWorkout({ workouts: [] })}
            clearable
            searchable
            withPillsReorder
            floatingHeight="viewport"
            value={value}
            onChange={setValue}
            comboboxProps={{ transitionProps: { transition: 'pop', duration: 200 } }}
            leftSection={icon}
            size="md"
            w={350}
            radius="sm"
            success=""
            disabled={locked}
          />
        )}
      </div>

      <Group justify="center" gap="md">
        <Button
          leftSection={<PlusIcon size={20} />}
          onClick={handleAddWorkout}
          disabled={locked || value.length === 0}
        >
          {lang === 'es' ? 'Agregar' : 'Add'}
        </Button>

        <Switch
          size="xl"
          color="dark.4"
          defaultChecked
          disabled={locked || value.length === 0}
          checked={setType === 'hypertrophy'}
          onChange={(event) =>
            setSelected({ setType: event.currentTarget.checked ? 'hypertrophy' : 'strength' })
          }
          offLabel={<p style={{ paddingInline: '10px' }}>{setTypeTranslation[lang]['strength']}</p>}
          onLabel={
            <p style={{ paddingInline: '10px' }}>{setTypeTranslation[lang]['hypertrophy']}</p>
          }
        />

        <Switch
          size="xl"
          color="dark.4"
          checked={locked}
          onChange={(event) => setLock(event.currentTarget.checked)}
          offLabel={<LockOpenIcon size={20} color="var(--mantine-color-green-6)" />}
          onLabel={<LockIcon size={20} color="var(--mantine-color-red-4)" />}
        />
      </Group>
    </div>
  );
}

const inintialValue: WorkoutRoutines[] = [];

function useWorkoutSelector() {
  const [lang] = useS(store.globalLang);
  const [today] = useS(store.globalToday);
  const [_, setActive] = useS(store.globalActive);
  const [{ setType }, setSelected] = useS(store.globalSelectedExercises);
  const [{ day, workouts }, setTodaysWorkout] = useS(store.globalTodaysWorkout);

  const [locked, setLock] = useS(false);
  const [isAuto, setIsAuto] = useS(true);
  const [value, setValue] = useS(inintialValue);

  const handleAddWorkout = () => {
    setTodaysWorkout({ workouts: value });
    setSelected({ selected: [] });
    setLock(true);
    setActive(0);
  };

  useEffect(() => {
    if (day === today.toLocaleDateString()) {
      setValue(workouts);
      setLock(workouts.length > 0);
    } else {
      setTodaysWorkout({ day: today.toLocaleDateString(), workouts: [] });
      setLock(false);
    }
  }, []);

  return {
    lang,
    value,
    locked,
    isAuto,
    setType,
    setLock,
    setValue,
    setIsAuto,
    setSelected,
    handleAddWorkout,
    setTodaysWorkout,
  };
}
