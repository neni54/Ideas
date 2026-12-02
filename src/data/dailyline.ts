// THE DAILY LINE: one short, funny line a day. Not a lesson: read it, smile, steal it.
// Days follow the 4-3-2-1 rule: in every 10 days, 4 A1 lines, 3 A1–A2, 2 A2–B1, 1 B1–C1.
// To add lines: append to DAILY_LINES with a unique id and its tier. Nothing else changes.
import { NEW_PHRASE_SLOTS } from './levels';
import type { Tier } from './types';
import type { CastId } from './cast';

export interface DailyLine {
  id: string;
  tier: Tier;
  en: string;
  /** Natural Spanish (Spain). */
  es: string;
  /** Short explanation when the joke or the expression needs it. */
  note?: string;
  /** Optional expression of the collections it matches (shows "Ver ficha" / "Guardar"). */
  x?: string;
  /** Who in THE GANG would say it. */
  who?: CastId;
}

export const DAILY_LINES: DailyLine[] = [
  /* ── FIRST STEPS · A1 ── */
  { id: 'dl-1', who: 'sarah', tier: 1, en: 'Coffee first. Then talk.', es: 'Primero café. Luego hablamos.', note: 'Para las mañanas en las que no eres persona todavía.' },
  { id: 'dl-2', who: 'mia', tier: 1, en: 'My cat is the boss.', es: 'Mi gato es el jefe.', note: 'Cualquiera con gato lo confirma.' },
  { id: 'dl-3', who: 'mia', tier: 1, en: 'I love Fridays. Fridays love me too.', es: 'Me encantan los viernes. Y yo a ellos.' },
  { id: 'dl-4', who: 'jake', tier: 1, en: 'Pizza is a vegetable. Trust me.', es: 'La pizza es una verdura. Confía en mí.', note: '"Trust me" = confía en mí. Ideal para decir mentiras evidentes.' },
  { id: 'dl-5', who: 'jake', tier: 1, en: 'I\'m not late. Everyone is early.', es: 'No llego tarde. Es que todos llegan pronto.' },
  { id: 'dl-6', who: 'sarah', tier: 1, en: 'My bed is calling me.', es: 'Mi cama me está llamando.', note: 'Una forma graciosa de decir que te vas a dormir.' },
  { id: 'dl-7', who: 'mia', tier: 1, en: 'Monday again? No, thank you.', es: '¿Otra vez lunes? No, gracias.' },
  { id: 'dl-8', who: 'emma', tier: 1, en: 'I\'m on a diet. A cookie diet.', es: 'Estoy a dieta. A dieta de galletas.' },
  { id: 'dl-9', who: 'mia', tier: 1, en: 'Good morning! Is it Friday yet?', es: '¡Buenos días! ¿Ya es viernes?', note: '"Yet" en una pregunta = "ya".' },
  { id: 'dl-10', who: 'jake', tier: 1, en: 'I can cook. Toast is cooking.', es: 'Sé cocinar. Hacer tostadas es cocinar.' },
  { id: 'dl-11', who: 'emma', tier: 1, en: 'My phone is at 1%. Me too.', es: 'Mi móvil está al 1 %. Yo también.', note: 'Para cuando estás sin energía.' },
  { id: 'dl-12', who: 'mia', tier: 1, en: 'I love my job. On Fridays.', es: 'Me encanta mi trabajo. Los viernes.' },
  { id: 'dl-13', who: 'sarah', tier: 1, en: 'Sorry, I can\'t. I have plans with my sofa.', es: 'Lo siento, no puedo. Tengo planes con mi sofá.' },
  { id: 'dl-14', who: 'jake', tier: 1, en: 'Is it hot in here, or is it me?', es: '¿Hace calor aquí o soy yo?', note: 'Una broma de ligoteo de las de toda la vida.' },
  { id: 'dl-15', who: 'sarah', tier: 1, en: 'Thank you, coffee. You are my best friend.', es: 'Gracias, café. Eres mi mejor amigo.' },
  { id: 'dl-16', who: 'mia', tier: 1, en: 'Hello, weekend. I missed you.', es: 'Hola, fin de semana. Te he echado de menos.', note: '"I missed you" = te he echado de menos (no "te perdí").' },
  /* ── GETTING COMFORTABLE · A1–A2 ── */
  { id: 'dl-17', who: 'jake', tier: 2, en: 'I\'m on my way! (I\'m still in bed.)', es: '¡Voy de camino! (Sigo en la cama.)', note: 'La mentira más famosa del mundo.', x: 'plans-1' },
  { id: 'dl-18', who: 'jake', tier: 2, en: 'Count me in. For the food.', es: 'Me apunto. Por la comida.', note: '"Count me in" = me apunto.', x: 'plans-2' },
  { id: 'dl-19', who: 'alex', tier: 2, en: 'No way! You washed the dishes?', es: '¡No me digas! ¿Has fregado los platos?', x: 'reactions-1' },
  { id: 'dl-20', who: 'emma', tier: 2, en: 'Long time no see! It\'s been... a day.', es: '¡Cuánto tiempo sin verte! Ha pasado... un día.', x: 'smalltalk-2' },
  { id: 'dl-21', who: 'jake', tier: 2, en: 'Dinner\'s on me. And by me, I mean you.', es: 'La cena la pago yo. Y por "yo" quiero decir tú.', note: '"It\'s on me" = invito yo.', x: 'manners-3' },
  { id: 'dl-22', who: 'daniel', tier: 2, en: 'Help yourself! (Not to my fries.)', es: '¡Sírvete! (Pero no de mis patatas.)', note: '"Help yourself" = sírvete lo que quieras.', x: 'manners-2' },
  { id: 'dl-23', who: 'mia', tier: 2, en: 'I can\'t wait for the weekend. It\'s Tuesday.', es: 'Qué ganas de que llegue el fin de semana. Es martes.', x: 'plans-3' },
  { id: 'dl-24', who: 'daniel', tier: 2, en: 'Take your time. I\'m only starving.', es: 'Tómate tu tiempo. Solo me estoy muriendo de hambre.', note: '"Starving" = muerto de hambre (exagerando, claro).', x: 'manners-1' },
  { id: 'dl-25', who: 'alex', tier: 2, en: 'What\'s up? — The rent.', es: '¿Qué pasa? — Que ha subido el alquiler.', note: 'Juego de palabras: "up" también significa "subir".', x: 'smalltalk-4' },
  { id: 'dl-26', who: 'emma', tier: 2, en: 'Never mind. I found my glasses. On my head.', es: 'Déjalo. He encontrado mis gafas. En mi cabeza.', x: 'manners-4' },
  { id: 'dl-27', who: 'daniel', tier: 2, en: 'Fair enough. You win. This time.', es: 'Vale, es justo. Ganas tú. Esta vez.', x: 'reactions-5' },
  { id: 'dl-28', who: 'emma', tier: 2, en: 'Me? Drama? Never.', es: '¿Yo? ¿Dramas? Jamás.' },
  /* ── REAL-LIFE ENGLISH · A2–B1 ── */
  { id: 'dl-29', who: 'jake', tier: 3, en: 'I\'m running late, but with style.', es: 'Llego tarde, pero con estilo.', note: '"I\'m running late" = voy con retraso.', x: 'everyday-1' },
  { id: 'dl-30', who: 'sarah', tier: 3, en: 'Tell me about it. I\'ve been tired since 2015.', es: 'Dímelo a mí. Estoy cansado desde 2015.', note: '"Tell me about it" = dímelo a mí (no te pide que se lo cuentes).', x: 'sarcasm-3' },
  { id: 'dl-31', who: 'jake', tier: 3, en: 'Let\'s call it a day. It\'s 10 a.m.', es: 'Dejémoslo por hoy. Son las 10 de la mañana.', note: '"Call it a day" = dejarlo por hoy.', x: 'idioms-2' },
  { id: 'dl-32', who: 'daniel', tier: 3, en: 'I didn\'t see that coming. Neither did my diet.', es: 'No me lo esperaba. Ni mi dieta tampoco.', x: 'plottwists-2' },
  { id: 'dl-33', who: 'jake', tier: 3, en: 'My bad! I ate your yogurt. Again.', es: '¡Culpa mía! Me he comido tu yogur. Otra vez.', note: '"My bad" = culpa mía, en plan informal.', x: 'awkward-3' },
  { id: 'dl-34', who: 'emma', tier: 3, en: 'Well, this is awkward. Your name is not Kevin.', es: 'Bueno, esto es incómodo. No te llamas Kevin.', x: 'awkward-1' },
  { id: 'dl-35', who: 'alex', tier: 3, en: 'No spoilers! I\'m only on season one. Of 2019.', es: '¡Nada de spoilers! Voy por la primera temporada. De 2019.', x: 'popculture-1' },
  { id: 'dl-36', who: 'jake', tier: 3, en: 'I\'m good, thanks. (Narrator: he was not good.)', es: 'Estoy bien, gracias. (Narrador: no estaba bien.)', note: 'Parodia de los documentales: el narrador cuenta la verdad.', x: 'everyday-2' },
  /* ── READ BETWEEN THE LINES / THINK IN ENGLISH · B1–C1 ── */
  { id: 'dl-37', who: 'alex', tier: 4, en: 'Oh great, another meeting that could have been an email.', es: 'Genial, otra reunión que podría haber sido un correo.', note: 'Sarcasmo de oficina: "great" significa justo lo contrario.' },
  { id: 'dl-38', who: 'emma', tier: 4, en: 'Per my last email... and my last two emails.', es: 'Como dije en mi último correo... y en los dos anteriores.', note: '"Per my last email" es la forma pasivo-agresiva de decir "ya te lo dije".', x: 'office-2' },
  { id: 'dl-39', who: 'alex', tier: 5, en: 'I\'m not ignoring you. I\'m just emotionally on airplane mode.', es: 'No te ignoro. Es que emocionalmente estoy en modo avión.' },
  { id: 'dl-40', who: 'emma', tier: 5, en: 'It\'s giving Monday energy, and it\'s only Sunday.', es: 'Me da vibras de lunes, y solo es domingo.', note: '"It\'s giving..." = me da vibras de... (slang muy actual).', x: 'redflags-4' },
  /* ── THE GANG originals (same 4-3-2-1 mix: 8 · 6 · 4 · 2) ── */
  { id: 'dl-41', who: 'alex', tier: 1, en: "I don't need a hug. I need Wi-Fi.", es: "No necesito un abrazo. Necesito wifi." },
  { id: 'dl-42', who: 'mia', tier: 1, en: "Today a four-year-old fired me.", es: "Hoy un niño de cuatro años me ha despedido.", note: "\"Fire\" = despedir a alguien del trabajo (no tiene nada que ver con el fuego)." },
  { id: 'dl-43', who: 'daniel', tier: 1, en: "It's not burnt. It's crispy.", es: "No está quemado. Está crujiente.", note: "La excusa oficial de cualquier cocinero." },
  { id: 'dl-44', who: 'sarah', tier: 1, en: "Drink water. Go to bed. You're welcome.", es: "Bebe agua. Vete a la cama. De nada.", note: "Una consulta médica entera en tres frases." },
  { id: 'dl-45', who: 'jake', tier: 1, en: "I can't cook, but I can sing about food.", es: "No sé cocinar, pero puedo cantarle a la comida." },
  { id: 'dl-46', who: 'emma', tier: 1, en: "It's not gossip. It's news.", es: "No es cotilleo. Son noticias." },
  { id: 'dl-47', who: 'alex', tier: 1, en: "My password is strong. My coffee is stronger.", es: "Mi contraseña es fuerte. Mi café, más." },
  { id: 'dl-48', who: 'mia', tier: 1, en: "I need a nap. A long nap. Like, a year.", es: "Necesito una siesta. Una larga. Tipo un año.", note: "\"Like\" en medio de la frase = tipo, en plan." },
  { id: 'dl-49', who: 'daniel', tier: 2, en: "You want ketchup? Sure. And I want a new customer.", es: "¿Quieres kétchup? Claro. Y yo quiero otro cliente." },
  { id: 'dl-50', who: 'sarah', tier: 2, en: "Is it serious? — You'll live.", es: "¿Es grave? — Sobrevivirás.", note: "\"You'll live\" = no es para tanto, no exageres." },
  { id: 'dl-51', who: 'jake', tier: 2, en: "It's not a bad idea. It's an early idea.", es: "No es una mala idea. Es una idea temprana.", note: "Traducción: todavía no la ha pensado nada." },
  { id: 'dl-52', who: 'emma', tier: 2, en: "Off the record? Nothing is off the record.", es: "¿Entre nosotros? Nada queda entre nosotros.", note: "\"Off the record\" = extraoficialmente, que no se publique." },
  { id: 'dl-53', who: 'alex', tier: 2, en: "You said 'break a leg.' I'm still worried.", es: "Dijiste «rómpete una pierna». Sigo preocupado.", note: "\"Break a leg\" = ¡mucha suerte! (se dice antes de actuar)." },
  { id: 'dl-54', who: 'mia', tier: 2, en: "Glitter is forever. Like diamonds, but worse.", es: "La purpurina es para siempre. Como los diamantes, pero peor." },
  { id: 'dl-55', who: 'sarah', tier: 3, en: "My shift ended an hour ago. My patients didn't get the memo.", es: "Mi turno acabó hace una hora. Mis pacientes no se han enterado.", note: "\"Didn't get the memo\" = no se ha enterado (de algo que todos saben)." },
  { id: 'dl-56', who: 'daniel', tier: 3, en: "I'm not competitive. I just win a lot.", es: "No soy competitivo. Simplemente gano mucho." },
  { id: 'dl-57', who: 'jake', tier: 3, en: "I didn't lose my keys. I'm giving them some space.", es: "No he perdido las llaves. Les estoy dando espacio.", note: "\"Give someone space\" = darle espacio a alguien (en una relación)." },
  { id: 'dl-58', who: 'emma', tier: 3, en: "He said 'let's keep in touch.' Translation: goodbye forever.", es: "Dijo «seguimos en contacto». Traducción: adiós para siempre.", note: "\"Keep in touch\" = seguir en contacto… en teoría." },
  { id: 'dl-59', who: 'alex', tier: 4, en: "I'm not antisocial. I'm just selectively online.", es: "No soy antisocial. Solo estoy conectado de forma selectiva." },
  { id: 'dl-60', who: 'mia', tier: 5, en: "Parent-teacher night: 'He's very spirited' means 'please, take him home.'", es: "Reunión de padres: «Tiene mucho carácter» significa «por favor, lléveselo a casa».", note: "\"Spirited\" = con mucha energía. En boca de una profe, es un eufemismo." },
];

const BY_TIER: Record<'1' | '2' | '3' | 'top', DailyLine[]> = {
  '1': DAILY_LINES.filter((l) => l.tier === 1),
  '2': DAILY_LINES.filter((l) => l.tier === 2),
  '3': DAILY_LINES.filter((l) => l.tier === 3),
  top: DAILY_LINES.filter((l) => l.tier >= 4),
};

/** Whole days since 2026-01-01 (local), for a stable rotation. */
function dayNumber(day: string) {
  const [y, m, d] = day.split('-').map(Number);
  return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(2026, 0, 1)) / 86400000);
}

/**
 * The line of the day. Position in a 10-day block → level (4-3-2-1);
 * the n-th day of that level → the n-th line of that level (so lines rarely repeat).
 */
export function dailyLine(day: string): DailyLine {
  const n = Math.max(0, dayNumber(day));
  const slot = NEW_PHRASE_SLOTS[n % 10];
  const key = String(slot) as keyof typeof BY_TIER;
  const before = Math.floor(n / 10) * NEW_PHRASE_SLOTS.filter((s) => s === slot).length + NEW_PHRASE_SLOTS.slice(0, n % 10).filter((s) => s === slot).length;
  const pool = BY_TIER[key];
  return pool[before % pool.length];
}
