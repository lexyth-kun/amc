import {describe, expect, it} from 'vitest';
import {packages, services} from '@/data/b2b';
import {TEAM_POSTS} from '@/data/blogs/paket-tim';
import {active} from '@/data/catalog';
import {wa} from '@/data/site';
import {estimate} from '@/utils/team-estimate';
import {formatRupiah as rp} from '@/utils/format';

describe('Paket Tim AMC', () => {
  it('uses the catalog regular prices for every service, preset and budget example', () => {
    const plans = active.flatMap(p => p.plans);
    expect(Object.keys(packages)).toHaveLength(4);
    for (const item of Object.values(services)) {
      expect(plans.find(p => p.sku === item.sku)?.regular).toBe(item.regular);
    }
    const team = TEAM_POSTS.find(p => p.category === 'panduan-amc')!;
    for (const p of Object.values(packages)) {
      const lines = p.items.map(i => ({...i, slots:1}));
      expect(estimate(lines, wa).amount).toBe(rp(p.total));
      expect(team.quickFacts.some(f => f.value.startsWith(rp(p.total)))).toBe(true);
    }
  });

  it('encodes the actual quantities, durations, subtotals and total for CS', () => {
    const lines = [{...services.gemini, slots:2}, {...services.zoom, slots:3}];
    const {amount, href} = estimate(lines, wa);
    expect(amount).toBe(rp(services.gemini.regular * 2 + services.zoom.regular * 3));
    expect(href).toMatch(/^https:\/\/wa\.me\/6285117120101\?text=/);
    const message = new URL(href!).searchParams.get('text')!;
    for (const l of lines) expect(message).toContain(l.name+' ('+l.variant+') × '+l.slots+' slot = '+rp(l.regular*l.slots));
    expect(message).toContain(amount);
  });

  it('never links a blank or invalid order', () => {
    expect(estimate([], wa)).toEqual({amount:'Rp0', href:undefined});
    for (const slots of [NaN, -1, 0, 1.2, Infinity, Number.MAX_SAFE_INTEGER]) {
      expect(estimate([{...services.canva, slots}], wa).href).toBeUndefined();
    }
  });

  it('publishes four articles with local context links and current bot contact', () => {
    expect(TEAM_POSTS).toHaveLength(4);
    for (const p of TEAM_POSTS) {
      expect(p.closingSummary).toContain('+62 819-764-2010');
      const links=p.sections.flatMap(s=>s.links?.map(l=>l.href) ?? []);
      if(p.slug.includes('skill')||p.category==='panduan-amc')expect(links).toContain('/prompts/');
      if(p.category==='panduan-amc')expect(links).toContain('/paket-tim/');
    }
  });
});
