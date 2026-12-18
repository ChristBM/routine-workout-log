import { useRef, type ReactNode } from 'react';
import {
  BarbellIcon,
  ChecksIcon,
  DnaIcon,
  LetterCircleVIcon,
  MinusIcon,
  PencilRulerIcon,
  PlusIcon,
  StarIcon,
  TargetIcon,
  TrendUpIcon,
  WarningOctagonIcon,
  XIcon,
} from '@phosphor-icons/react';
import { useS } from 'use-s-react';
import { BulletChart, RadarChart } from '@mantine/charts';
import {
  Chip,
  Flex,
  Container,
  Progress,
  Tabs,
  Text,
  Divider,
  DataList,
  Group,
  useMantineTheme,
  Badge,
  EmptyState,
  NumberInput,
  type NumberInputHandlers,
  ActionIcon,
  Select,
  Space,
} from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import { LEVELS, Levels, PERCENT_LEVELS } from '@/constants/strenght-level';
import {
  analyzeBody,
  type BodyRatioType,
  type NameAndOptions,
  type Proportion,
  type TagetMusclesType,
} from '@/functions/body-checks/man';
import { estimateMuscleGain } from '@/functions/ffmi-annual-gains';
import { getStrenghtLevel } from '@/functions/get-strenght-level';
import type { BasicGroups } from '@/functions/training-builder';
import { store } from '@/store';
import type { Lang } from '@/store/types';

type AnalysisType =
  | 'proportions'
  | 'targets'
  | 'bodyType'
  | 'FFMI'
  | 'measurementsToImprove'
  | 'strength';

interface TabList {
  name: Record<Lang, string>;
  value: AnalysisType;
  icon: ReactNode;
}

interface RadarChartData {
  subject: string;
  Current_Level: number;
  Nivel_Actual: number;
  Target_Level: number;
  Nivel_Deseado: number;
}

const tabList: TabList[] = [
  {
    name: {
      es: 'Fuerza',
      en: 'Strength',
    },
    value: 'strength',
    icon: <BarbellIcon size={20} />,
  },
  {
    name: {
      es: 'Proporciones',
      en: 'Body Proportions',
    },
    value: 'proportions',
    icon: <PencilRulerIcon size={20} />,
  },
  {
    name: {
      es: 'Objetivos',
      en: 'Targets',
    },
    value: 'targets',
    icon: <TargetIcon size={20} />,
  },
  {
    name: {
      es: 'Cuerpo',
      en: 'Body Type',
    },
    value: 'bodyType',
    icon: <LetterCircleVIcon size={20} />,
  },
  {
    name: {
      es: 'FFMI',
      en: 'FFMI',
    },
    value: 'FFMI',
    icon: <DnaIcon size={20} />,
  },
  {
    name: {
      es: 'Mejorar',
      en: 'To Improve',
    },
    value: 'measurementsToImprove',
    icon: <TrendUpIcon size={20} />,
  },
];

const STRENGTH_LVL: Record<Lang, { value: number; label: string }[]> = {
  en: [
    { value: 5, label: LEVELS.en[0] },
    { value: 20, label: LEVELS.en[1] },
    { value: 50, label: LEVELS.en[2] },
    { value: 80, label: LEVELS.en[3] },
    { value: 95, label: LEVELS.en[4] },
  ],
  es: [
    { value: 5, label: LEVELS.es[0] },
    { value: 20, label: LEVELS.es[1] },
    { value: 50, label: LEVELS.es[2] },
    { value: 80, label: LEVELS.es[3] },
    { value: 95, label: LEVELS.es[4] },
  ],
};

