import type { APIRoute } from 'astro';
import {active, type Plan, coverage, detail, label, order, pillarName} from '@/data/catalog';
import {getAllBlogPosts} from '@/data/blogs';

export const GET: APIRoute = () => Response.json({
  resources:[{
    name:'Paket Tim AI & Desain',href:'/paket-tim/',logo:'/logo-amc.webp',
    category:'Kalkulator tim',keywords:'b2b paket tim eo event organizer umkm toko online startup dev studio agency kampus bem hima ukm reseller invoice slot'
  },{
    name:'Prompt AI & Agent Skill .md Gratis',href:'/prompts/',logo:'/logo-amc.webp',
    category:'Koleksi AMC',keywords:'prompts skills gemini chatgpt claude coding kreator umkm eo'
  }],
  products:active.map(p=>({
    slug:p.slug, name:p.name, logo:p.logo, href:detail(p), order:order(p), category:pillarName(p),
    plans:(p.plans as Plan[]).map(plan=>[label(p,plan)+(plan.soldOut?' · Stok habis':''),plan.price,coverage(p,plan),plan.regular])
  })),
  posts:getAllBlogPosts().map(p=>({name:p.title,href:'/blogs/'+p.slug+'/',logo:p.serviceLogo,category:p.categoryLabel}))
});
