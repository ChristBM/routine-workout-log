import { useRef } from 'react';
import { MinusIcon, PlusIcon } from '@phosphor-icons/react';
import { useS } from 'use-s-react';
import {
  ActionIcon,
  Button,
  Collapse,
  Divider,
  Fieldset,
  Group,
  NumberInput,
  SimpleGrid,
  type NumberInputHandlers,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { store } from '@/store';
import type { Lang } from '@/store/types';

export default function Measurements() {
  const { lang, data, expanded, toggle, setMeasurements } = useMeasurements();

  return (
    <Group justify="center">
      <div>
        <Group justify="center" mb={30}>
          <Button onClick={toggle}>
            {lang === 'en' ? 'Show/Hide Form' : 'Ver/Ocultar Formulario'}
          </Button>
        </Group>

        <Collapse expanded={expanded} transitionDuration={1000} transitionTimingFunction="linear">
          <Fieldset legend={lang === 'es' ? 'Tus Medidas Corporales' : 'Your Body Measurements'}>
            <SimpleGrid
              cols={{ base: 2, sm: 2, lg: 4 }}
              spacing={{ base: 10, sm: 'xl' }}
              verticalSpacing={{ base: 'md', sm: 'xl' }}
              autoFlow="auto-fill"
              autoRows="minmax(100px, auto)"
            >
              {data?.map((item) => (
                <div key={`input-${item.name}`}>
                  <NumberInput
                    handlersRef={item.ref}
                    defaultValue={item.measurement}
                    value={item.measurement}
                    onChange={(val) => setMeasurements({ [item.name]: val as number })}
                    step={1}
                    min={0}
                    max={100}
                    label={item.label[lang]}
                    description={item.description[lang]}
                    hideControls
                    rightSection={
                      <>
                        <ActionIcon
                          variant="filled"
                          aria-label="Decrement"
                          onClick={() => item.ref.current?.decrement()}
                          style={{ transform: 'translateX(-40px)' }}
                        >
                          <MinusIcon size={32} />
                        </ActionIcon>

                        <ActionIcon
                          variant="filled"
                          aria-label="Increment"
                          onClick={() => item.ref.current?.increment()}
                          style={{ transform: 'translateX(-20px)' }}
                        >
                          <PlusIcon size={32} />
                        </ActionIcon>
                      </>
                    }
                  />

                  <Divider my="md" mt={40} />
                </div>
              ))}
            </SimpleGrid>
          </Fieldset>
        </Collapse>
      </div>
    </Group>
  );
}

type MeasurementsName =
  | 'height'
  | 'weight'
  | 'neck'
  | 'upperArm'
  | 'forearm'
  | 'chest'
  | 'shoulderCircumference'
  | 'wrist'
  | 'waist'
  | 'hipCircumference'
  | 'abdomen'
  | 'thigh'
  | 'calf';

interface InputData {
  name: MeasurementsName;
  label: Record<Lang, string>;
  description: Record<Lang, string>;
}

interface InputWithRef extends InputData {
  ref: React.RefObject<NumberInputHandlers | null>;
  measurement: number;
}

const inputData: InputData[] = [
  {
    name: 'height',
    label: { en: 'Height [ft]', es: 'Altura [en pies]' },
    description: { en: 'Example: 5.4 ft', es: 'Ejemplo: 5.4 pies' },
  },
  {
    name: 'weight',
    label: { en: 'Weight [LB]', es: 'Peso [en Libras]' },
    description: { en: 'Example: 180 LB', es: 'Ejemplo: 180 LB' },
  },
  {
    name: 'neck',
    label: { en: 'Neck [in]', es: 'Cuello [en pulgadas]' },
    description: { en: 'Example: 10 in', es: 'Ejemplo: 10 pulgadas' },
  },
  {
    name: 'shoulderCircumference',
    label: { en: 'Shoulder [in]', es: 'Hombros [en pulgadas]' },
    description: { en: 'Shoulder circumference', es: 'Circunferencia de hombros' },
  },
  {
    name: 'chest',
    label: { en: 'Chest [in]', es: 'Pecho [en pulgadas]' },
    description: { en: 'Chest circumference', es: 'Circunferencia de pecho/espalda' },
  },
  {
    name: 'upperArm',
    label: { en: 'UpperArm [in]', es: 'Brazo [en pulgadas]' },
    description: { en: 'Arm circumference', es: 'Circunferencia de brazo' },
  },
  {
    name: 'forearm',
    label: { en: 'Forearm [in]', es: 'Antebrazo [en pulgadas]' },
    description: { en: 'Forearms circumference', es: 'Circunferencia de antebrazo' },
  },
  {
    name: 'wrist',
    label: { en: 'Wrist [in]', es: 'Muñeca [en pulgadas]' },
    description: { en: 'Wrist circumference', es: 'Circunferencia de muñeca' },
  },
  {
    name: 'waist',
    label: { en: 'Waist [in]', es: 'Cintura [en pulgadas]' },
    description: { en: 'Waist circumference', es: 'Circunferencia de cintura' },
  },
  {
    name: 'abdomen',
    label: { en: 'Abdomen [in]', es: 'Abdomen [en pulgadas]' },
    description: { en: 'Abdomen circumference', es: 'Circunferencia de abdomen' },
  },
  {
    name: 'thigh',
    label: { en: 'Thigh [in]', es: 'Muslo [en pulgadas]' },
    description: { en: 'Thigh circumference', es: 'Circunferencia de muslo' },
  },
  {
    name: 'calf',
    label: { en: 'Calf [in]', es: 'Pantorrilla [en pulgadas]' },
    description: { en: 'Calf circumference', es: 'Circunferencia de pantorrilla' },
  },
];

function useMeasurements() {
  const [lang] = useS(store.globalLang);
  const [measurements, setMeasurements] = useS(store.globalBodyMeasurements);
  const [expanded, { toggle }] = useDisclosure(true);

  const heightRef = useRef<NumberInputHandlers>(null);
  const weightRef = useRef<NumberInputHandlers>(null);
  const neckRef = useRef<NumberInputHandlers>(null);
  const shoulderRef = useRef<NumberInputHandlers>(null);
  const chestRef = useRef<NumberInputHandlers>(null);
  const upperArmRef = useRef<NumberInputHandlers>(null);
  const forearmRef = useRef<NumberInputHandlers>(null);
  const wristRef = useRef<NumberInputHandlers>(null);
  const abdomenRef = useRef<NumberInputHandlers>(null);
  const waistRef = useRef<NumberInputHandlers>(null);
  const thighRef = useRef<NumberInputHandlers>(null);
  const calfRef = useRef<NumberInputHandlers>(null);

  const data: InputWithRef[] = inputData.map((item) => {
    switch (item.name) {
      case 'height':
        return { ...item, ref: heightRef, measurement: measurements.height };
      case 'weight':
        return { ...item, ref: weightRef, measurement: measurements.weight };
      case 'neck':
        return { ...item, ref: neckRef, measurement: measurements.neck };
      case 'upperArm':
        return { ...item, ref: upperArmRef, measurement: measurements.upperArm };
      case 'forearm':
        return { ...item, ref: forearmRef, measurement: measurements.forearm };
      case 'chest':
        return { ...item, ref: chestRef, measurement: measurements.chest };
      case 'shoulderCircumference':
        return { ...item, ref: shoulderRef, measurement: measurements.shoulderCircumference };
      case 'wrist':
        return { ...item, ref: wristRef, measurement: measurements.wrist };
      case 'waist':
        return { ...item, ref: waistRef, measurement: measurements.waist };
      case 'abdomen':
        return { ...item, ref: abdomenRef, measurement: measurements.abdomen };
      case 'thigh':
        return { ...item, ref: thighRef, measurement: measurements.thigh };
      case 'calf':
        return { ...item, ref: calfRef, measurement: measurements.calf };
      default:
        return { ...item, ref: heightRef, measurement: 0 };
    }
  });

  return {
    lang,
    data,
    expanded,
    toggle,
    setMeasurements,
  };
}
