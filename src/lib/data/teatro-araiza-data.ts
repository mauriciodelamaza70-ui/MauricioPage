import type { Film } from '@/lib/types';

export const TEATRO_ARAIZA_PLAYLIST_ID = 'PLnoMLJtKS2s43b5oliIzb4Rc9ZPCXJFZG';

const blank = { awards: '', streaming: '', website: '', imdb: '', poster: '', format: '' };

const cinematicDirection = {
  roleEs: 'Dirección cinematográfica y montaje',
  roleEn: 'Film direction and editing',
  value: 'Mauricio de la Maza-Benignos',
};

export const teatroAraiza: Film[] = [
  {
    ...blank,
    id: 'las-sirvientas-2026',
    slug: 'las-sirvientas',
    footerName: 'Las sirvientas',
    title: 'Las sirvientas',
    titleEn: 'The Maids',
    year: '2026',
    genre: 'Teatro en formato de cine',
    genreEn: 'Theater in film format',
    poster: '/images/las-sirvientas-poster.png',
    // TODO(las-sirvientas): confirmar año y créditos.
    synopsis: `En 1933, en Le Mans, Francia, las hermanas Christine y Léa Papin, empleadas domésticas, asesinaron a la señora de la casa y a su hija. El crimen, cometido con sadismo, tuvo resonancia periodística y colectiva como síntoma de una sociedad cuyas clases patronales someten a las empleadas del hogar, y a trabajadores de otros sectores, a formas de explotación, humillación y racismo.

El escandaloso acontecimiento puso en el debate público la violencia y las pulsiones inconscientes de las hermanas Papin.

Criminalistas, abogados, psicólogos, psiquiatras, sociólogos, filósofos y escritores estudiaron el caso, entre ellos el psicoanalista Jacques Lacan y la filósofa existencialista Simone de Beauvoir. Jean-Paul Sartre, por su parte, escribió un extenso ensayo sobre la obra de Genet, *San Genet, comediante y mártir*, donde analiza el sentido de *Las sirvientas*.

Poeta del teatro, Genet reconstruye artísticamente el asesinato de Le Mans. Acentúa el imaginario perverso de las sirvientas y la posibilidad, siempre latente, de la rebelión y del distanciamiento de la fascinación por el poder patronal: la desobediencia, los juegos secretos de representación y la rebeldía, incluso en la situación límite entre la inercia cotidiana, el asesinato y la muerte propia como urgente salida existencial.

El dramaturgo explora teatralmente el juego de espejos en las identidades ideológicas, los traumas y las patologías; la dialéctica del amo y el esclavo; la fascinación y el odio entre la patrona y sus empleadas domésticas; el conflicto permanente, sutil y descarnado, entre quien paga y quien trabaja, en una sociedad dominada por la economía, la cultura, el clasismo, el racismo y la falsa moral del sistema capitalista.`,
    synopsisEn: `In 1933, in Le Mans, France, the sisters Christine and Léa Papin, domestic workers, murdered the lady of the house and her daughter. The crime, committed with sadism, resonated in the press and across society as a symptom of a world whose employing classes subject domestic workers, and workers in other sectors, to exploitation, humiliation and racism.

The scandal brought the violence and unconscious drives of the Papin sisters into public debate.

Criminologists, lawyers, psychologists, psychiatrists, sociologists, philosophers and writers studied the case, among them the psychoanalyst Jacques Lacan and the existentialist philosopher Simone de Beauvoir. Jean-Paul Sartre, for his part, wrote an extensive essay on Genet's work, *Saint Genet: Actor and Martyr*, in which he analyzes the meaning of *The Maids*.

A poet of the theater, Genet artistically reconstructs the Le Mans murder. He heightens the perverse imaginary of the maids and the ever-latent possibility of rebellion and of breaking free from the fascination with their employers' power: disobedience, secret games of role-play and revolt, even in the limit situation between everyday inertia, murder and one's own death as an urgent existential way out.

The playwright theatrically explores the play of mirrors in ideological identities, traumas and pathologies; the master–slave dialectic; the fascination and hatred between the mistress and her maids; the permanent conflict, subtle and raw, between those who pay and those who work, in a society dominated by the economy, culture, classism, racism and the false morality of the capitalist system.`,
    synopsisSignature: 'Xavier Araiza',
    credits: [
      { roleEs: 'Dramaturgia', roleEn: 'Playwright', value: 'Jean Genet (Les Bonnes, 1947)' },
      { roleEs: 'Dirección escénica', roleEn: 'Stage direction', value: 'Xavier Araiza' },
      { roleEs: 'Reparto', roleEn: 'Cast', value: 'Angelina Ortegón, Daniel Borrego, Zaira Estrada' },
      { roleEs: 'Presentada en', roleEn: 'Presented at', value: 'Teatro Laboratorio F' },
      cinematicDirection,
    ],
  },
  {
    ...blank,
    id: 'la-diva-y-el-ganster-2026',
    slug: 'la-diva-y-el-ganster',
    footerName: 'La diva y el gánster',
    title: 'LA DIVA Y EL GÁNSTER',
    year: '2026',
    genre: 'Teatro en formato de cine',
    genreEn: 'Theater in film format',
    synopsis: `*LA DIVA Y EL GÁNSTER* es una radiografía teatral de la patología social contemporánea, encarnada en escena por dos personajes en el límite de la existencia: instinto de muerte y pulsión erótica materializados en la ficción escénica y en la realidad cotidiana, en el pasado y el presente de un conflicto individual que desemboca en la ceremonia final del asesinato y el suicidio, como salida radical a la decadencia del poder económico y del glamour del espectáculo.

En el sadomasoquismo de la trama se manifiestan la violencia física, el inconsciente y los símbolos del poder criminal de un capo de la mafia, frente a la inteligencia y las emociones turbulentas de una actriz que ha soñado con ser una diva glamorosa y famosa del teatro y del cine.

Extremos y contradictorios, los personajes actúan en la peligrosa frontera entre la destrucción mafiosa y el mundo creativo del teatro y del cine, y mueren atrapados en el tráfico y el consumo de drogas y en el fetichismo enloquecedor del dinero y de las armas.

Escritura dramatúrgica y puesta en escena del clandestinaje, la venganza y la justicia: una tragedia contemporánea ante un público que vive en el inquietante laberinto local, nacional e internacional, registrado y exhibido constantemente por internet y la información mediática crítica, o mediante la manipulación propagandística (*fake news*) y la inteligencia artificial.`,
    synopsisEn: `*LA DIVA Y EL GÁNSTER* is a theatrical X-ray of contemporary social pathology, embodied on stage by two characters at the edge of existence: the death instinct and the erotic drive made material in stage fiction and in everyday reality, in the past and present of an individual conflict that culminates in the final ceremony of murder and suicide, as a radical way out of the decay of economic power and the glamour of show business.

In the sadomasochism of the plot, physical violence, the unconscious and the symbols of a mafia boss's criminal power come to light, set against the intelligence and turbulent emotions of an actress who has dreamed of becoming a glamorous, famous diva of the stage and the screen.

Extreme and contradictory, the characters act on the dangerous frontier between mafia destruction and the creative world of theater and film, and die trapped in drug trafficking and consumption and in the maddening fetishism of money and guns.

A dramaturgy and staging of clandestinity, revenge and justice: a contemporary tragedy before an audience living in an unsettling local, nacional and international labyrinth, constantly recorded and displayed through the internet and critical media, or through propaganda (*fake news*) and artificial intelligence.`,
    synopsisSignature: 'Xavier Araiza',
    credits: [
      { roleEs: 'Dramaturgia y dirección escénica', roleEn: 'Playwright and stage direction', value: 'Xavier Araiza' },
      { roleEs: 'Reparto', roleEn: 'Cast', value: 'Roger Abanto, Jessica Jaramillo' },
      { roleEs: 'Presentada en', roleEn: 'Presented at', value: 'Punto y Coma, Monterrey' },
      cinematicDirection,
      { roleEs: 'Fotografía fija', roleEn: 'Still photography', value: 'Margen Magnético' },
    ],
    youtubeId: 'cX5y8UW0W28',
    review: {
      href: '/revista/la-diva-y-el-ganster',
      labelEs: 'Leer el ensayo en la revista',
      labelEn: 'Read the essay in the magazine',
    },
  },
  {
    ...blank,
    id: 'dialogo-sacerdote-moribundo-2023',
    slug: 'dialogo-sacerdote-moribundo',
    footerName: 'Diálogo entre un sacerdote y un moribundo',
    title: 'Diálogo entre un sacerdote y un moribundo',
    titleEn: 'Dialogue Between a Priest and a Dying Man',
    year: '2023',
    genre: 'Teatro en formato de cine',
    genreEn: 'Theater in film format',
    synopsis: `Recluido en prisión, el Marqués de Sade escribió en 1782 *Diálogo entre un sacerdote y un moribundo*, un texto breve, de alta intensidad intelectual y emocional, entre la filosofía y la teología.

Escritor perseguido, censurado, demonizado y negado durante dos siglos, puso en su obra literaria frente al espejo el lado oscuro y siniestro de las acciones individuales y sociales.

Aristócrata y revolucionario, habitante del París turbulento del siglo XVIII, el Siglo de las Luces y de la Revolución francesa, desde finales del siglo XX es reconocido universalmente.

Desde su soledad en prisión, la imaginación de Sade exploró los límites, la frontera entre la fe y la razón, la moral inquisitorial y el placer, la ciencia y la ética, la política y la guerra, el más acá de la vida y el más allá de la muerte.

Su indagación de los mecanismos individuales y sociales aborda la delicada y movediza frontera entre el Bien y el Mal, que da sentido al horror y a la crueldad que hoy, más que nunca, se manifiestan a la luz del día como espectáculo: el narcotráfico, el fanatismo terrorista, la hambruna, la política, la guerra y el extremo del genocidio neofascista.

Otras de sus obras son *La filosofía en el tocador*, *Las ciento veinte jornadas de Sodoma*, *Juliette* y *Justine*. Su literatura ha sido estudiada por biógrafos, poetas, filósofos, psicoanalistas y lingüistas.

Sade es el hombre que, con su apellido, dio origen a la palabra sadismo y a su significado perturbador y siniestro.`,
    synopsisEn: `While imprisoned, the Marquis de Sade wrote *Dialogue between a Priest and a Dying Man* in 1782, a brief text of great intellectual and emotional intensity, between philosophy and theology.

A persecuted, censored, demonized writer, denied for two centuries, in his literary work he held up a mirror to the dark, sinister side of individual and social actions.

An aristocrat and a revolutionary, an inhabitant of the turbulent Paris of the eighteenth century, the Age of Enlightenment and of the French Revolution, he has been universally recognized since the late twentieth century.

From the solitude of his prison, Sade's imagination explored the limits: the frontier between faith and reason, inquisitorial morality and pleasure, science and ethics, politics and war, the here and now of life and the beyond of death.

His inquiry into individual and social mechanisms addresses the delicate, shifting frontier between Good and Evil, which gives meaning to the horror and cruelty that today, more than ever, appear in broad daylight as spectacle: drug trafficking, terrorist fanaticism, famine, politics, war and the extreme of neo-fascist genocide.

His other works include *Philosophy in the Boudoir*, *The 120 Days of Sodom*, *Juliette* and *Justine*. His literature has been studied by biographers, poets, philosophers, psychoanalysts and linguists.

Sade is the man whose name gave rise to the word sadism, with its disturbing and sinister meaning.`,
    synopsisSignature: 'Xavier Araiza',
    credits: [
      { roleEs: 'Texto', roleEn: 'Text', value: 'Donatien Alphonse François, marqués de Sade (1782)' },
      { roleEs: 'Dirección escénica', roleEn: 'Stage direction', value: 'Xavier Araiza' },
      cinematicDirection,
    ],
    youtubeId: 'MFm74KuoubY',
    review: {
      href: '/filmografia#dialogos-de-la-muerte',
      labelEs: 'Ver también: Diálogos de la muerte (2023)',
      labelEn: 'See also: Dialogues of Death (2023)',
    },
  },
  {
    ...blank,
    id: 'a-puerta-cerrada-2023',
    slug: 'a-puerta-cerrada',
    footerName: 'A puerta cerrada',
    title: 'A puerta cerrada',
    titleEn: 'No Exit',
    year: '2023',
    genre: 'Teatro en formato de cine',
    genreEn: 'Theater in film format',
    synopsis:
      '“El infierno son los otros.” Una fusión entre la puesta en escena de Xavier Araiza y el juego cinematográfico de Mauricio de la Maza-Benignos sobre el clásico de Sartre: un cuestionamiento sobre la existencia humana que sigue vigente.',
    synopsisEn:
      "“Hell is other people.” A fusion of Xavier Araiza's stage production and Mauricio de la Maza-Benignos's cinematic play on Sartre's classic: a questioning of human existence that remains as relevant as ever.",
    credits: [
      { roleEs: 'Dramaturgia', roleEn: 'Playwright', value: 'Jean-Paul Sartre (Huis clos, 1944)' },
      { roleEs: 'Dirección escénica', roleEn: 'Stage direction', value: 'Xavier Araiza' },
      cinematicDirection,
    ],
    youtubeId: 'X9gUkJPZ9Vg',
  },
  {
    ...blank,
    id: 'la-loca-del-maniqui-2022',
    slug: 'la-loca-del-maniqui',
    footerName: 'La loca del maniquí',
    title: 'La loca del maniquí',
    year: '2022',
    genre: 'Película experimental',
    genreEn: 'Experimental film',
    synopsis:
      'A partir de segmentos filmados en vivo y del montaje ideológico, esta película experimental, derivada de la obra regiomontana de Xavier Araiza, reconstruye la psique de una mujer fragmentada y toca la violencia real y simbólica contra las mujeres.',
    synopsisEn:
      "Built from live-filmed segments and ideological montage, this experimental film, derived from Xavier Araiza's play from Monterrey, reconstructs the psyche of a fragmented woman and confronts real and symbolic violence against women.",
    credits: [
      { roleEs: 'Basada en', roleEn: 'Based on', value: 'la obra homónima de Xavier Araiza' },
      cinematicDirection,
    ],
    festivalsHeadingEs: 'Festivales',
    festivalsHeadingEn: 'Festivals',
    festivalsEs: [
      'Selección oficial: Sweet Democracy Film Awards, Cannes, Francia (2022); 8 & Halfilm Awards, Roma, Italia (2022); Frida Film Festival, París, Francia (2023).',
    ],
    festivalsEn: [
      'Official Selection: Sweet Democracy Film Awards, Cannes, France (2022); 8 & Halfilm Awards, Rome, Italy (2022); Frida Film Festival, Paris, France (2023).',
    ],
    youtubeId: 'b8D5fospn6U',
    review: {
      href: '/revista/prologo-de-la-loca-del-maniqui',
      labelEs: 'Leer el prólogo en la revista',
      labelEn: 'Read the prologue in the magazine',
    },
  },
];
