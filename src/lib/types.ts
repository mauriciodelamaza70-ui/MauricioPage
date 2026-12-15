export type NavLink = {
  href: string;
  label: string;
};

export type SocialLink = {
  name: string;
  href: string;
  icon: React.ElementType;
};

export type Service = {
  title: string;
  imageId: string;
  summary: string;
  details: {
    title: string;
    description: string;
    items: string[];
  }[];
};

export type ProductionLogo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  url?: string;
};

export type BookCategory = {
  slug: string;
  title: string;
  coverImage: string;
  href: string;
  /** Descripción corta opcional mostrada en la tarjeta. */
  description?: string;
  /** Icono opcional (componente lucide-react) mostrado en la tarjeta. */
  icon?: React.ElementType;
};

export type Project = {
  id: string;
  title: string;
  imageId: string;
  category: string;
};

export type Post = {
  id: string;
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  imageId: string;
  /** Imagen del hero del artículo; si no se define, se usa imageId. */
  heroImageId?: string;
  /** 'contain' muestra la imagen completa (sin recorte) en las tarjetas del índice. */
  imageFit?: 'cover' | 'contain';
  /** Autor mostrado en el byline; si no se define, se usa "De la Maza Team". */
  author?: string;
  category: 'Artículos' | 'Colaboradores' | 'Entrevistas' | 'Noticias';
  /** Campos académicos opcionales. Si hay `doi`, se muestra el bloque académico y los metadatos de Google Scholar. */
  doi?: string;
  zenodoUrl?: string;
  pdfUrl?: string;
  /** Copia del PDF alojada en el sitio (ruta bajo /pdf/); Google Scholar no indexa Zenodo. */
  localPdfUrl?: string;
  abstractEs?: string;
  abstractEn?: string;
  keywordsEs?: string[];
  keywordsEn?: string[];
  license?: { name: string; url: string };
  /** Referencia en formato "Cómo citar". */
  citation?: string;
  /** Referencia "Cite as" en inglés; si se define, `citation` se muestra solo en español. */
  citationEn?: string;
  /** Línea opcional de historial editorial, mostrada bajo la cita. */
  history?: { es: string; en: string };
  /** Título completo para `citation_title`; si no se define, se usa `title`. */
  citationTitle?: string;
  /** Numeración de Confinium (publicación continua; Vol. 1 = 2026). */
  volume?: number;
  article?: number;
  /** Identificador del artículo dentro del volumen, p. ej. "e12" (citation_firstpage). */
  elocationId?: string;
};

export type AcademicFields = Pick<
  Post,
  | 'doi'
  | 'zenodoUrl'
  | 'pdfUrl'
  | 'localPdfUrl'
  | 'abstractEs'
  | 'abstractEn'
  | 'keywordsEs'
  | 'keywordsEn'
  | 'license'
  | 'citation'
  | 'citationEn'
  | 'history'
  | 'citationTitle'
>;

/** Metadata de un post sin el HTML pesado de `content`. Se usa en listados (revista, home). */
export type PostMeta = Omit<Post, 'content'>;

export type GalleryImage = {
  id: string;
  title: string;
  category: 'Naturaleza' | 'Proyectos' | 'Eventos' | 'Behind the Scenes' | 'Paisajes';
  imageId: string;
};

export type Video = {
  id: string;
  title: string;
  type: 'Mediometraje' | 'Cortometraje';
  youtubeId: string;
  thumbnailId: string;
  anchorId?: string;
  year?: number;
  duration?: string;
  credits?: { es: string; en: string };
  description?: { es: string; en: string };
};

export type Achievement = {
  year: number;
  title: string;
  organization: string;
};

export type TimelineEvent = {
  year: string;
  description: string;
  linkText?: string;
  href?: string;
  };

export type Collaborator = {
  name: string;
  title: string;
  bio: string;
  image: string | null;
};

export type MusicCategory = {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt?: string;
  href: string;
  objectPosition?: string;
};

export type Movie = {
  id: string;
  title: string;
  year: string;
  genre: string;
  format: string;
  synopsis: string;
  awards: string;
  streaming: string;
  website: string;
  imdb: string;
  poster: string;
  subtitle?: string;
};

export type FilmCredit = { roleEs: string; roleEn: string; value: string };

export type Film = Movie & {
  slug: string;
  footerName: string;
  titleEn?: string;
  genreEn?: string;
  formatEn?: string;
  synopsisEn?: string;
  synopsisSignature?: string;
  credits?: FilmCredit[];
  festivalsHeadingEs?: string;
  festivalsHeadingEn?: string;
  festivalsEs?: string[];
  festivalsEn?: string[];
  noteEs?: string;
  noteEn?: string;
  yearNoteEs?: string;
  yearNoteEn?: string;
  youtubeId?: string;
  review?: { href: string; labelEs: string; labelEn: string };
  reviewsIntroEs?: string;
  reviewsIntroEn?: string;
  reviews?: { quote: string; source: string }[];
};

export type PressCategory = 'Cine' | 'Conservación' | 'Trayectoria';

export type PressArticle = {
  fuente: string;
  titulo: string;
  tipo: string;
  categoria: PressCategory;
  /** Categorías adicionales: la pieza también aparece al filtrar por ellas. */
  categoriasSecundarias?: PressCategory[];
  anio: number | null;
  /** Fecha completa de publicación en formato ISO (AAAA-MM-DD), cuando se conoce. */
  fecha?: string;
  /** Autor o entrevistador de la pieza. */
  autor?: string;
  /** Publicación destacada principal: se muestra primero y a todo lo ancho dentro de «Destacados». */
  principal?: boolean;
  /** Cita breve tomada textualmente de la publicación original, para la tarjeta principal. */
  cita?: string;
  url: string;
  /** Marca las 3 piezas destacadas fijas que se muestran en la parte superior. */
  destacado?: boolean;
  /** Imagen/thumbnail para las piezas destacadas. */
  imagen?: string;
  /** Descripción documental breve, se muestra bajo el título en las tarjetas destacadas (acotada a 3 líneas). */
  descripcion?: string;
  /** La imagen es una portada de revista vertical: se muestra completa sin recortar. */
  esPortada?: boolean;
  /** Galería de páginas (portada + interiores) que se despliega al hacer clic en la tarjeta destacada. */
  galeria?: string[];
  /** id HTML de la tarjeta, para enlazar directamente a ella con /prensa#ancla. */
  ancla?: string;
  /** Pertenece a la cronología de Cuatro Ciénegas (2018-2023). */
  cuatroCienegas?: boolean;
  /** Si existe, la tarjeta navega a esta ruta interna en vez de al enlace externo. */
  rutaInterna?: string;
  /** Ruta local a un PDF alojado en el sitio. Si existe, la tarjeta muestra acciones "Leer en línea" y "Descargar PDF" en vez de un enlace externo. */
  pdfLocal?: string;
};
