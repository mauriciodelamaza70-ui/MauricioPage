import { ArrowUpRight } from 'lucide-react';
import type { PressArticle, PressCategory } from '@/lib/types';

const CATEGORY_LABELS: Record<PressCategory, string> = {
  Cine: 'Cine',
  Conservación: 'Conservación y ciencia',
  Trayectoria: 'Conservación y ciencia',
};

function formatFecha(iso: string) {
  return new Intl.DateTimeFormat('es-MX', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${iso}T00:00:00Z`));
}

export default function FeaturedLeadCard({ article }: { article: PressArticle }) {
  const labels = Array.from(
    new Set(
      [article.categoria, ...(article.categoriasSecundarias ?? [])].map((c) => CATEGORY_LABELS[c])
    )
  );

  return (
    <a
      href={article.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col overflow-hidden rounded-lg bg-secondary border border-border transition-colors hover:border-accent/60 sm:col-span-2 lg:col-span-3 lg:flex-row"
    >
      {article.cita && (
        <div className="flex flex-col justify-between gap-6 border-b border-border bg-background p-6 md:p-8 lg:w-2/5 lg:border-b-0 lg:border-r">
          <span className="text-muted-foreground text-xs tracking-[0.2em] uppercase font-medium">
            {article.tipo}
          </span>
          <blockquote lang="en" className="font-headline text-xl md:text-2xl leading-snug text-pretty">
            <span className="text-accent" aria-hidden="true">
              {'“'}
            </span>
            {article.cita}
            <span className="text-accent" aria-hidden="true">
              {'”'}
            </span>
          </blockquote>
          <span className="text-muted-foreground text-sm">Mauricio De la Maza-Benignos</span>
        </div>
      )}

      <div className="flex flex-1 flex-col p-6 md:p-8">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="text-accent text-xs tracking-[0.2em] uppercase font-medium">
            {article.fuente}
          </span>
          {article.fecha && (
            <>
              <span className="text-muted-foreground/60 text-xs" aria-hidden="true">
                ·
              </span>
              <time dateTime={article.fecha} className="text-muted-foreground text-xs">
                {formatFecha(article.fecha)}
              </time>
            </>
          )}
        </div>

        <h3
          lang="en"
          className="font-headline text-2xl md:text-3xl font-bold mt-3 leading-tight text-balance"
        >
          {article.titulo}
        </h3>

        {article.autor && (
          <p className="mt-2 text-sm text-muted-foreground">Por {article.autor}</p>
        )}

        {article.descripcion && (
          <p className="mt-4 max-w-2xl text-sm md:text-base leading-relaxed text-muted-foreground">
            {article.descripcion}
          </p>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
          {labels.map((label) => (
            <span
              key={label}
              className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
            >
              {label}
            </span>
          ))}
          <span className="ml-auto inline-flex items-center gap-1.5 text-sm font-medium text-accent">
            Leer entrevista
            <span className="sr-only"> en {article.fuente} (se abre en una pestaña nueva)</span>
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </a>
  );
}