export default function StatsDisplay() {
  const matches = useMediaQuery('(min-width: 800px)');
  const {
    lang,
    theme,
    proportionsTab,
    tagetsTab,
    bodytypeData,
    shape,
    toImprove,
    FFMITab,
    strengthChartData,
    FFMI,
    FFMIBulletChartData,
    ffmiTargetRef,
    FFMITarget,
    estimateGainsTxt,
    strengthTarget,
    setFFMITarget,
    setStrengthTarget,
  } = useStatsDisplay();

  return (
    <Tabs defaultValue={tabList[0].value}>
      <Tabs.List>
        {tabList.map((tab) => (
          <Tabs.Tab key={`tabList-${tab.value}`} value={tab.value} leftSection={tab.icon}>
            {tab.name[lang]}
          </Tabs.Tab>
        ))}
      </Tabs.List>

      <Tabs.Panel value="strength" m={20}>
        <Text size="xl" fw={700} mb={50}>
          {lang === 'en' ? 'Strength Chart' : 'Gráfico de Fuerza'}
        </Text>

        <RadarChart
          h={350}
          data={strengthChartData}
          dataKey="subject"
          series={[
            {
              name: { en: 'Current_Level', es: 'Nivel_Actual' }[lang],
              color: 'green.8',
              strokeColor: 'lime.4',
              opacity: 0.1,
            },
            {
              name: { en: 'Target_Level', es: 'Nivel_Deseado' }[lang],
              color: 'red.6',
              strokeColor: 'red',
              opacity: 0.1,
            },
          ]}
          polarRadiusAxisProps={{ angle: 80, tickFormatter: (value) => `${value}%` }}
          withPolarGrid
          withPolarAngleAxis
          withPolarRadiusAxis
          withTooltip
          withDots
          withLegend
        />

        <Space h="xl" />

        <Progress.Root size={22}>
          {['', ...Levels].map((l, idx) => {
            const colors = ['gray.8', 'red.9', 'orange.5', 'yellow.5', 'lime.5', 'green.4'];
            const val = [5, 15, 30, 30, 15, 5][idx]; // ver esto
            const txt = l.length === 0 ? '' : LEVELS[lang][idx - 1];

            return (
              <Progress.Section key={l} value={val} color={colors[idx]}>
                <Progress.Label>{txt}</Progress.Label>
              </Progress.Section>
            );
          })}
        </Progress.Root>

        <Space h="md" />

        <Text size="lg" fw={500} mt={20} mb={15}>
          {lang === 'en'
            ? "- If you're at an intermediate level (50) in the bench press, that means you're above the ↑50% of men in that exercise."
            : '- Si tienes un nivel Intermedio (50) en Pecho significa que estás por encima del ↑50% de los hombres en ese ejercicio.'}
        </Text>

        <Space h="xl" />

        <DataList withDivider>
          {[
            `[ 5-20 ] : ${LEVELS[lang][0]}  ↑5%`,
            `[ 20-50 ] : ${LEVELS[lang][1]}  ↑20%`,
            `[ 50-80 ] : ${LEVELS[lang][2]}  ↑50%`,
            `[ 80-95 ] : ${LEVELS[lang][3]}  ↑80%`,
            `[ 95-100 ] : ${LEVELS[lang][4]}  ↑95%`,
          ].map((d) => (
            <DataList.Item key={d}>
              <DataList.ItemValue>{d}</DataList.ItemValue>
            </DataList.Item>
          ))}
        </DataList>

        <Space h="xl" />

        <Select
          label={{ en: 'Desired Strength Level', es: 'Nivel de Fuerza Deseado' }[lang]}
          description={
            { en: 'Try to complete it level by level', es: 'Intenta completar nivel por nivel' }[
              lang
            ]
          }
          placeholder={{ en: 'Select a Level', es: 'Selecciona un Nivel' }[lang]}
          data={STRENGTH_LVL[lang]}
          w={350}
          radius="sm"
          size="md"
          leftSection={<BarbellIcon size={20} />}
          value={strengthTarget}
          onChange={(val) => setStrengthTarget(val as number)}
        />
      </Tabs.Panel>

      <Tabs.Panel value="proportions" m={20}>
        <Text size="xl" fw={700} mb={50}>
          {lang === 'en' ? 'Body Proportions' : 'Proporciones Corporales'}
        </Text>

        {proportionsTab.map((p) => (
          <Container mb={20} key={`tabPanel-${p.title}`}>
            <Flex justify="space-between" mb={10}>
              <Text tt="capitalize">
                {p.title} → {p.value}
              </Text>
              <Chip
                color={p.color}
                checked
                icon={p.checked ? undefined : <XIcon size={16} />}
                variant="light"
                tt="capitalize"
              >
                {p.status}
              </Chip>
            </Flex>

            <Progress.Root radius="sm" size="xl">
              <Progress.Section color={p.color} value={p.progressValue} animated>
                <Progress.Label>{p.valueText}</Progress.Label>
              </Progress.Section>
            </Progress.Root>

            <Flex justify="space-between" mb={10} mt={5}>
              {p.start}
              {p.end}
            </Flex>

            <Divider my="md" mt={20} labelPosition="center" />
          </Container>
        ))}
      </Tabs.Panel>

      <Tabs.Panel value="targets" m={20}>
        <Text size="xl" fw={700} mb={50}>
          {lang === 'en' ? 'Hypertrophy Targets' : 'Objetivos de Hipertrofia'}
        </Text>

        {tagetsTab.map((t) => (
          <Container mb={20} key={`tabPanel-${t.title}`}>
            <Flex justify="space-between" mb={10}>
              <Text tt="capitalize">
                {t.title} → {t.value}
              </Text>
              <Chip
                color={t.color}
                checked
                icon={t.checked ? undefined : <XIcon size={16} />}
                variant="light"
                tt="capitalize"
              >
                {t.status}
              </Chip>
            </Flex>

            <Progress.Root radius="sm" size="xl">
              <Progress.Section color={t.color} value={t.progressValue} animated>
                <Progress.Label>{t.valueText}</Progress.Label>
              </Progress.Section>
            </Progress.Root>

            <Flex justify="space-between" mb={10} mt={5}>
              {t.start}
              {t.end}
            </Flex>

            <Divider my="md" mt={20} labelPosition="center" />
          </Container>
        ))}
      </Tabs.Panel>

      <Tabs.Panel value="bodyType" m={20}>
        <Text size="xl" fw={700} mb={50}>
          {lang === 'en' ? 'Body Type' : 'Tipo de Cuerpo'}
        </Text>

        <DataList orientation="horizontal" withDivider>
          {bodytypeData.map((item) => (
            <DataList.Item key={item.label}>
              <DataList.ItemLabel fw={700}>{item.label}</DataList.ItemLabel>
              <DataList.ItemValue fw={600}>{item.value}</DataList.ItemValue>
            </DataList.Item>
          ))}
        </DataList>

        <Group justify="center">
          <Text fw={700} size="200px" c={theme.colors.neonGreen[6]}>
            {shape.letter}
          </Text>
        </Group>
        <Group justify="center">
          <Text
            fw={700}
            size="30px"
            c={shape.letter === 'V' ? theme.colors.neonGreen[8] : 'cyan'}
            ta="center"
          >
            {shape.score}
          </Text>
        </Group>
      </Tabs.Panel>

      <Tabs.Panel value="FFMI" m={20}>
        <Text size="xl" fw={700} mb={50}>
          {lang === 'en' ? 'FFMI Calculator' : 'Calculadora FFMI'}
        </Text>

        {FFMITab.map((f) => (
          <Flex key={f.method} direction="column" gap={20}>
            <Text size="md" fw={500}>
              {f.method}
            </Text>

            <DataList orientation="vertical" withDivider>
              {f.dataList.map((item) => (
                <DataList.Item key={item.label}>
                  <DataList.ItemLabel fw={700}>{item.label}</DataList.ItemLabel>
                  <DataList.ItemValue fw={600}>{item.value}</DataList.ItemValue>
                </DataList.Item>
              ))}
            </DataList>

            <NumberInput
              w={200}
              handlersRef={ffmiTargetRef}
              defaultValue={FFMITarget}
              value={FFMITarget}
              onChange={(val) => setFFMITarget(val as number)}
              step={1}
              min={FFMI.USNavy.ffmi}
              max={25}
              label={{ en: 'Your FFMI Goal', es: 'Tu objetivo de FFMI' }[lang]}
              description={
                {
                  en: 'Try to be realistic about this goal',
                  es: 'Intenta ser realista con este objetivo',
                }[lang]
              }
              hideControls
              rightSection={
                <>
                  <ActionIcon
                    variant="filled"
                    aria-label="Decrement"
                    onClick={() => ffmiTargetRef.current?.decrement()}
                    style={{ transform: 'translateX(-40px)' }}
                  >
                    <MinusIcon size={32} />
                  </ActionIcon>

                  <ActionIcon
                    variant="filled"
                    aria-label="Increment"
                    onClick={() => ffmiTargetRef.current?.increment()}
                    style={{ transform: 'translateX(-20px)' }}
                  >
                    <PlusIcon size={32} />
                  </ActionIcon>
                </>
              }
            />

            <Text c={theme.colors.neonGreen[8]}>{estimateGainsTxt}</Text>

            <Space h={20} />

            <BulletChart
              orientation={matches ? 'horizontal' : 'vertical'}
              h={matches ? 100 : 800}
              size={matches ? 60 : 100}
              value={f.ffmi}
              target={f.bulletChart.target}
              ranges={FFMIBulletChartData}
              label={
                <Badge color={f.bulletChart.color} c="black">
                  {f.bulletChart.label}
                </Badge>
              }
              barColor="gray.8"
            />
          </Flex>
        ))}
      </Tabs.Panel>

      <Tabs.Panel value="measurementsToImprove" m={20}>
        <Text size="xl" fw={700} mb={50}>
          {lang === 'en' ? 'Improvements Needed' : 'Mejoras Necesarias'}
        </Text>

        {toImprove.map((i, idx) => (
          <Container mb={20} key={`tabPanel-${i.title}-${idx}`}>
            <Flex justify="space-between" mb={10}>
              <Text size="xl" fw={700}>
                {i.title}
              </Text>

              <Chip
                color={i.status === 'below' ? 'indigo' : 'pink'}
                checked
                icon={<XIcon size={16} />}
                variant="light"
                tt="capitalize"
              >
                {i.status}
              </Chip>
            </Flex>

            <Flex justify="flex-start" mb={10} mt={5} direction="column" gap={10}>
              {i.advise}
              {i.title.includes('Strength') || i.title.includes('Fuerza') ? null : (
                <Badge
                  color={i.badgeColor}
                  leftSection={
                    i.status === 'below' ? (
                      <PlusIcon size={16} weight="bold" />
                    ) : (
                      <MinusIcon size={16} weight="bold" />
                    )
                  }
                >
                  {i.action}
                </Badge>
              )}
            </Flex>

            <Divider my="md" mt={20} labelPosition="center" />
          </Container>
        ))}

        {toImprove.length === 0 ? (
          <EmptyState
            withIndicatorBackground
            icon={<ChecksIcon size={32} weight="bold" color={theme.colors.neonGreen[6]} />}
            title={lang === 'en' ? 'Great Job' : 'Excelente Trabajo'}
          >
            <EmptyState.Description>
              {lang === 'en'
                ? "There's nothing to improve on right now and plenty to maintain, so don't stop training hard."
                : 'Ahora mismo no hay nada que mejorar, pero sí mucho que mantener, así que no dejes de entrenar duro.'}
            </EmptyState.Description>
          </EmptyState>
        ) : null}
      </Tabs.Panel>
    </Tabs>
  );
}

