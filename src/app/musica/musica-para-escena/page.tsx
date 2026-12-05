import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Music } from 'lucide-react';
import { siteConfig } from '@/lib/data';

/* ------------------------------------------------------------------
 * MATERIALES DE CADA PIEZA
 * Pendiente: el videoId de La diva y el gánster. Sustituye la cadena vacía ('')
 * por el valor real:
 *   image        → ruta de la portada cuadrada, p. ej. '/images/valse-des-bonnes-cover.webp'
 *   videoId      → ID del video de YouTube (lo que va después de "watch?v=")
 *   platformsUrl → enlace de DistroKid HyperFollow
 * Mientras un campo esté vacío, la página muestra un marcador neutro
 * en su lugar (o lo oculta, en el caso del enlace a plataformas).
 * ------------------------------------------------------------------ */
const tracks: Track[] = [
  {
    id: 'valse-des-bonnes',
    title: 'Valse des bonnes',
    image: '/images/valse-des-bonnes-cover.webp',
    videoId: '39vsxbNFZWE',
    platformsUrl:
      'https://distrokid.com/hyperfollow/mauriciodelamaza/valse-des-bonnes-from-les-bonnes-original-stage-production-soundtrack?ref=release',
    description: [
      'Para *Les Bonnes*, de Jean Genet, toda la música nace de una sola nota. En re menor, el do sostenido es la nota que siempre quiere subir a casa, al re, y casi nunca la dejo llegar. Es el juego de las criadas: un ritual que repiten una y otra vez sin terminar de cumplirlo.',
      'La apertura es un vals de salón, la danza de los señores. Las criadas se lo ponen como el vestido de Madame: por fuera suena elegante, por dentro hay algo que no cuadra. Las cuerdas son la casa; el xilófono, pasitos de niñas probándose la ropa de la patrona; unas campanas tubulares suenan lejos, como una iglesia vista desde la ventana. A la mitad, dos clarinetes bajan por la vieja línea del lamento, y un acorde napolitano, ajeno a la tonalidad, abre por un compás la puerta de otro cuarto. Al final, todo se calla y el do sostenido se queda solo, sin resolver.',
    ],
  },
  {
    id: 'ostinato-des-bonnes',
    title: 'Ostinato des bonnes',
    image: '/images/ostinato-des-bonnes-cover.webp',
    videoId: 'AfwshvnIUic',
    platformsUrl:
      'https://distrokid.com/hyperfollow/mauriciodelamaza/ostinato-des-bonnes-from-les-bonnes-original-stage-production-soundtrack?ref=release',
    description: [
      'Para los asesinatos, el vals deja de ser vals. La misma melodía pasa a la viola, el fagot y los oboes, más lenta, en un compás de cuatro donde ya nadie baila. Un piano repite un arpegio parejo, como una caja de música que no se detiene, y el contrabajo oscila entre re y do sostenido en un pulso de tres que nunca coincide del todo con el compás: el vals que ya no está, pero sigue latiendo debajo.',
      'Es la misma música sin disfraz, y por eso resulta tétrica. *Ostinato* significa "obstinado": la obsesión.',
    ],
  },
  {
    id: 'marche-funebre-des-bonnes',
    title: 'Marche funèbre des bonnes',
    image: '/images/marche-funebre-des-bonnes-cover.webp',
    videoId: 'Pwg_ETBcpA8',
    platformsUrl:
      'https://distrokid.com/hyperfollow/mauriciodelamaza/marche-funbre-des-bonnes-from-les-bonnes-original-stage-production-soundtrack?ref=release',
    description: [
      'La tercera transformación es una marcha fúnebre: el ritual, por fin, se cumple. Los acordes caminan con el paso pesado de un cortejo. En la primera mitad, el tambor y la tarola aparecen de vez en cuando, cada vez más cerca; en la segunda, el cortejo ya llegó y marcha completo. La película abre con el vals y cierra con esta marcha: del disfraz al entierro.',
    ],
  },
  {
    id: 'la-diva-y-el-ganster',
    title: 'La diva y el gánster',
    image: '/images/la-diva-y-el-gangster-cover.webp',
    videoId: '', // PENDIENTE: YouTube
    platformsUrl:
      'https://distrokid.com/hyperfollow/mauriciodelamaza/la-diva-y-el-gnster-original-stage-production-soundtrack?ref=release',
    description: [
      'Todos sabemos cómo suena un gánster. El cine nos enseñó que suena a vals: un clarinete y un arpa con nostalgia italiana, la melodía que acompaña a la familia mientras se reparte el poder. Es casi un cliché, y empecé justo ahí, en el cliché.',
      'Pero en *La diva y el gánster*, Xavier Araiza tropicaliza al personaje: su gánster canta *O sole mio* y luego pide banda. La música hace el mismo viaje. El vals de clarinete y arpa se va acercando poco a poco a la banda sinaloense, hasta que entran la tambora y una trompeta chillona. Pero es una banda refinada, más insinuada que estruendosa: muchos no la van a reconocer como banda; la van a sentir. El gánster cambia de acento sin dejar de ser el mismo.',
    ],
  },
];

const TITLE = 'Música para escena';
const SUBTITLE = 'Algunas obras nacen para que otros las habiten.';
const DESCRIPTION =
  'Música original de Mauricio de la Maza-Benignos para las puestas en escena de Xavier Araiza: Les Bonnes, de Jean Genet, y La diva y el gánster.';
