import { describe, expect, it } from 'vitest';
import sitemap from '../../../public/sitemap.xml?raw';
import { LANGS } from '../i18n';
import { copyShape, emptyStrings } from '../i18n/copyShape';
import { chordIn, findSession, resolveBackingKey } from '../sessions';
import {
  ARPEGGIOS,
  ARPEGGIO_GROUPS,
  arpeggioNeighbours,
  arpeggiosOf,
  findArpeggio,
} from './index';

describe('arpeggio registry', () => {
  it('defines the three curriculum groups in order', () => {
    expect(ARPEGGIO_GROUPS).toEqual(['openTriads', 'neckAndSevenths', 'soloing']);
  });

  it('has unique, English, URL-safe slugs', () => {
    const slugs = ARPEGGIOS.map((a) => a.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const s of slugs) expect(s).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    expect(findArpeggio('nope')).toBeUndefined();
  });

  it('lists the appendix index and every arpeggio in public/sitemap.xml, in order', () => {
    expect(sitemap).toContain('<loc>https://guitarmateur.com/theory/arpeggios</loc>');
    const urls = [
      ...sitemap.matchAll(/<loc>https:\/\/guitarmateur\.com\/theory\/arpeggios\/([^<]+)<\/loc>/g),
    ].map((m) => m[1]);
    expect(urls).toEqual(ARPEGGIOS.map((a) => a.slug));
  });

  it('links neighbours and filters groups cleanly', () => {
    expect(arpeggioNeighbours('nope')).toEqual({});
    for (const group of ARPEGGIO_GROUPS) {
      expect(arpeggiosOf(group)).toEqual(ARPEGGIOS.filter((a) => a.group === group));
    }
    const slugs = ARPEGGIOS.map((a) => a.slug);
    slugs.forEach((slug, i) => {
      expect(arpeggioNeighbours(slug).prev?.slug).toBe(slugs[i - 1]);
      expect(arpeggioNeighbours(slug).next?.slug).toBe(slugs[i + 1]);
    });
  });

  it('validates every arpeggio entry: bilingual copy, valid patterns, backing, and session links', () => {
    for (const arp of ARPEGGIOS) {
      expect(arp.patterns.length).toBeGreaterThan(0);
      for (const p of arp.patterns) {
        expect(p.notes.length + (p.bars?.length ?? 0)).toBeGreaterThan(0);
        expect(p.directions.length).toBeGreaterThan(0);
        expect(p.bpm).toBeGreaterThanOrEqual(40);
        expect(p.bpm).toBeLessThanOrEqual(200);
      }
      expect(arp.backing.bars.length).toBeGreaterThan(0);
      expect(arp.backing.bpm).toBeGreaterThanOrEqual(40);
      expect(arp.backing.bpm).toBeLessThanOrEqual(200);
      for (const keyLabel of [arp.backing.in.tonic, ...(arp.backing.keys ?? [])]) {
        const key = resolveBackingKey(keyLabel, arp.backing.in.mode);
        for (const spec of arp.backing.bars) {
          expect(chordIn(key, spec).symbol).toBeTruthy();
        }
      }

      for (const s of arp.sessions) {
        expect(findSession(s), `suggested session '${s}' not found`).toBeDefined();
      }

      expect(copyShape(arp.copy.vi)).toEqual(copyShape(arp.copy.en));
      for (const lang of LANGS) {
        expect(emptyStrings(arp.copy[lang])).toEqual([]);
        expect(arp.copy[lang].howItWorks.length).toBeGreaterThan(0);
        if (arp.patterns.length > 1) {
          for (const p of arp.patterns) {
            expect(arp.copy[lang].variants?.[p.id], `missing variant '${p.id}'`).toBeTruthy();
          }
        }
      }
    }
  });
});
