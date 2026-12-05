/**
 * Arpeggio practice appendix (/theory/arpeggios), separate from the 32 guided sessions.
 * Add exercises in curriculum order here and list each URL in public/sitemap.xml.
 */
import { blues12BarDom7 } from './blues-12-bar-dom7';
import { dom7OneOctave } from './dom7-one-octave';
import { dom7TwoOctaves } from './dom7-two-octaves';
import { dom7WithBluesScale } from './dom7-with-blues-scale';
import { iiVIVoiceLeading } from './ii-v-i-voice-leading';
import { inPositionIIvV } from './in-position-i-iv-v';
import { maj7AndM7Arpeggios } from './maj7-and-m7-arpeggios';
import { majorTriadInPentatonic } from './major-triad-in-pentatonic';
import { minorTriadInBox1 } from './minor-triad-in-box-1';
import { openAmC } from './open-am-c';
import { openEmE } from './open-em-e';
import { openGD } from './open-g-d';
import { openPopFlow } from './open-pop-flow';
import { singleStringTriads } from './single-string-triads';
import { soloArpeggioScaleCapstone } from './solo-arpeggio-scale-capstone';
import { startOnThirdFifth } from './start-on-third-fifth';
import { topMajorTriadInversions } from './top-major-triad-inversions';
import { topMajorTriadRoot } from './top-major-triad-root';
import { topMinorTriadInversions } from './top-minor-triad-inversions';
import { topMinorTriadRoot } from './top-minor-triad-root';
import { twoOctaveMajorE } from './two-octave-major-e';
import { twoOctaveMinorE } from './two-octave-minor-e';
import { twoOctaveTriadsAC } from './two-octave-triads-a-c';
import { voiceLeadingUpDown } from './voice-leading-up-down';
import type { Arpeggio, ArpeggioGroupId } from './types';

export * from './types';
export { buildTabRun, type TabRun } from './tabRun';
export {
  blues12BarDom7,
  dom7OneOctave,
  dom7TwoOctaves,
  dom7WithBluesScale,
  iiVIVoiceLeading,
  inPositionIIvV,
  maj7AndM7Arpeggios,
  majorTriadInPentatonic,
  minorTriadInBox1,
  openAmC,
  openEmE,
  openGD,
  openPopFlow,
  singleStringTriads,
  soloArpeggioScaleCapstone,
  startOnThirdFifth,
  topMajorTriadInversions,
  topMajorTriadRoot,
  topMinorTriadInversions,
  topMinorTriadRoot,
  twoOctaveMajorE,
  twoOctaveMinorE,
  twoOctaveTriadsAC,
  voiceLeadingUpDown,
};

export const ARPEGGIOS: readonly Arpeggio[] = [
  openEmE,
  openAmC,
  openGD,
  openPopFlow,
  topMajorTriadRoot,
  topMinorTriadRoot,
  topMajorTriadInversions,
  topMinorTriadInversions,
  singleStringTriads,
  twoOctaveMajorE,
  twoOctaveMinorE,
  twoOctaveTriadsAC,
  dom7OneOctave,
  dom7TwoOctaves,
  blues12BarDom7,
  maj7AndM7Arpeggios,
  startOnThirdFifth,
  inPositionIIvV,
  voiceLeadingUpDown,
  iiVIVoiceLeading,
  minorTriadInBox1,
  majorTriadInPentatonic,
  dom7WithBluesScale,
  soloArpeggioScaleCapstone,
];

export const findArpeggio = (slug: string): Arpeggio | undefined =>
  ARPEGGIOS.find((a) => a.slug === slug);

export const arpeggiosOf = (group: ArpeggioGroupId): Arpeggio[] =>
  ARPEGGIOS.filter((a) => a.group === group);

export function arpeggioNeighbours(slug: string): { prev?: Arpeggio; next?: Arpeggio } {
  const i = ARPEGGIOS.findIndex((a) => a.slug === slug);
  if (i < 0) return {};
  return { prev: ARPEGGIOS[i - 1], next: ARPEGGIOS[i + 1] };
}
