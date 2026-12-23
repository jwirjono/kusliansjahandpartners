import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { title, summary, cover, alt } from './feature';

export const metadata = { title: 'Article | Kusliansjah and Partners', description: summary };

export default function Articles() {
  return (
    <section lang="id" className="mx-auto max-w-7xl px-6 pt-36 pb-28 md:px-12">
      <h1 className="mb-10 border-b border-slate-200 pb-7 text-5xl font-bold italic tracking-tighter md:text-7xl">
        ARTICLE<span className="text-primary">.</span>
      </h1>
      <Link href="/article/fasad-pasif" className="group grid items-center gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
        <div className="overflow-hidden">
          <Image src={cover} alt={alt} className="aspect-[3/2] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        </div>
        <div>
          <p className="text-xs font-bold tracking-[0.22em] text-primary">ARSITEKTUR TROPIS</p>
          <h2 className="mt-5 text-4xl font-bold tracking-tight text-balance md:text-5xl">{title}</h2>
          <p className="my-6 text-lg leading-relaxed text-slate-600">{summary}</p>
          <span className="inline-flex items-center gap-3 border-b border-primary pb-2 text-xs font-bold tracking-widest text-primary">
            BACA ARTIKEL <ArrowUpRight size={18} />
          </span>
        </div>
      </Link>
    </section>
  );
}