function useStatsDisplay() {
  const theme = useMantineTheme();
  const [lang] = useS(store.globalLang);
  const [measurements] = useS(store.globalBodyMeasurements);
  const [exercises] = useS(store.globalExercises);
  const [FFMITarget, setFFMITarget] = useS(store.globalFFMITarget);
  const ffmiTargetRef = useRef<NumberInputHandlers>(null);
  const [strengthTarget, setStrengthTarget] = useS<number>(store.globalStrengthTarget);

  const { proportions, targets, bodyType, measurementsToImprove, FFMI } = analyzeBody(measurements);

  // strength
  const groupLabels: Partial<Record<BasicGroups, { en: string; es: string }>> = {
    // neck: { en: 'Neck', es: 'Cuello' },
    traps: { en: 'Traps', es: 'Trapecios' },
    shoulders: { en: 'Shoulders', es: 'Hombros' },
    chest: { en: 'Chest', es: 'Pecho' },
    back: { en: 'Back', es: 'Espalda' },
    triceps: { en: 'Triceps', es: 'Tríceps' },
    biceps: { en: 'Biceps', es: 'Bíceps' },
    forearms: { en: 'Forearms', es: 'Antebrazos' },
    abs: { en: 'Abs', es: 'Abdominales' },
    glutes: { en: 'Glutes', es: 'Glúteos' },
    quadriceps: { en: 'Quadriceps', es: 'Cuádriceps' },
    hipAdductor: { en: 'Hip Adductor', es: 'Aductores' },
    hamstrings: { en: 'Hamstrings', es: 'Isquiotibiales' },
    calves: { en: 'Calves', es: 'Pantorrillas' },
  };
  const strengthChartData: RadarChartData[] = (Object.keys(groupLabels) as BasicGroups[]).map(
    (group) => {
      const currentLevel =
        exercises[group]
          .map((e) => getStrenghtLevel({ uuid: e.uuid, rm: e.rm }).percent)
          .find((percent) => percent > 0) ?? 0;

      return {
        subject: groupLabels[group]![lang],
        Current_Level: currentLevel,
        Nivel_Actual: currentLevel,
        Target_Level: strengthTarget,
        Nivel_Deseado: strengthTarget,
      };
    }
  );
  // proportions
  const proportionsKeys: BodyRatioType[] = Object.keys(proportions) as BodyRatioType[];
  const proportionsTab = proportionsKeys.map((p) => {
    const status = proportions[p].status;
    const value = proportions[p].value;
    const a = proportions[p].ideal[0]; // [a - b]
    const b = proportions[p].ideal[1];

    return {
      title: {
        armToNeck: { en: 'Arm | Neck', es: 'Brazo | Cuello' },
        shoulderToWaist: { en: 'Shoulder | Waist', es: 'Hombro | Cintura' },
        calfToArm: { en: 'Calf | Arm', es: 'Pantorrilla | Brazo' },
        forearmToArm: { en: 'Forearm | Arm', es: 'Antebrazo | Brazo' },
        thighToCalf: { en: 'Thigh | Calf', es: 'Muslo | Pantorrilla' },
        waistToHeight: { en: 'Waist | Height', es: 'Cintura | Altura' },
        chestToWaist: { en: 'Chest | Waist', es: 'Pecho | Cintura' },
      }[p][lang],
      color: status === 'below' ? 'indigo' : status === 'above' ? 'pink' : undefined,
      valueText: (lang === 'en' ? 'Value: ' : 'Valor: ') + value,
      status:
        lang === 'en'
          ? status
          : status === 'below'
            ? 'Debajo'
            : status === 'above'
              ? 'Encima'
              : 'Dentro',
      start:
        status === 'below' ? (
          <WarningOctagonIcon size={20} />
        ) : status === 'above' ? (
          <Text fw={700}>{b}</Text>
        ) : (
          <Text fw={700}>{a}</Text>
        ),
      end:
        status === 'below' ? (
          <Text fw={700}>{a}</Text>
        ) : status === 'above' ? (
          <Text fw={700}>{value}</Text>
        ) : (
          <Text fw={700}>{b}</Text>
        ),
      progressValue:
        value === a
          ? 0.1
          : value === b
            ? 100
            : status === 'below'
              ? (value / a) * 100
              : status === 'above'
                ? 100
                : ((value - a) / (b - a)) * 100,
      value,
      checked: status === 'within',
    };
  });
  // targets
  const targetsKeys = Object.keys(targets) as TagetMusclesType[];
  const tagetsTab = targetsKeys.map((t) => {
    const status = targets[t].status;
    const value = targets[t].value;
    const a = targets[t].ideal[0]; // [a - b]
    const b = targets[t].ideal[1];

    return {
      title: {
        neck: { en: 'Neck', es: 'Cuello' },
        shoulderCircumference: { en: 'Shoulder', es: 'Hombro' },
        chest: { en: 'Chest', es: 'Pecho' },
        upperArm: { en: 'Arm', es: 'Brazo' },
        forearm: { en: 'Forearm', es: 'Antebrazo' },
        waist: { en: 'Waist', es: 'Cintura' },
        abdomen: { en: 'Abdomen', es: 'Abdomen' },
        thigh: { en: 'Thigh', es: 'Muslo' },
        calf: { en: 'Calf', es: 'Pantorrilla' },
      }[t][lang],
      color: status === 'below' ? 'indigo' : status === 'above' ? 'pink' : undefined,
      valueText: (lang === 'en' ? 'Value: ' : 'Valor: ') + value,
      status:
        lang === 'en'
          ? status
          : status === 'below'
            ? 'Debajo'
            : status === 'above'
              ? 'Encima'
              : 'Dentro',
      start:
        status === 'below' ? (
          <WarningOctagonIcon size={20} />
        ) : status === 'above' ? (
          <Text fw={700}>{b}</Text>
        ) : (
          <Text fw={700}>{a}</Text>
        ),
      end:
        status === 'below' ? (
          <Text fw={700}>{a}</Text>
        ) : status === 'above' ? (
          <Text fw={700}>{value}</Text>
        ) : (
          <Text fw={700}>{b}</Text>
        ),
      progressValue:
        value === a
          ? 0.1
          : value === b
            ? 100
            : status === 'below'
              ? (value / a) * 100
              : status === 'above'
                ? 100
                : ((value - a) / (b - a)) * 100,
      value,
      checked: status === 'within',
    };
  });
  // bodyType
  const bodytypeData = [
    {
      label: `BMI [${bodyType.bmi.value}]`,
      value: (
        <Chip
          color={
            bodyType.bmi.result === 'healthy'
              ? theme.colors.neonGreen[5]
              : bodyType.bmi.result === 'underweight'
                ? 'indigo'
                : bodyType.bmi.result === 'overweight'
                  ? 'yellow'
                  : 'pink'
          }
          checked
          icon={bodyType.bmi.result === 'healthy' ? undefined : <XIcon size={16} />}
          variant="light"
          tt="capitalize"
        >
          {
            {
              underweight: { en: 'Underweight', es: 'Bajo-Peso' },
              healthy: { en: 'Healthy', es: 'Saludable' },
              overweight: { en: 'Overweight', es: 'Sobre-Peso' },
              obesity: { en: 'Obesity', es: 'Obesidad' },
            }[bodyType.bmi.result][lang]
          }
        </Chip>
      ),
    },
    {
      label: lang === 'en' ? 'Frame Size' : 'Complexión Física',
      value: {
        smallFrame: { en: 'Small Frame', es: 'Complexión Pequeña' },
        mediumFrame: { en: 'Medium Frame', es: 'Complexión Mediana' },
        largeFrame: { en: 'Large Frame', es: 'Complexión Grande' },
      }[`${bodyType.frame}`][lang],
    },
    {
      label: lang === 'en' ? 'Height To Wrist Ratio' : 'Relación Altura-Muñeca',
      value: `${bodyType.heightToWristRatio}`,
    },
    {
      label: lang === 'en' ? 'Height Weight Ratio (HWR)' : 'Relación Peso-Altura (HWR)',
      value: `${bodyType.heightWeightRatio}`,
    },
    {
      label: lang === 'en' ? 'Shoulder To Waist' : 'Relación Hombros-Cintura',
      value:
        bodyType.bodyShape.shoulderToWaist >= 1.5 ? (
          <Flex justify="center" align="flex-start" gap={4}>
            {bodyType.bodyShape.shoulderToWaist}
            <StarIcon size={16} weight="fill" color={theme.colors.neonGreen[5]} />
          </Flex>
        ) : (
          `${bodyType.bodyShape.shoulderToWaist}`
        ),
    },
  ];
  const shape = {
    letter: bodyType.bodyShape.shape,
    score:
      lang === 'en'
        ? 'V-Aesthetic Score '
        : `Puntuación V-Aesthetic ${bodyType.bodyShape.vAestheticPercentage} %`,
  };
  // FFMI
  const FFMIBulletChartData = [
    { lvl: 'low', value: 16, color: 'red.9', label: { en: 'Low', es: 'Bajo' }[lang] },
    {
      lvl: 'belowAverage',
      value: 17,
      color: 'red.5',
      label: { en: 'Below Average', es: 'Por debajo del promedio' }[lang],
    },
    {
      lvl: 'belowAverage',
      value: 18,
      color: 'orange.5',
      label: { en: 'Below Average', es: 'Por debajo del promedio' }[lang],
    },
    {
      lvl: 'average',
      value: 19,
      color: 'yellow.5',
      label: { en: 'Average', es: 'Promedio' }[lang],
    },
    { lvl: 'average', value: 20, color: 'lime.5', label: { en: 'Average', es: 'Promedio' }[lang] },
    { lvl: 'good', value: 21, color: 'green.2', label: { en: 'Good', es: 'Bueno' }[lang] },
    { lvl: 'good', value: 22, color: 'green.4', label: { en: 'Good', es: 'Bueno' }[lang] },
    {
      lvl: 'veryGood',
      value: 23,
      color: 'green.7',
      label: { en: 'Very Good', es: 'Muy bueno' }[lang],
    },
    {
      lvl: 'veryGood',
      value: 24,
      color: 'green.9',
      label: { en: 'Very Good', es: 'Muy bueno' }[lang],
    },
    {
      lvl: 'exceptional',
      value: 25,
      color: 'cyan.5',
      label: { en: 'Exceptional', es: 'Excepcional' }[lang],
    },
    {
      lvl: 'exceptional',
      value: 26,
      color: 'cyan.9',
      label: { en: 'Exceptional', es: 'Excepcional' }[lang],
    },
    {
      lvl: 'extremelyHigh',
      value: 27,
      color: 'blue.5',
      label: { en: 'Extremely High', es: 'Extremadamente alto' }[lang],
    },
    {
      lvl: 'extremelyHigh',
      value: 28,
      color: 'blue.9',
      label: { en: 'Extremely High', es: 'Extremadamente alto' }[lang],
    },
    {
      lvl: 'unusuallyHigh',
      value: 29,
      color: 'grape.7',
      label: { en: 'Unusually High', es: 'Inusualmente alto' }[lang],
    },
    {
      lvl: 'unusuallyHigh',
      value: 30,
      color: 'grape.9',
      label: { en: 'Unusually High', es: 'Inusualmente alto' }[lang],
    },
  ];
  const FFMITab = [
    {
      method: 'US Navy - ( James A. Hodgdon & Marcie B. Beckett - 1984 )',
      dataList: [
        {
          label: {
            en: 'Body Fat Percentage',
            es: 'Porcentaje de Grasa Corporal',
          }[lang],
          value: `${FFMI.USNavy.bodyFatPercentage}%`,
        },
        {
          label: {
            en: 'Fat Mass',
            es: 'Masa Grasa',
          }[lang],
          value: `${FFMI.USNavy.fatMass} LB`,
        },
        {
          label: {
            en: 'Fat Free Mass',
            es: 'Masa Libre de Grasa',
          }[lang],
          value: `${FFMI.USNavy.fatFreeMass} LB`,
        },
        {
          label: {
            en: 'FFMI (Fat-Free Mass Index)',
            es: 'FFMI (Índice de Masa Libre de Grasa)',
          }[lang],
          value: `${FFMI.USNavy.ffmi}`,
        },
      ],
      ffmi: FFMI.USNavy.ffmi,
      bulletChart: {
        label: FFMIBulletChartData.find((d) => d.lvl === FFMI.USNavy.level)?.label ?? '',
        color:
          FFMIBulletChartData.find(
            (d) => d.lvl === FFMI.USNavy.level && d.value >= FFMI.USNavy.ffmi
          )?.color ?? undefined,
        target: FFMITarget,
      },
    },
  ];
  const estimate = estimateMuscleGain(FFMI.USNavy.ffmi, FFMITarget);
  const estimateGainsTxt =
    lang === 'en'
      ? `・Estimated gains until you reach your goal: ${+estimate.muscleGainLb.toFixed(2)} LB in approximately: ${estimate.estimatedMonths} months.`
      : `・Ganancias estimadas hasta tu objetivo: ${+estimate.muscleGainLb.toFixed(2)} LB en aproximadamente: ${estimate.estimatedMonths} meses.`;
  // measurementsToImprove
  const ffmiObj: Array<Proportion & NameAndOptions> =
    FFMI.USNavy.ffmi === FFMITarget
      ? []
      : [
          {
            value: FFMI.USNavy.ffmi,
            ideal: [FFMITarget, FFMITarget],
            status:
              FFMI.USNavy.ffmi < FFMITarget
                ? 'below'
                : FFMI.USNavy.ffmi > FFMITarget
                  ? 'above'
                  : 'within',
            name: 'ffmi',
          },
        ];

  const strengthArr = strengthChartData.reduce(
    (acc, cur) => {
      if (strengthTarget > cur.Current_Level) {
        const obj: Proportion & {
          name: TagetMusclesType | 'ffmi' | 'strength';
          dynamicName?: string;
        } = {
          value: cur.Current_Level,
          ideal: [strengthTarget, strengthTarget],
          status:
            cur.Current_Level < strengthTarget
              ? 'below'
              : cur.Current_Level > strengthTarget
                ? 'above'
                : 'within',
          name: 'strength',
          dynamicName: cur.subject,
        };

        acc.push(obj);
      }

      return acc;
    },
    [] as Array<Proportion & NameAndOptions>
  );
  const strengthObj = strengthArr.length > 0 ? strengthArr : [];
  const toImprove = [...measurementsToImprove, ...ffmiObj, ...strengthObj].map((m) => {
    return {
      title: {
        neck: { en: 'Neck Circumference', es: 'Circunferencia de Cuello' },
        shoulderCircumference: { en: 'Shoulder Circumference', es: 'Circunferencia de Hombros' },
        chest: {
          en: 'Chest Circumference (Chest / Back)',
          es: 'Circunferencia de Pecho (Pecho / Espalda)',
        },
        upperArm: {
          en: 'Arm Circumference (Biceps / Triceps)',
          es: 'Circunferencia de Brazo (Biceps / Triceps)',
        },
        forearm: { en: 'Forearm Circumference', es: 'Circunferencia de Antebrazo' },
        waist: {
          en: 'Waist Circumference (Serratos / Abs / LowBack)',
          es: 'Circunferencia de Cintura (Serratos / Abs / Espalda Baja)',
        },
        abdomen: {
          en: 'Abdomen Circumference (Abs / LowBack)',
          es: 'Circunferencia de Abdomen (Abs / Espalda Baja)',
        },
        thigh: {
          en: 'Thigh Circumference (Quads / Hamstrings)',
          es: 'Circunferencia de Muslo (Cuádriceps / Isquitibiales)',
        },
        calf: { en: 'Calf Circumference', es: 'Circunferencia de Pantorrilla' },
        ffmi: { en: 'FFMI', es: 'FFMI' },
        strength: { en: `Strength: ${m.dynamicName}`, es: `Fuerza: ${m.dynamicName}` },
      }[m.name][lang],
      status: m.status,
      advise: {
        en: (
          <Text>
            {m.name === 'strength' ? 'You are: ' : 'You have: '}
            <Text span inherit c={m.status === 'below' ? 'indigo' : 'pink'}>
              {m.name === 'strength' ? PERCENT_LEVELS[lang][m.value] : m.value}
            </Text>{' '}
            {m.name === 'ffmi' || m.name === 'strength'
              ? 'and should be: '
              : 'inch and you should be in the range of:'}
            <Text span inherit c={theme.colors.neonGreen[8]}>
              {m.name === 'ffmi'
                ? m.ideal[0]
                : m.name === 'strength'
                  ? PERCENT_LEVELS[lang][m.ideal[0]]
                  : [m.ideal.join(' - ')]}
            </Text>
          </Text>
        ),
        es: (
          <Text>
            {m.name === 'strength' ? 'Eres: ' : 'Tienes: '}
            <Text span inherit c={m.status === 'below' ? 'indigo' : 'pink'}>
              {m.name === 'strength' ? PERCENT_LEVELS[lang][m.value] : m.value}
            </Text>{' '}
            {m.name === 'ffmi' || m.name === 'strength'
              ? 'y deberías estar en: '
              : 'pulgadas y deberías estar en el rango de: '}
            <Text span inherit c={theme.colors.neonGreen[8]}>
              {m.name === 'ffmi'
                ? m.ideal[0]
                : m.name === 'strength'
                  ? PERCENT_LEVELS[lang][m.ideal[0]]
                  : [m.ideal.join(' - ')]}
            </Text>
          </Text>
        ),
      }[lang],
      action: {
        en: `${m.status === 'below' ? `increase it by: ${(m.ideal[0] - m.value).toFixed(2)}` : `reduce it by: ${(m.value - m.ideal[1]).toFixed(2)}`} ${m.name === 'ffmi' || m.name === 'strength' ? '' : 'inch'}`,
        es: `${m.status === 'below' ? `aumenta: ${(m.ideal[0] - m.value).toFixed(2)}` : `disminuye: ${(m.value - m.ideal[1]).toFixed(2)}`} ${m.name === 'ffmi' || m.name === 'strength' ? '' : 'pulgadas'}`,
      }[lang],
      badgeColor: m.status === 'below' ? 'indigo' : 'pink',
    };
  });

  return {
    lang,
    theme,
    proportionsTab,
    tagetsTab,
    bodytypeData,
    shape,
    toImprove,
    FFMITab,
    strengthChartData,
    FFMI,
    estimateGainsTxt,
    FFMIBulletChartData,
    ffmiTargetRef,
    FFMITarget,
    strengthTarget,
    setFFMITarget,
    setStrengthTarget,
  };
}
