import Image from 'next/image';
import {
  narrativaComoSustitutoDeLaRazon,
  narrativaRazonReferences,
  narrativaRazonSubtitle,
  narrativaRazonTitle,
} from '@/lib/narrativa-como-sustituto-de-la-razon';
import { LangArticle, type Lang } from '@/components/pages/lang-article';
import { AcademicBlock } from '@/components/pages/revista/AcademicBlock';
import { IssueLine, MoreEssaysLink } from '@/components/pages/revista/IssueLine';
import { postsMeta } from '@/lib/data/posts-meta';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { AcademicFields } from '@/lib/types';

const AUTHOR = 'Mauricio de la Maza-Benignos';
const POST = postsMeta.find((post) => post.slug === 'narrativa-como-sustituto-de-la-razon');
const HERO_IMAGE = PlaceHolderImages.find((p) => p.id === (POST?.heroImageId ?? POST?.imageId));

const LABELS = {
  es: { by: 'Por', date: POST?.date ?? '', references: 'Referencias' },
  en: { by: 'By', date: 'August 11, 2026', references: 'References' },
} as const;

const URL_PATTERN = /(https?:\/\/\S+)/;

function Hero({ lang }: { lang: Lang }) {
  const t = LABELS[lang];
  return (
    <section className="relative h-[50vh] min-h-[400px] w-full text-white">
      {HERO_IMAGE && (
        <Image
          src={HERO_IMAGE.imageUrl}
          alt={narrativaRazonTitle[lang]}
          fill
          className="object-cover"
          priority
          data-ai-hint={HERO_IMAGE.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center p-4">
        <h1 className="font-headline text-4xl md:text-6xl font-bold max-w-4xl">
          {narrativaRazonTitle[lang]}
        </h1>
        <p className="mt-4 text-lg text-gray-300">
          {t.by}: {POST?.author ?? AUTHOR} / {t.date}
        </p>
        {POST?.volume && POST.article && <IssueLine volume={POST.volume} article={POST.article} />}
      </div>
    </section>
  );
}

function Reference({ text }: { text: string }) {
  return (
    <li className="pl-8 -indent-8 break-words font-serif text-base leading-relaxed text-foreground/80">
      {text.split(URL_PATTERN).map((part, i) =>
        URL_PATTERN.test(part) ? (
          <a
            key={i}
            href={part}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 hover:text-foreground"
          >
            {part}
          </a>
        ) : (
          part
        ),
      )}
    </li>
  );
}

function NarrativaBody({ lang, academic }: { lang: Lang; academic?: AcademicFields }) {
  return (
    <>
      {/* Subtítulo del ensayo */}
      <p className="mt-10 text-center font-serif text-xl italic text-muted-foreground text-balance">
        {narrativaRazonSubtitle[lang]}
      </p>

      <AcademicBlock data={academic} lang={lang} />

      {/* Cuerpo del ensayo */}
      <article className="mt-10 space-y-6">
        {narrativaComoSustitutoDeLaRazon.map((block, i) => {
          if (block.type === 'image') {
            return (
              <figure key={i} className="my-12">
                <Image
                  src={block.src}
                  alt={block.caption[lang]}
                  width={1600}
                  height={1200}
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="h-auto w-full rounded-lg bg-secondary"
                />
                <figcaption className="mt-3 text-sm italic text-muted-foreground">
                  {block.caption[lang]}
                </figcaption>
              </figure>
            );
          }

          if (block.type === 'h') {
            return (
              <h2
                key={i}
                className="pt-8 font-headline text-2xl font-bold text-foreground md:text-3xl text-balance"
              >
                {block.text[lang]}
              </h2>
            );
          }

          return (
            <p
              key={i}
              className="font-serif text-lg leading-relaxed text-foreground/80 text-pretty"
            >
              {block.text[lang]}
            </p>
          );
        })}

        <section aria-labelledby={`references-${lang}`} className="flex flex-col gap-6">
          <h2
            id={`references-${lang}`}
            className="pt-8 font-headline text-2xl font-bold text-foreground md:text-3xl text-balance"
          >
            {LABELS[lang].references}
          </h2>
          <ul className="flex flex-col gap-3">
            {narrativaRazonReferences[lang].map((ref) => (
              <Reference key={ref} text={ref} />
            ))}
          </ul>
        </section>

        <p className="pt-6 font-serif text-lg font-bold text-foreground">
          Mauricio de la Maza-Benignos
        </p>
      </article>
    </>
  );
}

function Body({ lang, academic }: { lang: Lang; academic?: AcademicFields }) {
  return (
    <div className="container mx-auto px-4">
      <div className="max-w-3xl mx-auto">
        <NarrativaBody lang={lang} academic={academic} />
      </div>
      <MoreEssaysLink lang={lang} />
    </div>
  );
}

/** Renderiza su propio héroe para que el título cambie con el selector de idioma. */
export default function NarrativaRazonEssay({ academic }: { academic?: AcademicFields }) {
  return (
    <LangArticle
      beforeEs={<Hero lang="es" />}
      beforeEn={<Hero lang="en" />}
      toggleWrapperClassName="flex justify-center px-4 pt-24"
      es={<Body lang="es" academic={academic} />}
      en={<Body lang="en" academic={academic} />}
    />
  );
}
