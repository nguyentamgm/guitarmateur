import { describe, expect, it } from 'vitest';
import sitemap from '../../../public/sitemap.xml?raw';
import { legatoFaults } from '../core/fretboard';
import { chordNotes, chordSymbol, mod, parseNote, pc, scaleNotes, type NoteName } from '../core/music';
import { LANGS } from '../i18n';
import { copyShape, emptyStrings } from '../i18n/copyShape';
import { SESSIONS, chordIn, findSession } from '../sessions';
import { chordsIn, findLegato, LEGATO, type LegatoExercise } from './index';

/** The first key, and one spelled with sharps and one with flats when the exercise offers them. */
function keysToCheck(ex: LegatoExercise): string[] {
  const scale = ex.backing.mode === 'minor' ? 'naturalMinor' : 'major';
  const spelled = (k: string, sign: 1 | -1) => scaleNotes(parseNote(k), scale).some((n) => Math.sign(n.alter) === sign);
  const sharp = ex.keys.find((k) => spelled(k, 1));
  const flat = ex.keys.find((k) => spelled(k, -1));
  return [...new Set([ex.keys[0]!, ...(sharp ? [sharp] : []), ...(flat ? [flat] : [])])];
}

describe('legato registry', () => {
  it('has unique, English, URL-safe slugs, listed in public/sitemap.xml in order', () => {
    const slugs = LEGATO.map((e) => e.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    expect(findLegato('nope')).toBeUndefined();
    expect(sitemap).toContain('<loc>https://guitarmateur.com/theory/legato</loc>');
    const urls = [...sitemap.matchAll(/<loc>https:\/\/guitarmateur\.com\/theory\/legato\/([^<]+)<\/loc>/g)].map((m) => m[1]);
    expect(urls).toEqual(slugs);
  });

  it('ships both languages in step, three rising levels and a backing that resolves in every key', () => {
    for (const ex of LEGATO) {
      expect(copyShape(ex.copy.vi), ex.slug).toEqual(copyShape(ex.copy.en));
      for (const lang of LANGS) expect(emptyStrings(ex.copy[lang]), ex.slug).toEqual([]);
      expect(ex.levels.map((l) => l.level)).toEqual([1, 2, 3]);
      for (const l of ex.levels) {
        expect(l.bpm, `${ex.slug} level ${l.level}`).toBeLessThan(l.goalBpm);
        if (l.feels && l.feels.length > 1) expect(l.subdivision, `${ex.slug}: shuffle needs eighths`).toBe(2);
      }
      for (const k of ex.keys) {
        const fromSessions = ex.backing.bars.map((spec) => chordSymbol(chordIn({ tonic: k, mode: ex.backing.mode }, spec).chord));
        expect(chordsIn(parseNote(k), ex.backing.bars).map(chordSymbol)).toEqual(fromSessions);
      }
    }
  });

  it('links sessions and exercises both ways', () => {
    for (const ex of LEGATO) {
      for (const slug of ex.sessions) {
        const session = findSession(slug);
        expect(session, `${ex.slug}: session '${slug}'`).toBeDefined();
        expect(session!.legato ?? [], `${slug} should list ${ex.slug}`).toContain(ex.slug);
      }
    }
    for (const session of SESSIONS) {
      for (const slug of session.legato ?? []) {
        expect(findLegato(slug)?.sessions ?? [], `${slug} should suggest ${session.slug}`).toContain(session.slug);
      }
    }
  });
});

describe('legato lines', () => {
  it('stay on a 22-fret neck in every key offered', () => {
    for (const ex of LEGATO) {
      for (const key of ex.keys) {
        for (const level of ex.levels) {
          const p = ex.phrase({ tonic: parseNote(key), level: level.level, direction: level.directions?.[0] ?? 'up', seed: 0 });
          expect(Math.max(...p.notes.map((n) => n.fret)), `${ex.slug} in ${key}, level ${level.level}`).toBeLessThanOrEqual(22);
        }
      }
    }
  });

  it('keep the legato rules, whole bars, the hand frame and their landings at every level, in a sharp and a flat key', () => {
    for (const ex of LEGATO) {
      for (const key of keysToCheck(ex)) {
        const tonic: NoteName = parseNote(key);
        for (const level of ex.levels) {
          // A New lick level writes a different line per seed: check several.
          const seeds = ex.newLick?.includes(level.level) ? [0, 1, 2, 3, 4, 5, 6, 7] : [0];
          for (const [direction, seed] of (level.directions ?? (['up'] as const)).flatMap((d) => seeds.map((s) => [d, s] as const))) {
            const label = `${ex.slug} in ${key}, level ${level.level} ${direction}, seed ${seed}`;
            const p = ex.phrase({ tonic, level: level.level, direction, seed });
            expect(p.notes.length, label).toBeGreaterThan(0);
            expect(legatoFaults(p.notes), label).toEqual([]);
            expect(p.cells % (4 * p.perBeat), label).toBe(0);
            const end = Math.max(...p.notes.map((n) => n.cell + n.cells));
            expect(end, label).toBeLessThanOrEqual(p.cells);
            // A line written over chord changes lands on a tone of the chord it lands on.
            for (const i of p.chords ? (p.targets ?? []) : []) {
              const n = p.notes[i]!;
              const bar = n.cell / (4 * p.perBeat);
              if (!Number.isInteger(bar)) continue;
              const tones = chordNotes(p.chords![bar]!).map(pc);
              expect(tones, `${label}: lands on ${n.name} in bar ${bar + 1}`).toContain(mod(n.midi, 12));
            }
            if (p.frames.length > 0) {
              for (const n of p.notes) {
                const inside = p.frames.some((f) => n.fret === 0 || (n.fret >= f.minFret && n.fret <= f.maxFret));
                expect(inside, `${label}: ${n.string}:${n.fret}`).toBe(true);
              }
            }
          }
        }
      }
    }
  });
});
