// THE GANG — SIDEYE's own sitcom universe: six friends in New York, and you, the new one in the building.
// Tone references are adult ensemble sitcoms; every character, line and situation here is original.
// To add a character: append to CAST (unique id). Content can then use it with `who: '<id>'`.

export type CastId = 'mia' | 'jake' | 'sarah' | 'alex' | 'emma' | 'daniel';

export interface CastMember {
  id: CastId;
  name: string;
  /** Job, in English (as shown on the card). */
  job: string;
  /** Who they are, in Spanish. */
  es: string;
  /** How they talk: the key to keep every voice different. */
  voice: string;
  /** A line that sums them up (English) + Spanish. */
  line: [string, string];
  /** Avatar colors (burgundy / cream / charcoal family). */
  color: string;
}

export const CAST: CastMember[] = [
  {
    id: 'mia', name: 'Mia', job: 'Preschool teacher', color: '#8e2c3a',
    es: 'Profesora de preescolar. Cálida y paciente con 22 niños de cuatro años; con los adultos, sarcástica.',
    voice: 'Dulce en la forma, afilada en el fondo. Cuenta su trabajo como si fuera una zona de guerra.',
    line: ["I spent all day negotiating with people who can't tie their shoes. And that was just the parents.", 'Me he pasado el día negociando con gente que no sabe atarse los zapatos. Y eso solo los padres.'],
  },
  {
    id: 'jake', name: 'Jake', job: 'Musician & guitar teacher', color: '#a8843f',
    es: 'Músico y profesor de guitarra. Encantador, espontáneo y un poco caótico. Siempre tiene un plan; casi nunca uno bueno.',
    voice: 'Entusiasta, rápido, justifica lo injustificable con total convicción.',
    line: ["It's not a bad idea. It's an early idea.", 'No es una mala idea. Es una idea temprana.'],
  },
  {
    id: 'sarah', name: 'Sarah', job: 'ER doctor', color: '#5d6b78',
    es: 'Médica de urgencias. Práctica, directa, sin rodeos. Sus respuestas cortas cierran discusiones.',
    voice: 'Frases cortas. Cero adornos. Ironía seca de quien ha visto de todo.',
    line: ['I have twelve minutes. Talk fast or bleed.', 'Tengo doce minutos. Habla rápido o desángrate.'],
  },
  {
    id: 'alex', name: 'Alex', job: 'Cybersecurity engineer', color: '#4f6b5d',
    es: 'Ingeniero de ciberseguridad. Extremadamente lógico y observador. Se toma las expresiones al pie de la letra.',
    voice: 'Literal, preciso, con datos. Humor seco que llega cuando nadie lo espera.',
    line: ['"Break a leg"? That seems counterproductive.', '¿«Rómpete una pierna»? Eso parece contraproducente.'],
  },
  {
    id: 'emma', name: 'Emma', job: 'Journalist', color: '#9a4a5e',
    es: 'Periodista. Curiosa, sociable y con un don para meterse en situaciones interesantes (que luego cuenta con detalle).',
    voice: 'Preguntas, exclusivas y «off the record». Lo cuenta todo como si fuera un reportaje.',
    line: ["It's not gossip. It's research with snacks.", 'No es cotilleo. Es investigación con aperitivos.'],
  },
  {
    id: 'daniel', name: 'Daniel', job: 'Chef', color: '#6b6450',
    es: 'Cocinero con restaurante propio. Sociable, competitivo y con mucho carácter. Discute con clientes, amigos y tostadoras.',
    voice: 'Intenso y orgulloso. Todo es una competición; la comida, un asunto personal.',
    line: ["The customer is always right. Except about food. And this customer.", 'El cliente siempre tiene razón. Menos sobre comida. Y este cliente.'],
  },
];

export const CAST_BY_ID: Record<CastId, CastMember> = Object.fromEntries(CAST.map((c) => [c.id, c])) as Record<CastId, CastMember>;
export const isCastId = (id: unknown): id is CastId => typeof id === 'string' && id in CAST_BY_ID;

/** The premise, shown once in the cast sheet. */
export const PREMISE = {
  en: "You just moved into a building in New York. Your new friends talk fast, joke a lot and rarely say exactly what they mean.",
  es: 'Te acabas de mudar a un edificio de Nueva York. Tus nuevos amigos hablan rápido, bromean mucho y casi nunca dicen exactamente lo que quieren decir. Tu trabajo: pillarlo.',
};
