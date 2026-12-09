import { useEffect } from 'react';
import { useS } from 'use-s-react';
import {
  Table,
  Checkbox,
  type TableData,
  Button,
  Group,
  Collapse,
  useMantineTheme,
  ScrollArea,
  Image,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import type { Grip } from '@/constants/workouts';
import { getStrenghtLevel } from '@/functions/get-strenght-level';
import { trainingAdvice } from '@/functions/rm';
import type { WorkoutRoutines } from '@/functions/training-builder';
import { store } from '@/store';
import RmShower from './rm-shower';
import s from './exercise-table.module.css';

export const MuscleGroupTranslation: Record<WorkoutRoutines, string> = {
  WOMAN: 'MUJER',
  MAN: '5-DIAS',
  MAN4DAYS: '4-DIAS Viernes-Off',
  MAN4DAYSWEDNESDAYOFF: '4-DIAS Miercoles-Off',
  MAN3DAYS: '3-DIAS',

  neck: 'cuello',
  traps: 'trapecios',
  shoulders: 'hombros',
  chest: 'pecho',
  back: 'espalda',
  triceps: 'tríceps',
  biceps: 'bíceps',
  forearms: 'antebrazos',
  abs: 'abdominales',
  glutes: 'glúteos',
  quadriceps: 'cuádriceps',
  hipAdductor: 'aductores',
  hamstrings: 'isquiotibiales',
  calves: 'pantorrillas',
};

export const GripTranslation: Record<Grip, string> = {
  pronated: 'pronado (se miran los nudillos)',
  supinated: 'supinado (se miran los dedos)',
  neutral: 'neutro (de lado)',
};

const columns = {
  en: [
    'Order',
    'Image',
    'Name',
    '1RM',
    'Level',
    'Approximation',
    'Effective',
    'Grip',
    'Description',
  ],
  es: [
    'Orden',
    'Imagen',
    'Nombre',
    '1RM',
    'Nivel',
    'Aproximación',
    'Efectivas',
    'Agarre',
    'Descripción',
  ],
};

export default function ExerciseTable() {
  const { theme, lang, expanded, workouts, toggle, getData } = useExerciseTable();

  return (
    <div className={s.tabContainer}>
      {workouts.length ? (
        <>
          <ScrollArea scrollbars="x">
            <Collapse
              expanded={expanded}
              transitionDuration={1000}
              transitionTimingFunction="linear"
            >
              <Table
                data={getData()}
                stickyHeader
                captionSide="top"
                withTableBorder
                withColumnBorders
                highlightOnHover
                style={{ marginBlockEnd: '20px' }}
                borderColor={theme.colors.neonGreen[9]}
                verticalSpacing="md"
                styles={{
                  td: {
                    maxWidth: 'max-content',
                    whiteSpace: 'nowrap',
                  },
                  caption: {
                    textAlign: 'left',
                  },
                }}
              />
            </Collapse>
          </ScrollArea>

          <Group justify="center" gap="xl">
            <Button onClick={toggle}>
              {lang === 'en' ? 'Show/Hide Table' : 'Ver/Ocultar Tabla'}
            </Button>
          </Group>
        </>
      ) : (
        <Group justify="center" gap="xl">
          {
            {
              en: 'Select the muscle groups or routine you want to work on ↑',
              es: 'Selecciona los grupos musculares o entrenamiento que quieres trabajar ↑',
            }[lang]
          }
        </Group>
      )}
    </div>
  );
}

function useExerciseTable() {
  const theme = useMantineTheme();
  const [lang] = useS(store.globalLang);
  const [training] = useS(store.globalTraining);
  const [{ workouts }] = useS(store.globalTodaysWorkout);
  const [{ selected, setType }, setSelected] = useS(store.globalSelectedExercises);

  const [expanded, { toggle }] = useDisclosure(true);

  const getBodysTable = () => {
    const body = training.map((exercise, idx) => {
      const arr = [
        <Checkbox
          size="md"
          key={`check-box-${exercise.uuid}-${idx}`}
          aria-label="Select row"
          checked={selected.includes(exercise.uuid)}
          onChange={(event) =>
            setSelected({
              selected: event.currentTarget.checked
                ? [...selected, exercise.uuid]
                : selected.filter((position) => position !== exercise.uuid),
            })
          }
        />,
        selected.length ? selected.findIndex((i) => i === exercise.uuid) + 1 : idx + 1,
        <Group justify="center" key={`exercise-${exercise.uuid}-${idx}`}>
          <Image
            h={50}
            w="auto"
            fit="contain"
            src={exercise.icon ?? ''}
            style={{ backgroundColor: theme.colors.neonGreen[7], padding: '5px' }}
          />
        </Group>,
        exercise.name[lang],
        <RmShower
          key={`rm-btn-${exercise.uuid}`}
          text={exercise.naturalReps ? `${exercise.naturalReps} reps` : `${exercise.rm} ` + `LB`}
          modalData={(function () {
            const eff = trainingAdvice({ rm: exercise.rm, ...exercise.effective[setType] });
            return {
              id: exercise.uuid,
              reps: eff.reps,
              weight: eff.weight,
              naturalReps: exercise.naturalReps,
            };
          })()}
        />,
        getStrenghtLevel({ uuid: exercise.uuid, rm: exercise.rm, lang }).text,
        exercise.approximation || '・',
        (function () {
          const eff = trainingAdvice({ rm: exercise.rm, ...exercise.effective[setType] });
          return eff.sets;
        })(),
        lang === 'en' && exercise.grip
          ? exercise.grip
          : GripTranslation[exercise.grip as Grip] || '・',
        exercise.description,
      ];

      return arr;
    });

    const captionText = { en: 'Training program for: ', es: 'Programa de entrenamiento de: ' }[
      lang
    ];
    const muscularGroup =
      lang === 'en'
        ? workouts.join(' - ')
        : workouts.map((w) => MuscleGroupTranslation[w]).join(' - ');
    return { body, caption: captionText + muscularGroup };
  };

  const getData = () => {
    const tableData: TableData = {
      head: [
        <Checkbox
          size="md"
          key="check-box-select-all"
          aria-label="Select all"
          checked={selected.length === training.length}
          indeterminate={selected.length > 0 && selected.length !== training.length}
          onChange={() =>
            setSelected({
              selected:
                selected.length === training.length
                  ? []
                  : (training.map((exercise) => exercise.uuid) as string[]),
            })
          }
        />,
        ...columns[lang],
      ],
      ...getBodysTable(),
    };

    return tableData;
  };

  useEffect(() => {
    if (selected.length === 0) {
      setSelected({ showActionBar: false });
    } else {
      setSelected({ showActionBar: true });
    }
  }, [selected]);

  return {
    theme,
    lang,
    expanded,
    workouts,
    selected,
    toggle,
    getData,
  };
}
