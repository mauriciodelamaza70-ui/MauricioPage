import { postsMeta } from '@/lib/data/posts-meta';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export type ConfiniumCard = {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  href: string;
  image?: { url: string; hint?: string };
  imageFit?: 'cover' | 'contain';
};

const RECIENTES_URL = 'https://confinium.mauriciodelamazabenignos.com/api/recientes';

// Deben coincidir con `images.remotePatterns` en next.config.ts.
const ALLOWED_IMAGE_HOSTS = new Set([
  'confinium.mauriciodelamazabenignos.com',
  'www.mauriciodelamazabenignos.com',
]);

function httpsUrl(value: unknown): URL | null {
  if (typeof value !== 'string') return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url : null;
  } catch {
    return null;
  }
}

function text(value: unknown): string | null {
  return typeof value === 'string' && value.trim() ? value.trim() : null;
}

function toCard(raw: unknown): ConfiniumCard | null {
  if (!raw || typeof raw !== 'object') return null;
  const item = raw as Record<string, unknown>;
  const title = text(item.titulo);
  const date = text(item.fechaTexto) ?? text(item.fecha);
  const excerpt = text(item.resumen) ?? '';
  const href = httpsUrl(item.url);
  if (!title || !date || !href) return null;

  const imageUrl = httpsUrl(item.imagen);
  return {
    id: href.toString(),
    title,
    date,
    excerpt,
    href: href.toString(),
    image: imageUrl && ALLOWED_IMAGE_HOSTS.has(imageUrl.hostname) ? { url: imageUrl.toString() } : undefined,
  };
}

function fallbackCards(): ConfiniumCard[] {
  return postsMeta.slice(0, 3).map((post) => {
    const postImage = PlaceHolderImages.find((p) => p.id === post.imageId);
    return {
      id: post.id,
      title: post.title,
      date: post.date,
      excerpt: post.excerpt,
      href: `/revista/${post.slug}`,
      image: postImage ? { url: postImage.imageUrl, hint: postImage.imageHint } : undefined,
      imageFit: post.imageFit,
    };
  });
}

export async function getConfiniumRecientes(): Promise<ConfiniumCard[]> {
  try {
    const res = await fetch(RECIENTES_URL, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data: unknown = await res.json();
    const articulos = (data as { articulos?: unknown })?.articulos;
    if (!Array.isArray(articulos)) throw new Error('Respuesta sin "articulos"');
    const cards = articulos.map(toCard).filter((c): c is ConfiniumCard => c !== null).slice(0, 3);
    if (cards.length === 0) throw new Error('Sin artículos válidos');
    return cards;
  } catch (error) {
    console.error('[confinium] No se pudieron obtener los artículos recientes:', error);
    return fallbackCards();
  }
}
