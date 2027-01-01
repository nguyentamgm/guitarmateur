/** Draws one step of any lesson. Add a case here when a lesson is added to theory/src/lessons. */
import type * as Barre from '../../lessons/barre';
import type * as Blues from '../../lessons/blues';
import type * as ChordTable from '../../lessons/chord-table';
import type * as Chords from '../../lessons/chords';
import type * as Electric from '../../lessons/electric';
import type * as Fretboard from '../../lessons/fretboard';
import type * as Keys from '../../lessons/keys';
import type * as MajorScale from '../../lessons/major-scale';
import type * as Pentatonic from '../../lessons/pentatonic';
import type * as PentatonicMap from '../../lessons/pentatonic-map';
import type * as Rhythm from '../../lessons/rhythm';
import type * as Solo from '../../lessons/solo';
import type * as ThreePerString from '../../lessons/three-per-string';
import { BarreScene } from './BarreScene';
import { BluesScene } from './BluesScene';
import { ChordTableScene } from './ChordTableScene';
import { ChordsScene } from './ChordsScene';
import { ElectricScene } from './ElectricScene';
import { FretboardScene } from './FretboardScene';
import { KeysScene } from './KeysScene';
import { MajorScaleScene } from './MajorScaleScene';
import { PentatonicMapScene } from './PentatonicMapScene';
import { PentatonicScene } from './PentatonicScene';
import { RhythmScene } from './RhythmScene';
import { SoloScene } from './SoloScene';
import { ThreePerStringScene } from './ThreePerStringScene';

export function LessonScene({
  slug,
  step,
  copy,
  inSession = false,
}: {
  slug: string;
  step: string;
  copy: unknown;
  inSession?: boolean;
}) {
  switch (slug) {
    case 'fretboard':
      return (
        <FretboardScene
          step={step as Fretboard.StepId}
          copy={copy as Fretboard.SceneCopy}
          strings={inSession ? [6] : undefined}
          allowAllNotes={!inSession}
          defaultNames={inSession ? 'hide' : 'show'}
        />
      );
    case 'rhythm':
      return (
        <RhythmScene
          step={step as Rhythm.StepId}
          copy={copy as Rhythm.SceneCopy}
          inSession={inSession}
        />
      );
    case 'major-scale':
      return <MajorScaleScene step={step as MajorScale.StepId} copy={copy as MajorScale.SceneCopy} />;
    case 'pentatonic-map':
      return (
        <PentatonicMapScene
          step={step as PentatonicMap.StepId}
          copy={copy as PentatonicMap.SceneCopy}
          inSession={inSession}
        />
      );
    case 'pentatonic':
      return (
        <PentatonicScene
          step={step as Pentatonic.StepId}
          copy={copy as Pentatonic.SceneCopy}
          inSession={inSession}
        />
      );
    case 'blues':
      return <BluesScene step={step as Blues.StepId} copy={copy as Blues.SceneCopy} inSession={inSession} />;
    case 'electric':
      return <ElectricScene step={step as Electric.StepId} copy={copy as Electric.SceneCopy} />;
    case 'chords':
      return <ChordsScene step={step as Chords.StepId} copy={copy as Chords.SceneCopy} />;
    case 'barre':
      return <BarreScene step={step as Barre.StepId} copy={copy as Barre.SceneCopy} inSession={inSession} />;
    case 'chord-table':
      return <ChordTableScene step={step as ChordTable.StepId} copy={copy as ChordTable.SceneCopy} inSession={inSession} />;
    case 'keys':
      return <KeysScene step={step as Keys.StepId} copy={copy as Keys.SceneCopy} inSession={inSession} />;
    case 'solo':
      return <SoloScene step={step as Solo.StepId} copy={copy as Solo.SceneCopy} inSession={inSession} />;
    case 'three-per-string':
      return <ThreePerStringScene step={step as ThreePerString.StepId} copy={copy as ThreePerString.SceneCopy} />;
    default:
      return null;
  }
}
