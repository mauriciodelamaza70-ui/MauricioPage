import { loadEssayContent } from '@/lib/load-essay-content';

export type EssayBlock =
  | { type: 'p'; text: { es: string; en: string } }
  | { type: 'h'; text: { es: string; en: string } }
  | {
      type: 'image';
      src: string;
      caption: { es: string; en: string };
    };

type NarrativaContent = {
  narrativaRazonSubtitle: { es: string; en: string };
  narrativaComoSustitutoDeLaRazon: EssayBlock[];
};

/**
 * Ensayo bilingüe "La narrativa como sustituto de la razón" /
 * "Narrative as a Substitute for Reason".
 *
 * El contenido vive en `content/essays/narrativa-como-sustituto-de-la-razon.json`
 * y se carga vía `fs` para no entrar en el grafo de módulos de webpack.
 * Los párrafos es/en están alineados 1:1; las imágenes con sus pies de foto
 * se intercalan en los mismos puntos en ambos idiomas.
 */
const content = loadEssayContent<NarrativaContent>(
  'narrativa-como-sustituto-de-la-razon.json'
);

/** Subtítulo bilingüe del ensayo (se muestra bajo el título del héroe). */
export const narrativaRazonSubtitle = content.narrativaRazonSubtitle;

export const narrativaComoSustitutoDeLaRazon = content.narrativaComoSustitutoDeLaRazon;

/** Título bilingüe del héroe. */
export const narrativaRazonTitle = {
  es: 'La narrativa como sustituto de la razón',
  en: 'Narrative as a Substitute for Reason',
};

/** Lista de referencias (APA), con la única entrada traducible separada por idioma. */
export const narrativaRazonReferences: { es: string[]; en: string[] } = (() => {
  const shared = [
    'Guyon, L., Guez, J., Toupance, B., Heyer, E., & Chaix, R. (2024). Patrilineal segmentary systems provide a peaceful explanation for the post-Neolithic Y-chromosome bottleneck. Nature Communications, 15, 3243. https://doi.org/10.1038/s41467-024-47618-5',
    'International Committee of Medical Journal Editors. (n.d.). Recommendations for the conduct, reporting, editing, and publication of scholarly work in medical journals. https://www.icmje.org/recommendations/',
    'Karmin, M., Saag, L., Vicente, M., et al. (2015). A recent bottleneck of Y chromosome diversity coincides with a global change in culture. Genome Research, 25(4), 459–466. https://doi.org/10.1101/gr.186684.114',
    'Locke, J. (1690). Two treatises of government. Awnsham Churchill.',
    'Mill, J. S. (1859). On liberty. John W. Parker and Son.',
    'Mozi. (2010). The Mozi: A complete translation (I. Johnston, Trans.). The Chinese University Press.',
    'Nash, J. F. (1950). Equilibrium points in n-person games. Proceedings of the National Academy of Sciences, 36(1), 48–49. https://doi.org/10.1073/pnas.36.1.48',
    'Nozick, R. (1974). Anarchy, state, and utopia. Basic Books.',
    'Rawls, J. (1971). A theory of justice. Belknap Press of Harvard University Press.',
    'Zeng, T. C., Aw, A. J., & Feldman, M. W. (2018). Cultural hitchhiking and competition between patrilineal kin groups explain the post-Neolithic Y-chromosome bottleneck. Nature Communications, 9, 2077. https://doi.org/10.1038/s41467-018-04375-6',
  ];
  return {
    es: [
      'Code de la propriété intellectuelle [Código de la propiedad intelectual], art. L121-1 (Francia).',
      ...shared,
    ],
    en: [
      'Code de la propriété intellectuelle [Intellectual Property Code], art. L121-1 (Fr.).',
      ...shared,
    ],
  };
})();