const PATH = '/musica/musica-para-escena';
const COVER = tracks.find((t) => t.image)?.image;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: `${siteConfig.url}${PATH}`,
  },
  openGraph: {
    type: 'article',
    url: `${siteConfig.url}${PATH}`,
    siteName: siteConfig.name,
    title: TITLE,
    description: DESCRIPTION,
    ...(COVER && {
      images: [{ url: `${siteConfig.url}${COVER}`, alt: `${TITLE} — Mauricio de la Maza` }],
    }),
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    ...(COVER && { images: [`${siteConfig.url}${COVER}`] }),
  },
};

const intro: string[] = [
  'He compuesto música para cine, y ahí la música acompaña a la imagen. En el teatro es distinto: la música comparte el espacio con cuerpos y voces que están ocurriendo en ese momento. No puede ocupar el lugar de la palabra. Tiene que estar debajo, sostener lo que la escena no dice.',
  'Estas piezas las escribí para las puestas en escena de Xavier Araiza. Después registro las obras en video y monto la imagen a los tiempos de mi música, de modo que cada pieza funciona como un banco de materiales: no entra completa, entra en fragmentos, donde la escena lo pide.',
  'Trabajo de oído y después lo valido contra la teoría. Solo al terminar entiendo lo que hice. Y casi siempre descubro lo mismo: una tensión que no se resuelve. En mis novelas, en mis películas y aquí.',
];

type Track = {
  id: string;
  title: string;
  image: string;
  videoId: string;
  platformsUrl: string;
  /** Párrafos de la nota. Los títulos de obras van entre *asteriscos* para mostrarse en cursiva. */
  description: string[];
};

function renderInline(text: string): ReactNode[] {
  return text.split(/(\*[^*]+\*)/g).map((part, i) =>
    part.startsWith('*') && part.endsWith('*') ? <em key={i}>{part.slice(1, -1)}</em> : part,
  );
}

function PendingBox({ label, className }: { label: string; className: string }) {
  return (
    <div
      className={`flex items-center justify-center border border-dashed border-border bg-muted text-sm text-muted-foreground ${className}`}
    >
      {label}
    </div>
  );
}

export default function MusicaParaEscenaPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MusicPlaylist',
    name: TITLE,
    description: DESCRIPTION,
    ...(COVER && { image: `${siteConfig.url}${COVER}` }),
    author: {
      '@type': 'Person',
      name: 'Mauricio de la Maza-Benignos',
      url: siteConfig.url,
    },
    url: `${siteConfig.url}${PATH}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Encabezado */}
      <section className="bg-background pt-28 md:pt-32 pb-8">
        <div className="container mx-auto px-4">
          <Link
            href="/musica"
            className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-accent transition-colors mb-8"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver a Música
          </Link>

          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-headline text-4xl md:text-6xl font-bold text-foreground text-balance">
              {TITLE}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl font-headline text-xl md:text-2xl italic text-accent text-balance">
              {SUBTITLE}
            </p>
          </div>
        </div>
      </section>

      {/* Texto introductorio */}
      <article className="pb-8 pt-4">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            {intro.map((text, i) => (
              <p
                key={i}
                className="mb-6 text-lg md:text-xl leading-relaxed text-foreground/80 text-pretty"
              >
                {text}
              </p>
            ))}
          </div>
        </div>
      </article>

      {/* Pistas */}
      <section className="pb-24 pt-4">
        <div className="container mx-auto px-4">
          <div className="mx-auto flex max-w-3xl flex-col gap-20">
            {tracks.map((track) => (
              <div key={track.id} className="flex flex-col">
                {track.image ? (
                  <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-xl shadow-2xl">
                    <Image
                      src={track.image}
                      alt={`${track.title} — portada del álbum de Mauricio de la Maza`}
                      fill
                      sizes="(max-width: 768px) 100vw, 448px"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <PendingBox
                    label="Portada pendiente"
                    className="mx-auto aspect-square w-full max-w-md rounded-xl"
                  />
                )}

                <h2 className="mt-6 text-center font-headline text-3xl font-bold text-foreground text-balance">
                  {track.title}
                </h2>

                {track.description.map((paragraph, i) => (
                  <p key={i} className="mt-4 text-lg leading-relaxed text-foreground/80 text-pretty">
                    {renderInline(paragraph)}
                  </p>
                ))}

                {track.videoId ? (
                  <div className="relative mt-6 aspect-video w-full overflow-hidden rounded-xl shadow-xl">
                    <iframe
                      className="absolute inset-0 h-full w-full"
                      src={`https://www.youtube.com/embed/${track.videoId}`}
                      title={track.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <PendingBox label="Video pendiente" className="mt-6 aspect-video w-full rounded-xl" />
                )}

                {track.platformsUrl && (
                  <div className="mt-3 text-center">
                    <Link
                      href={track.platformsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-muted-foreground underline-offset-4 transition-colors hover:text-accent hover:underline"
                    >
                      <Music className="h-3.5 w-3.5" aria-hidden="true" />
                      Escuchar en todas las plataformas
                    </Link>
                  </div>
                )}
              </div>
            ))}

            {/* Volver */}
            <div className="text-center">
              <Link
                href="/musica"
                className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-accent transition-colors"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver a Música
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
