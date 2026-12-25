import { teamDiscovery } from '@/data/b2b';
import { prompts, skills } from '@/data/prompts';
import { active, coverage, detail, label, type Plan } from '@/data/catalog';
import { guides } from '@/data/guides';
import { productFaq } from '@/data/product-faq';
import { getAllBlogPosts } from '@/data/blogs';
import { site, shop, contacts, bot, botWA, terms, refund, faq, catalogUpdated } from '@/data/site';
import { formatRupiah as rp } from './format';

export function discovery(full:boolean) {
  const products = active.map(p=>[
    '- ['+p.name+']('+site+detail(p)+') mulai '+rp(p.plans[0].price),
    ...(full?(p.plans as Plan[]).map(v=>'  - '+label(p,v)+' · '+rp(v.price)+' · '+coverage(p,v)+(v.soldOut?' · Stok habis':'')):[]),
    ...(full&&guides[p.slug]?['  '+guides[p.slug].about,...productFaq(p,guides[p.slug]).map(([q,a])=>'  '+q+' '+a)]:[])
  ].join('\n'));
  const posts = getAllBlogPosts().map(p=>[
    '- ['+p.title+']('+site+'/blogs/'+p.slug+'/) '+p.metaDescription,
    ...(full?[p.quickAnswer,...p.faqs.map(f=>f.q+' '+f.a)]:[])
  ].join('\n'));
  return new Response([
    '# Al Muthi Creative (AMC)',
    'Aplikasi premium dan AI, top up game, dan layanan sosmed. Bayar dengan QRIS 24 jam. Garansi mengikuti varian. Promo berkala dibagikan melalui Bot Telegram @AMC_Bluebot dan Channel @infoamc0.',
    'Alamat utama almuthi.id. Sebelum 25 Desember 2026 toko ini memakai amc.web.id. Pemilik Adrian Ali Muthi. Harga diperiksa '+catalogUpdated+'.',
    '## Kanal resmi',site+'/',shop,terms,refund,bot,'Bot WhatsApp '+botWA,
    ...contacts.map(([name,tag,url])=>name+' '+tag+' '+url),
    ...['harga/','produk/','kategori/','flash-sale/','cara-order/','faq/','about/','kontak/','blogs/','blogs/rss.xml','llms-full.txt'].map(path=>site+'/'+path),
    ...teamDiscovery(full),
    '## Prompt AI & Agent Skill .md Gratis',site+'/prompts/',
    ...skills.map(s=>'- ['+s.title+']('+site+s.href+') '+s.summary),
    ...(full?prompts.map(p=>'- ['+p.title+']('+site+'/prompts/#'+p.slug+') '+p.summary):[]),
    '## Produk aktif',...products,'## FAQ',...faq.map(pair=>pair.join(' ')),'## Artikel',...posts
  ].join('\n\n')+'\n',{headers:{'Content-Type':'text/plain; charset=utf-8'}});
}
