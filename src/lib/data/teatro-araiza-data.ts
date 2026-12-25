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
    youtubeId: '0tmuwZ-EhY8',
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
    synopsis: `*A puerta cerrada* es la pieza más representada en los escenarios internacionales del dramaturgo, novelista y filósofo francés Jean-Paul Sartre.

En ella, Sartre trata el tema de la libertad y la relación compleja y conflictiva entre los individuos y los colectivos sociales, desde la visión del mundo y la moral existencialista que profundizó filosóficamente en sus libros *El ser y la nada* y *Crítica de la razón dialéctica*; en la ficción de sus novelas *La náusea* y la trilogía *Los caminos de la libertad*, que abre con *La edad de la razón*; y en piezas teatrales como *Las manos sucias*, *El diablo y Dios* y *La puta respetuosa*, entre otras obras.

Con la metáfora del infierno y del castigo eterno, ajenos a la teología cristiana, la trama de *A puerta cerrada* toca fibras emocionales intensas e ideas perturbadoras sobre la existencia, en el trazo humano entre la vida y la muerte, en esta época en que experimentamos a flor de piel el fenómeno universal de la explotación que genera la pobreza y la riqueza extremas, la violencia y la guerra, el genocidio, el narcotráfico, las enfermedades que surgen con el estrés y la depresión, y las pandemias provocadas por la contaminación y el calentamiento del planeta.

La puesta en escena nos enfrenta con el desasosiego y el miedo, la angustia y el absurdo, instalados en la delgada línea que separa la vida de la nada. Plantea que la libertad está condicionada por la relación intersubjetiva, siempre abierta a la conciencia crítica y a la voluntad de romper las cadenas que atan al individuo en su relación con los otros.`,
    synopsisEn: `*No Exit* (*Huis clos*) is the most widely performed play on international stages by the French playwright, novelist and philosopher Jean-Paul Sartre.

In it, Sartre addresses freedom and the complex, conflictive relationship between individuals and social collectives, from the existentialist worldview and morality he explored philosophically in *Being and Nothingness* and *Critique of Dialectical Reason*; in the fiction of his novels *Nausea* and the trilogy *The Roads to Freedom*, which opens with *The Age of Reason*; and in plays such as *Dirty Hands*, *The Devil and the Good Lord* and *The Respectful Prostitute*, among other works.

Through the metaphor of hell and eternal punishment, detached from Christian theology, the plot of *No Exit* touches intense emotional chords and disturbing ideas about existence, along the human line between life and death, in an age when we feel on our own skin the universal phenomenon of exploitation that breeds extreme poverty and wealth, violence and war, genocide, drug trafficking, illnesses born of stress and depression, and pandemics caused by pollution and global warming.

The staging confronts us with unease and fear, anguish and the absurd, set on the thin line that separates life from nothingness. It proposes that freedom is conditioned by intersubjective relationships, always open to critical consciousness and to the will to break the chains that bind the individual in relation to others.`,
    synopsisSignature: 'Xavier Araiza',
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
    synopsis: `*La loca del maniquí* es una mujer inteligente, culta y brillante, marcada desde niña, en su adolescencia y en su vida adulta, por la represión familiar, el acoso y la violencia.

A lo largo de su existencia, el personaje, en extrema fragilidad existencial y en su relación con los otros, moralistas y represores, es orillado a refugiarse en la locura, única forma de escape, donde confunde su identidad dañada y desdoblada con la personificación delirante de su maniquí mutilado, reflejo de ella misma en el irremediable proceso hacia la psicosis.

En su teatro secreto, el maniquí, su alter ego, es el espejo silencioso de su dolor y de su resistencia.

Monólogo crudo y crítico que nos sumerge en la vida angustiosa de las mujeres que, en su lucha por sobrevivir, al final se quiebran en la depresión y en situaciones extremas: la psicosis, la locura.

En su incoherente montaje escénico, representación de su extravío de lo real, ella escenifica la tragedia de su vida y, en el fenómeno de la ficción teatral, muestra la violencia hacia las mujeres y el machismo que predomina en la familia y en los colectivos sociales conservadores, hoy rechazados por las ideas críticas y los movimientos feministas y de la diversidad sexual, en México y en el mundo.

*La loca del maniquí* es dramaturgia y puesta en escena que nos confronta con la milenaria cultura patriarcal y la violencia represora que ejerce sobre la psique y los cuerpos.`,
    synopsisEn: `*La loca del maniquí* is an intelligent, cultured, brilliant woman, marked since childhood, through adolescence and into adult life, by family repression, harassment and violence.

Throughout her existence, the character, in extreme existential fragility and in her relationships with others, moralizers and repressors, is driven to take refuge in madness, her only escape, where she confuses her damaged, split identity with the delirious personification of her mutilated mannequin, a reflection of herself in the irreversible slide toward psychosis.

In her secret theater, the mannequin, her alter ego, is the silent mirror of her pain and her resistance.

A raw and critical monologue that immerses us in the anguished lives of women who, in their struggle to survive, finally break down into depression and extreme situations: psychosis, madness.

In her incoherent staging, a representation of her loss of reality, she enacts the tragedy of her life and, through the phenomenon of theatrical fiction, reveals violence against women and the machismo that prevails in the family and in conservative social groups, now rejected by critical thought and by feminist and sexual diversity movements, in Mexico and around the world.

*La loca del maniquí* is a dramaturgy and staging that confronts us with millennia of patriarchal culture and the repressive violence it inflicts on minds and bodies.`,
    synopsisSignature: 'Xavier Araiza',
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
