import {readFileSync} from 'node:fs';
import {describe,expect,it} from 'vitest';
import {categories,prompts,skills} from '@/data/prompts';
import {botWA} from '@/data/site';

describe('Koleksi AMC',()=>{
  it('punya slug unik, semua kategori dan prompt siap salin',()=>{
    const library=[...prompts,...skills];
    expect(new Set(library.map(item=>item.slug)).size).toBe(library.length);
    for(const item of library) expect(item.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    expect(Object.keys(categories).map(id=>library.filter(item=>item.category===id).length)).toEqual([4,4,3,4,5]);
    for(const item of prompts) {
      expect(item.text.trim().length).toBeGreaterThan(200);
      expect(item.text).toMatch(/\[[^\]]+\]/);
    }
    expect(JSON.stringify(library)).not.toMatch(/27[ -]?74[ -]?830[ -]?4118/);
  });
  it('memiliki file Markdown lengkap dan kontak AMC saat ini',()=>{
    for(const item of skills){
      expect(item.href).toBe('/skills/'+item.slug+'.md');
      const md=readFileSync('public'+item.href,'utf8');
      expect(md.startsWith('---\nname: '+item.slug+'\n')).toBe(true);
      expect(md).toContain(botWA);
      expect(md).not.toMatch(/27[ -]?74[ -]?830[ -]?4118/);
      expect(md.trim().length).toBeGreaterThan(500);
    }
  });
});
