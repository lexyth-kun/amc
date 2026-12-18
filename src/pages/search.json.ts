import type { APIRoute } from 'astro';
import {active, coverage, detail, label, order, pillarName} from '@/data/catalog';
import {getAllBlogPosts} from '@/data/blogs';

export const GET: APIRoute = () => Response.json({
  resources:[{
    name:'Prompt AI & Agent Skill .md Gratis',href:'/prompts/',logo:'/logo-amc.webp',
    category:'Koleksi AMC',keywords:'prompts skills gemini chatgpt claude coding kreator umkm eo'
  }],
  products:active.map(p=>({
    slug:p.slug, name:p.name, logo:p.logo, href:detail(p), order:order(p), category:pillarName(p),
    plans:p.plans.map(plan=>[label(p,plan),plan.price,coverage(p,plan),plan.regular])
  })),
  posts:getAllBlogPosts().map(p=>({name:p.title,href:'/blogs/'+p.slug+'/',logo:p.serviceLogo,category:p.categoryLabel}))
});
