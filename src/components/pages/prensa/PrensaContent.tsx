'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ChevronDown, Download } from 'lucide-react';
import { pressArticles } from '@/lib/data';
import type { PressArticle } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import FeaturedLeadCard from './FeaturedLeadCard';

type Filter = 'todos' | 'cine' | 'conservacion';

const TABS: { id: Filter; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'cine', label: 'Cine' },
  { id: 'conservacion', label: 'Conservación y ciencia' },
];

const INITIAL_VISIBLE = 10;
const STEP = 8;

function matchesFilter(article: PressArticle, filter: Filter): boolean {
  if (filter === 'todos') return true;
  const categorias = [article.categoria, ...(article.categoriasSecundarias ?? [])];
  if (filter === 'cine') return categorias.includes('Cine');
  return categorias.includes('Conservación') || categorias.includes('Trayectoria');
}

const byYearDesc = (a: PressArticle, b: PressArticle) =>
  (b.anio ?? -Infinity) - (a.anio ?? -Infinity);

const byPrincipalThenYear = (a: PressArticle, b: PressArticle) =>
  Number(b.principal ?? false) - Number(a.principal ?? false) || byYearDesc(a, b);

export default function PrensaContent() {
  const [filter, setFilter] = useState<Filter>('todos');
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);
  const [ccExpanded, setCcExpanded] = useState(false);

  const featured = useMemo(
    () => pressArticles.filter((a) => a.destacado).sort(byPrincipalThenYear),
    []
  );

  const cuatroCienegas = useMemo(
    () => pressArticles.filter((a) => a.cuatroCienegas).sort(byYearDesc),
    []
  );

  const ccYears = useMemo(() => {
    const years = Array.from(
      new Set(cuatroCienegas.map((a) => a.anio).filter((y): y is number => y != null))
    );
    return years.sort((a, b) => a - b);
  }, [cuatroCienegas]);

  const archive = useMemo(
    () =>
      pressArticles
        .filter((a) => !a.destacado)
        .filter((a) => matchesFilter(a, filter))
        .sort(byYearDesc),
    [filter]
  );

  const visibleArchive = archive.slice(0, visibleCount);
  const showCuatroCienegas = filter === 'todos' || filter === 'conservacion';

  const handleFilter = (next: Filter) => {
    setFilter(next);
    setVisibleCount(INITIAL_VISIBLE);
  };

  return (
    <div className="space-y-20">
      {/* Destacados */}
      <section>
        <h2 className="font-headline text-3xl md:text-4xl font-bold mb-8">Destacados</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((article) => {
            if (article.principal) {
              return <FeaturedLeadCard key={article.url} article={article} />;
            }

            const inner = (
              <>
                <div
                  className={`relative aspect-[16/10] w-full overflow-hidden ${
                    article.esPortada ? 'bg-background' : ''
                  }`}
                >
                  {article.imagen && (
                    <Image
                      src={article.imagen}
                      alt={`${article.fuente} — ${article.titulo}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className={`transition-transform duration-500 group-hover:scale-105 ${
                        article.esPortada ? 'object-contain' : 'object-cover'
                      }`}
                    />
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-accent text-xs tracking-[0.2em] uppercase font-medium">
                    {article.fuente}
                  </span>
                  <h3 className="font-headline text-xl font-bold mt-2 leading-snug text-pretty">
                    {article.titulo}
                  </h3>
                  {article.descripcion && (
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground line-clamp-3">
                      {article.descripcion}
                    </p>
                  )}
                  {article.pdfLocal ? (
                    <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
                      <a
                        href={article.pdfLocal}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
                      >
                        Leer en línea
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                      <a
                        href={article.pdfLocal}
                        download
                        className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-accent/60 hover:text-accent"
                      >
                        Descargar PDF
                        <Download className="h-4 w-4" />
                      </a>
                      <span className="ml-auto text-muted-foreground text-sm">{article.anio}</span>
                    </div>
                  ) : (
                    <div className="mt-auto flex items-center justify-between pt-6">
                      <span className="text-muted-foreground text-sm">{article.anio}</span>
                      <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-accent" />
                    </div>
                  )}
                </div>
              </>
            );

            const cardClass =
              'group flex flex-col overflow-hidden rounded-lg bg-secondary border border-border transition-colors text-left hover:border-accent/60';

            if (article.pdfLocal) {
              return (
                <div key={article.url} className={cardClass}>
                  {inner}
                </div>
              );
            }

            if (article.rutaInterna) {
              return (
                <Link key={article.url} href={article.rutaInterna} className={cardClass}>
                  {inner}
                </Link>
              );
            }

            return (
              <a
                key={article.url}
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cardClass}
              >
                {inner}
              </a>
            );
          })}
        </div>
      </section>

      {/* Filtro de pestañas */}
      <section>
        <div className="flex flex-wrap gap-3" role="tablist" aria-label="Filtrar prensa por categoría">
          {TABS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active}
                onClick={() => handleFilter(tab.id)}
                className={cn(
                  'rounded-full px-5 py-2 text-sm font-medium transition-colors',
                  active
                    ? 'bg-accent text-accent-foreground'
                    : 'border border-border text-muted-foreground hover:text-foreground hover:border-accent/60'
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Bloque Cuatro Ciénegas */}
        {showCuatroCienegas && (
          <div className="mt-10 rounded-lg border border-accent/40 bg-accent/5 p-6 md:p-8">
            <h3 className="font-headline text-2xl md:text-3xl font-bold">
              Cuatro Ciénegas — cronología 2018-2023
            </h3>
            <p className="text-muted-foreground mt-2 max-w-2xl leading-relaxed">
              Cobertura de la lucha por el agua y la conservación del humedal de Cuatro Ciénegas,
              Coahuila, a lo largo de seis años.
            </p>

            {/* Línea de tiempo */}
            <div className="relative mt-10 mb-4">
              <div className="absolute left-0 right-0 top-[7px] h-px bg-accent/30" aria-hidden="true" />
              <ol className="relative flex justify-between">
                {ccYears.map((year) => (
                  <li key={year} className="flex flex-col items-center gap-3">
                    <span className="h-3.5 w-3.5 rounded-full bg-accent ring-4 ring-background" />
                    <span className="text-sm font-medium text-foreground">{year}</span>
                  </li>
                ))}
              </ol>
            </div>

            <button
              onClick={() => setCcExpanded((v) => !v)}
              aria-expanded={ccExpanded}
              className="mt-6 inline-flex items-center gap-1 text-accent text-sm font-medium hover:underline underline-offset-4"
            >
              {ccExpanded
                ? 'Ocultar artículos'
                : `Ver los ${cuatroCienegas.length} artículos completos`}
              <ChevronDown
                className={cn('h-4 w-4 transition-transform', ccExpanded && 'rotate-180')}
              />
            </button>

            {ccExpanded && (
              <ul className="mt-6 space-y-3 border-t border-accent/20 pt-6">
                {cuatroCienegas.map((article) => (
                  <li key={article.url}>
                    <a
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-baseline justify-between gap-4"
                    >
                      <span className="flex-1 leading-snug">
                        <span className="text-accent text-xs tracking-wider uppercase mr-2">
                          {article.fuente}
                        </span>
                        <span className="text-foreground group-hover:text-accent transition-colors">
                          {article.titulo}
                        </span>
                      </span>
                      <span className="text-muted-foreground text-sm shrink-0">{article.anio}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </section>

      {/* Archivo completo */}
      <section>
        <h2 className="font-headline text-3xl md:text-4xl font-bold mb-8">Archivo</h2>
        {visibleArchive.length === 0 ? (
          <p className="text-muted-foreground">No hay artículos en esta categoría.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {visibleArchive.map((article) => {
              const cardClass = cn(
                'group flex items-start justify-between gap-4 rounded-lg bg-card border border-border p-5 transition-colors hover:border-accent/60',
                article.ancla && 'scroll-mt-28'
              );
              const anchorId = article.ancla;
              const cardInner = (
                <>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-accent text-xs tracking-[0.2em] uppercase font-medium">
                        {article.fuente}
                      </span>
                      <span className="text-muted-foreground/60 text-xs">·</span>
                      <span className="text-muted-foreground text-xs">{article.tipo}</span>
                    </div>
                    <h3 className="font-headline text-lg font-semibold mt-1.5 leading-snug text-pretty group-hover:text-accent transition-colors">
                      {article.titulo}
                    </h3>
                    {article.anio != null && (
                      <span className="text-muted-foreground text-sm mt-2 inline-block">
                        {article.anio}
                      </span>
                    )}
                  </div>
                  <ArrowUpRight className="h-4 w-4 mt-1 text-muted-foreground transition-colors group-hover:text-accent shrink-0" />
                </>
              );

              return article.rutaInterna ? (
                <Link key={article.url} id={anchorId} href={article.rutaInterna} className={cardClass}>
                  {cardInner}
                </Link>
              ) : (
                <a
                  key={article.url}
                  id={anchorId}
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cardClass}
                >
                  {cardInner}
                </a>
              );
            })}
          </div>
        )}

        {visibleCount < archive.length && (
          <div className="mt-10 flex justify-center">
            <Button
              variant="outline"
              size="lg"
              onClick={() => setVisibleCount((c) => c + STEP)}
            >
              Cargar más
            </Button>
          </div>
        )}
      </section>
    </div>
  );
}
