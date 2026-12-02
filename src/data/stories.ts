// SIDEYE STORIES — short episodes of SIDEYE's own sitcom, starring THE GANG.
// Six story types (the same six worlds as The Unexpected Twist) × three reading levels.
// English first; Spanish on tap, plus the key expressions and one question about the real meaning.
// To add an episode: append to STORIES with a unique id. Nothing else changes.
import type { CastId } from './cast';
import type { TwistCollection } from './twists';
import type { Tier } from './types';

export type StoryType = TwistCollection;
export type ReadingLevel = 'easy' | 'intermediate' | 'advanced';

export const READING_LEVELS: { id: ReadingLevel; name: string; es: string; tiers: Tier[] }[] = [
  { id: 'easy', name: 'Easy', es: 'Frases cortas y conversaciones del día a día.', tiers: [1, 2] },
  { id: 'intermediate', name: 'Intermediate', es: 'Expresiones coloquiales, humor, phrasal verbs y situaciones sociales.', tiers: [3] },
  { id: 'advanced', name: 'Advanced', es: 'Ironía, dobles sentidos, referencias culturales y lenguaje natural.', tiers: [4, 5] },
];

export const STORY_TYPES: { id: StoryType; name: string; es: string }[] = [
  { id: 'dating', name: 'Dating', es: 'Citas, apps y malentendidos románticos.' },
  { id: 'friends', name: 'Friends', es: 'El grupo: planes, piques y lealtades.' },
  { id: 'office', name: 'Work', es: 'El cole de Mia, la redacción de Emma, la cocina de Daniel…' },
  { id: 'awkward', name: 'Awkward', es: 'Momentos de tierra, trágame.' },
  { id: 'sarcasm', name: 'Sarcasm', es: 'Cuando «genial» significa desastre.' },
  { id: 'everyday', name: 'Everyday', es: 'Neveras, caseros y la vida en Nueva York.' },
];

export interface StoryLine {
  /** A member of THE GANG, another character's name, or '' for a stage direction. */
  who: CastId | string;
  en: string;
  es: string;
}

export interface Story {
  id: string;
  type: StoryType;
  level: ReadingLevel;
  tier: Tier;
  title: string;
  /** One-line premise (Spanish). */
  logline: string;
  lines: StoryLine[];
  /** Key expressions: [English, Spanish meaning + how it is used]. */
  notes: [string, string][];
  question: { q: string; options: [string, string, string, string]; answer: 0 | 1 | 2 | 3; explain: string };
}

const N = (en: string, es: string): StoryLine => ({ who: '', en, es });

export const STORIES: Story[] = [
  /* ───────── DATING ───────── */
  {
    id: 'st-dating-1', type: 'dating', level: 'easy', tier: 1,
    title: 'So Much in Common',
    logline: 'Primera cita de Emma en una cafetería. Mia se sienta en la mesa de al lado «para dar apoyo».',
    lines: [
      N('A café in Brooklyn. Emma has a first date. Mia is at the next table, "reading."', 'Una cafetería en Brooklyn. Emma tiene una primera cita. Mia está en la mesa de al lado, «leyendo».'),
      { who: 'Ryan', en: "Hi! You're Emma, right?", es: '¡Hola! Eres Emma, ¿verdad?' },
      { who: 'emma', en: 'Yes! Nice to meet you.', es: '¡Sí! Encantada.' },
      { who: 'Ryan', en: 'Coffee or tea?', es: '¿Café o té?' },
      { who: 'emma', en: 'Coffee, please. Black.', es: 'Café, por favor. Solo.' },
      { who: 'Ryan', en: 'Me too! Wow, we have so much in common.', es: '¡Yo también! Vaya, tenemos muchísimo en común.' },
      { who: 'mia', en: "(whispering) One coffee. That's not \"so much.\"", es: '(susurrando) Un café. Eso no es «muchísimo».' },
      { who: 'emma', en: 'So, what do you do?', es: 'Bueno, ¿a qué te dedicas?' },
      { who: 'Ryan', en: "I'm a professional napper.", es: 'Soy echador de siestas profesional.' },
      { who: 'emma', en: 'Is that a real job?', es: '¿Eso es un trabajo de verdad?' },
      { who: 'Ryan', en: "No. But I'm very good at it.", es: 'No. Pero se me da muy bien.' },
    ],
    notes: [
      ['Nice to meet you', 'Encantado/a de conocerte. Lo que se dice al conocer a alguien.'],
      ['We have so much in common', 'Tenemos muchísimo en común.'],
      ['What do you do?', '¿A qué te dedicas? (no significa «¿qué haces ahora?»).'],
      ['Black (coffee)', 'Café solo, sin leche.'],
    ],
    question: {
      q: 'Why does Mia whisper "That\'s not so much"?',
      options: ['They only have one thing in common: coffee.', 'Mia wants a coffee too.', 'The coffee is very small.', "Mia doesn't like Ryan's name."],
      answer: 0,
      explain: 'Ryan exagera: compartir un café no es «tener muchísimo en común». Mia se burla en voz baja de lo rápido que se emociona.',
    },
  },
  {
    id: 'st-dating-2', type: 'dating', level: 'intermediate', tier: 3,
    title: 'Just Talking',
    logline: 'Jake no deja de mirar el móvil en el brunch. Sarah hace la pregunta que nadie se atreve a hacer.',
    lines: [
      N('Sunday brunch. Jake keeps checking his phone and smiling.', 'Brunch de domingo. Jake no deja de mirar el móvil y sonreír.'),
      { who: 'sarah', en: 'Who is it?', es: '¿Quién es?' },
      { who: 'jake', en: 'Nobody. Just Lily.', es: 'Nadie. Solo Lily.' },
      { who: 'emma', en: 'Lily? Are you two dating?', es: '¿Lily? ¿Estáis saliendo?' },
      { who: 'jake', en: "No, no. We're just talking.", es: 'No, no. Solo nos estamos conociendo.' },
      { who: 'sarah', en: 'For how long?', es: '¿Desde hace cuánto?' },
      { who: 'jake', en: 'Four months.', es: 'Cuatro meses.' },
      { who: 'sarah', en: "Jake, that's not talking. That's a podcast.", es: 'Jake, eso no es «conocerse». Eso es un pódcast.' },
      { who: 'jake', en: "We just don't like labels.", es: 'Es que no nos gustan las etiquetas.' },
      { who: 'emma', en: 'Does she know that?', es: '¿Y ella lo sabe?' },
      { who: 'jake', en: '...She will.', es: '…Lo sabrá.' },
    ],
    notes: [
      ["We're just talking", 'Nos estamos conociendo: hay algo, pero todavía no somos pareja.'],
      ['Are you two dating?', '¿Estáis saliendo? («date» = salir con alguien).'],
      ["We don't like labels", 'No queremos ponerle nombre a lo nuestro.'],
      ['She will.', '«Lo sabrá». Con esa pausa, confiesa que todavía no se lo ha dicho.'],
    ],
    question: {
      q: 'What does Sarah mean by "That\'s a podcast"?',
      options: ['Four months of "just talking" is far too long to call it nothing.', 'Jake should start a podcast.', 'Lily is a famous podcaster.', 'Sarah wants to listen to their calls.'],
      answer: 0,
      explain: 'Ironía directa, muy de Sarah: si lleváis cuatro meses «solo hablando», ya no es una charla; es un programa entero. Le está diciendo que ya es una relación.',
    },
  },
  {
    id: 'st-dating-3', type: 'dating', level: 'advanced', tier: 5,
    title: 'Still in Beta',
    logline: 'Tercera cita de Alex. Ella le hace la gran pregunta. Él contesta como un ingeniero.',
    lines: [
      N("Alex's third date with Nora, a lawyer. Candles. Wine. A very serious question.", 'Tercera cita de Alex con Nora, abogada. Velas. Vino. Una pregunta muy seria.'),
      { who: 'Nora', en: 'So... where do you see this going?', es: 'Entonces… ¿hacia dónde ves que va esto?' },
      { who: 'alex', en: 'Statistically or emotionally?', es: '¿Estadísticamente o emocionalmente?' },
      { who: 'Nora', en: "Let's start with emotionally.", es: 'Empecemos por lo emocional.' },
      { who: 'alex', en: "Then I'd say we're in beta. Promising. A few bugs. No major crashes.", es: 'Entonces diría que estamos en fase beta. Prometedor. Algún fallo. Ningún cuelgue grave.' },
      { who: 'Nora', en: 'Did you just compare our relationship to software?', es: '¿Acabas de comparar nuestra relación con un programa informático?' },
      { who: 'alex', en: 'Good software. Very well reviewed.', es: 'Buen programa. Con muy buenas reseñas.' },
      { who: 'Nora', en: 'Smooth. Weirdly smooth.', es: 'Qué labia. Una labia rarísima.' },
      { who: 'alex', en: "I've been practicing. With a spreadsheet.", es: 'He estado practicando. Con una hoja de cálculo.' },
    ],
    notes: [
      ['Where do you see this going?', '¿Hacia dónde va esto? La pregunta seria de pareja.'],
      ["We're in beta", 'Estamos en fase de pruebas. Jerga tecnológica usada como metáfora.'],
      ['Smooth', 'Con labia, con salero. Aquí es un elogio con un punto de ironía.'],
      ['Well reviewed', 'Con buenas reseñas, como una app o un restaurante.'],
    ],
    question: {
      q: 'How does Nora feel when she says "Smooth. Weirdly smooth."?',
      options: ['Charmed, even though his answer was strange.', 'She thinks his skin is very smooth.', 'Angry: she wants to leave.', "Confused: she doesn't understand computers."],
      answer: 0,
      explain: '«Smooth» es un elogio a quien sabe decir las cosas bien. Al añadir «weirdly», Nora admite que la respuesta es rara… pero le ha gustado. Ironía con cariño.',
    },
  },

  /* ───────── FRIENDS ───────── */
  {
    id: 'st-friends-1', type: 'friends', level: 'easy', tier: 1,
    title: 'The Last Slice',
    logline: 'Viernes por la noche. Queda un trozo de pizza. Nadie lo quiere. O eso dicen.',
    lines: [
      N('Friday night. One slice of pizza is left. Everyone looks at it.', 'Viernes por la noche. Queda un trozo de pizza. Todos lo miran.'),
      { who: 'jake', en: 'So... who wants the last slice?', es: 'Bueno… ¿quién quiere el último trozo?' },
      { who: 'mia', en: "Not me. I'm full.", es: 'Yo no. Estoy llena.' },
      { who: 'emma', en: 'Me neither.', es: 'Yo tampoco.' },
      { who: 'daniel', en: "I don't eat bad pizza.", es: 'Yo no como pizza mala.' },
      { who: 'alex', en: 'Then I can take it?', es: '¿Entonces me lo puedo comer?' },
      { who: 'jake', en: 'Wait. I was being polite. I want it.', es: 'Espera. Lo decía por educación. Lo quiero yo.' },
      { who: 'sarah', en: 'Rock, paper, scissors. Now.', es: 'Piedra, papel o tijera. Ya.' },
    ],
    notes: [
      ["I'm full", 'Estoy lleno/a (he comido bastante).'],
      ['Me neither', 'Yo tampoco. Con frases negativas, no se dice «me too».'],
      ['I was being polite', 'Solo lo decía por educación.'],
    ],
    question: {
      q: 'Why does Jake say "Wait. I was being polite"?',
      options: ['He offered the slice to be nice, but he really wants it.', 'He wants Alex to have it.', "He doesn't like pizza.", 'He wants to order another pizza.'],
      answer: 0,
      explain: 'Jake ofreció el trozo por quedar bien, esperando que todos dijeran que no… y luego comérselo él. Cuando Alex dice que sí, se le cae el plan.',
    },
  },
  {
    id: 'st-friends-2', type: 'friends', level: 'intermediate', tier: 3,
    title: 'The Roommate Agreement',
    logline: 'Alex ha redactado unas normas de convivencia. Once páginas. Jake no está preparado.',
    lines: [
      N('Alex has written a roommate agreement. It is eleven pages long.', 'Alex ha redactado un acuerdo de convivencia. Tiene once páginas.'),
      { who: 'alex', en: 'Rule seven: dishes go in the sink. Not "near" the sink.', es: 'Norma siete: los platos van dentro del fregadero. No «cerca» del fregadero.' },
      { who: 'jake', en: 'Come on, man. Lighten up.', es: 'Venga, tío. Relájate un poco.' },
      { who: 'alex', en: "I'm not heavy. I'm organized.", es: 'No peso mucho. Soy organizado.' },
      { who: 'jake', en: 'It\'s an expression! It means "relax."', es: '¡Es una expresión! Significa «relájate».' },
      { who: 'alex', en: 'Then say "relax." Rule eight: no drums after 10 p.m.', es: 'Pues di «relájate». Norma ocho: nada de batería después de las diez.' },
      { who: 'jake', en: "I don't play the drums.", es: 'Yo no toco la batería.' },
      { who: 'alex', en: 'Rule eight is for the future.', es: 'La norma ocho es para el futuro.' },
    ],
    notes: [
      ['Lighten up', 'Relájate, no te lo tomes tan en serio. Alex lo entiende al pie de la letra («aligérate»).'],
      ['Come on, man', 'Venga, hombre. Muy coloquial.'],
      ['Roommate', 'Compañero/a de piso (en EE. UU.).'],
    ],
    question: {
      q: 'Why does Alex answer "I\'m not heavy"?',
      options: ['He takes "lighten up" literally, as if it were about his weight.', 'He is on a diet.', 'He is angry with Jake.', 'He wants to carry the drums.'],
      answer: 0,
      explain: '«Lighten up» es un phrasal verb que significa «relájate». Literalmente, «light» = ligero, así que Alex contesta como si le hubieran llamado pesado de peso. Su humor: la literalidad.',
    },
  },
  {
    id: 'st-friends-3', type: 'friends', level: 'advanced', tier: 4,
    title: 'Speechless',
    logline: 'Fiesta sorpresa para Sarah. Pequeño problema: Sarah odia las sorpresas.',
    lines: [
      N("Sarah's birthday. The gang planned a surprise party. Sarah hates surprises.", 'Cumpleaños de Sarah. El grupo ha preparado una fiesta sorpresa. Sarah odia las sorpresas.'),
      { who: 'emma', en: "Lights off! She's coming!", es: '¡Apagad las luces! ¡Que viene!' },
      N('Sarah opens the door. Everyone jumps out.', 'Sarah abre la puerta. Todos salen de golpe.'),
      { who: 'jake', en: 'SURPRISE!', es: '¡SORPRESA!' },
      { who: 'sarah', en: "Wow. I'm... genuinely speechless.", es: 'Vaya. Me he quedado… sinceramente sin palabras.' },
      { who: 'jake', en: 'She loves it!', es: '¡Le encanta!' },
      { who: 'mia', en: 'Jake, "speechless" isn\'t always a compliment.', es: 'Jake, «sin palabras» no siempre es un cumplido.' },
      { who: 'sarah', en: 'Who organized this?', es: '¿Quién ha organizado esto?' },
      { who: 'daniel', en: 'He did. All of it. I just made the cake.', es: 'Él. Todo. Yo solo he hecho la tarta.' },
      { who: 'jake', en: 'Wow. Way to throw me under the bus, man.', es: 'Vaya. Gracias por dejarme vendido, tío.' },
      { who: 'sarah', en: "Relax. I'm touched. Mostly. Also, I'm on call, so you have twenty minutes.", es: 'Tranquilo. Me ha emocionado. Casi del todo. Y estoy de guardia, así que tenéis veinte minutos.' },
    ],
    notes: [
      ['Speechless', 'Sin palabras: de emoción… o de horror. El tono lo decide.'],
      ['Throw someone under the bus', 'Dejar a alguien vendido, echarle la culpa para salvarte tú.'],
      ["I'm touched", 'Me ha emocionado.'],
      ["I'm on call", 'Estoy de guardia (localizable por si hay una urgencia).'],
    ],
    question: {
      q: 'What does Mia mean by "speechless isn\'t always a compliment"?',
      options: ['Sarah might be shocked or annoyed, not happy.', 'Sarah has lost her voice.', 'Sarah wants to give a speech.', "Sarah doesn't speak English."],
      answer: 0,
      explain: 'Quedarse «sin palabras» puede ser buena señal… o lo contrario. Conociendo a Sarah, Mia sospecha que no está precisamente encantada. Daniel lo confirma echándole la culpa a Jake.',
    },
  },

  /* ───────── WORK ───────── */
  {
    id: 'st-office-1', type: 'office', level: 'easy', tier: 1,
    title: 'Miss Mia',
    logline: 'Lunes, 8:00. Primer día de Mia con una clase nueva. Veintidós niños. Una adulta.',
    lines: [
      N("Monday, 8 a.m. Mia's first day with a new class. Twenty-two kids. One adult.", 'Lunes, 8:00. Primer día de Mia con una clase nueva. Veintidós niños. Una adulta.'),
      { who: 'Leo (4)', en: 'Are you the teacher?', es: '¿Tú eres la profe?' },
      { who: 'mia', en: "Yes! I'm Miss Mia.", es: '¡Sí! Soy la señorita Mia.' },
      { who: 'Leo (4)', en: 'How old are you?', es: '¿Cuántos años tienes?' },
      { who: 'mia', en: "That's a secret.", es: 'Es un secreto.' },
      { who: 'Leo (4)', en: 'Are you one hundred?', es: '¿Tienes cien?' },
      { who: 'mia', en: 'No. But today I feel like it.', es: 'No. Pero hoy me siento como si los tuviera.' },
      { who: 'Leo (4)', en: 'Can I go home now?', es: '¿Me puedo ir a casa ya?' },
      { who: 'mia', en: "It's 8:05. No. But I understand you.", es: 'Son las 8:05. No. Pero te entiendo.' },
    ],
    notes: [
      ['How old are you?', '¿Cuántos años tienes? (en inglés se usa «be»: «I am 30»).'],
      ['I feel like it', 'Me siento así. Ojo: «I feel like a coffee» = me apetece un café.'],
      ['Can I go home now?', '¿Me puedo ir a casa ya?'],
    ],
    question: {
      q: 'What does Mia mean by "today I feel like it"?',
      options: ['She feels very old and tired today.', 'She is really one hundred years old.', 'She wants to go home.', 'She wants a coffee.'],
      answer: 0,
      explain: 'Responde a «¿tienes cien años?»: no los tiene, pero hoy se siente así de cansada. Y a las 8:05 de un lunes, también entiende las ganas de irse a casa.',
    },
  },
  {
    id: 'st-office-2', type: 'office', level: 'intermediate', tier: 3,
    title: 'Circle Back',
    logline: 'En la revista de Emma, su editor habla un idioma propio: el inglés de las reuniones.',
    lines: [
      N("The magazine. Emma's editor, Grant, loves meetings. And meeting words.", 'La revista. A Grant, el editor de Emma, le encantan las reuniones. Y las palabras de reunión.'),
      { who: 'Grant', en: "Quick sync. Let's touch base on the cover story.", es: 'Un momento rápido. Pongámonos al día con el reportaje de portada.' },
      { who: 'emma', en: 'I sent you the draft on Monday.', es: 'Te mandé el borrador el lunes.' },
      { who: 'Grant', en: "Great. Let's circle back on that.", es: 'Genial. Lo retomamos más adelante.' },
      { who: 'emma', en: "We are circling, Grant. We've been circling since Monday.", es: 'Estamos dando vueltas, Grant. Llevamos dando vueltas desde el lunes.' },
      { who: 'Grant', en: "Okay. Let's take it offline.", es: 'Vale. Hablémoslo aparte.' },
      { who: 'emma', en: "We are offline. We're in the kitchen.", es: 'Ya estamos aparte. Estamos en la cocina.' },
      { who: 'Grant', en: "Perfect. Then let's grab a coffee and touch base.", es: 'Perfecto. Entonces vamos a por un café y nos ponemos al día.' },
    ],
    notes: [
      ['Touch base', 'Hablar un momento para ponerse al día.'],
      ['Circle back', 'Retomar un tema más tarde. A menudo significa «no decidir nada ahora».'],
      ['Take it offline', 'Hablarlo aparte, fuera de la reunión.'],
      ['Draft', 'Borrador.'],
    ],
    question: {
      q: 'Why does Emma say "We are circling"?',
      options: ['She is annoyed: "circle back" keeps delaying a decision.', 'They are literally walking in circles.', 'She wants a round table.', 'She loves long meetings.'],
      answer: 0,
      explain: 'Emma juega con el sentido literal de «circle» (dar vueltas): llevan desde el lunes sin decidir nada. Lo mismo con «offline»: ya están fuera de la reunión. Se ríe de la jerga de oficina.',
    },
  },
  {
    id: 'st-office-3', type: 'office', level: 'advanced', tier: 4,
    title: 'The Critic',
    logline: 'Una crítica gastronómica famosa cena en el restaurante de Daniel. Daniel espera en la puerta de la cocina.',
    lines: [
      N("Daniel's restaurant. A famous food critic finishes her meal. Daniel waits by the kitchen door.", 'El restaurante de Daniel. Una crítica gastronómica famosa termina de cenar. Daniel espera junto a la puerta de la cocina.'),
      { who: 'Critic', en: 'The soup was... ambitious.', es: 'La sopa era… ambiciosa.' },
      { who: 'daniel', en: 'Ambitious good, or ambitious bad?', es: '¿Ambiciosa en plan bien o en plan mal?' },
      { who: 'Critic', en: "Let's say it had a lot of confidence.", es: 'Digamos que tenía mucha seguridad en sí misma.' },
      { who: 'daniel', en: 'Thank you!', es: '¡Gracias!' },
      { who: 'Waiter', en: "(quietly) Chef, I don't think that was a compliment.", es: '(en voz baja) Chef, no creo que eso fuera un cumplido.' },
      { who: 'Critic', en: 'The dessert, however... that was something else.', es: 'El postre, en cambio… eso fue otra cosa.' },
      { who: 'daniel', en: 'Something else good, or something else bad?', es: '¿Otra cosa buena o otra cosa mala?' },
      { who: 'Critic', en: 'Read the review on Sunday.', es: 'Lea la crítica el domingo.' },
      { who: 'daniel', en: "I'm going to need a very strong drink. And a smaller soup.", es: 'Voy a necesitar una copa muy fuerte. Y una sopa más pequeña.' },
    ],
    notes: [
      ['Ambitious', 'En una crítica: se ha arriesgado demasiado. Eufemismo de «no ha salido bien».'],
      ['It had a lot of confidence', 'Elogio con trampa: mucha seguridad… y poco acierto.'],
      ['Something else', '«Otra cosa», algo fuera de lo normal. Puede ser muy bueno o muy malo.'],
      ['Review', 'Crítica, reseña.'],
    ],
    question: {
      q: 'What did the critic really think of the soup?',
      options: ["It tried too hard and it didn't work.", 'It was the best soup she ever had.', 'It was too small.', 'It was cold.'],
      answer: 0,
      explain: 'Los críticos rara vez dicen «está malo». «Ambitious» y «a lot of confidence» suenan bien, pero esconden una crítica. Daniel lo entiende al final: por eso habla de una sopa más pequeña.',
    },
  },

  /* ───────── AWKWARD ───────── */
  {
    id: 'st-awkward-1', type: 'awkward', level: 'easy', tier: 2,
    title: 'Hi, Mark',
    logline: 'Jake conoce al novio nuevo de Emma. Le cuesta un poquito su nombre.',
    lines: [
      N("Jake meets Emma's new boyfriend at the café.", 'Jake conoce al novio nuevo de Emma en la cafetería.'),
      { who: 'emma', en: 'Jake, this is Matt.', es: 'Jake, este es Matt.' },
      { who: 'jake', en: 'Hi, Mark! Nice to meet you.', es: '¡Hola, Mark! Encantado.' },
      { who: 'Matt', en: "It's Matt.", es: 'Me llamo Matt.' },
      { who: 'jake', en: 'Sorry! Hi, Matt.', es: '¡Perdona! Hola, Matt.' },
      N('Ten minutes later.', 'Diez minutos después.'),
      { who: 'jake', en: 'So, Mark, what do you do?', es: 'Bueno, Mark, ¿a qué te dedicas?' },
      { who: 'emma', en: 'Jake.', es: 'Jake.' },
      { who: 'jake', en: "I know, I know. My brain heard it. My mouth didn't.", es: 'Ya, ya. Mi cerebro lo ha oído. Mi boca no.' },
    ],
    notes: [
      ['This is Matt', 'Te presento a Matt. Para presentar a alguien se usa «this is».'],
      ["It's Matt", 'Me llamo Matt. La forma natural y rápida de corregir un nombre.'],
      ['Sorry!', 'Perdona. Para disculparte por un error pequeño.'],
    ],
    question: {
      q: 'Why does Jake say "My mouth didn\'t"?',
      options: ['He is joking: he knows the name, but he keeps saying it wrong.', 'His mouth hurts.', "He can't hear well.", "He doesn't like Matt."],
      answer: 0,
      explain: 'Jake se excusa con humor: «mi cerebro lo oyó, mi boca no». Reconoce el error sin dramatizar. Típica salida de quien mete la pata con encanto.',
    },
  },
  {
    id: 'st-awkward-2', type: 'awkward', level: 'intermediate', tier: 3,
    title: 'Wrong Chat',
    logline: 'Mia manda un mensaje sobre un padre del colegio. Al chat equivocado: el de los padres del colegio.',
    lines: [
      N('Mia sends a message about a parent. To the wrong chat. The parents\' group chat.', 'Mia manda un mensaje sobre un padre. Al chat equivocado. El grupo de padres.'),
      { who: 'mia', en: '(text) "Max\'s dad just asked if nap time is optional. For him."', es: '(mensaje) «El padre de Max acaba de preguntar si la siesta es opcional. Para él».' },
      { who: 'sarah', en: 'Mia. Which chat did you send that to?', es: 'Mia. ¿A qué chat lo has mandado?' },
      { who: 'mia', en: 'Our chat. Obviously.', es: 'Al nuestro. Obviamente.' },
      { who: 'sarah', en: 'Check again.', es: 'Vuelve a mirar.' },
      { who: 'mia', en: 'Oh no. Oh no, no, no.', es: 'Ay, no. Ay, no, no, no.' },
      { who: 'sarah', en: 'Deep breaths. Can you delete it?', es: 'Respira hondo. ¿Puedes borrarlo?' },
      { who: 'mia', en: 'Fourteen parents have seen it. One replied with a thumbs-up.', es: 'Lo han visto catorce padres. Uno ha respondido con un pulgar arriba.' },
      { who: 'sarah', en: "Max's dad?", es: '¿El padre de Max?' },
      { who: 'mia', en: "Max's dad.", es: 'El padre de Max.' },
    ],
    notes: [
      ['Check again', 'Vuelve a mirar, compruébalo otra vez.'],
      ['Deep breaths', 'Respira hondo. Lo que se dice a alguien que entra en pánico.'],
      ['Thumbs-up', 'Pulgar arriba, el «me gusta» de los chats.'],
      ['Nap time', 'La hora de la siesta (en el cole).'],
    ],
    question: {
      q: 'Why is the thumbs-up from Max\'s dad funny?',
      options: ['The joke was about him, and he "liked" it.', 'He sent the message by mistake.', "He is Mia's boyfriend.", "He didn't read the message."],
      answer: 0,
      explain: 'El mensaje se reía de él, y él responde con un «me gusta». No se sabe si no lo ha pillado o si tiene muy buen humor; esa duda es lo que lo hace tan incómodo.',
    },
  },
  {
    id: 'st-awkward-3', type: 'awkward', level: 'advanced', tier: 5,
    title: 'The Elevator Pitch',
    logline: 'Alex se queda en un ascensor con la directora de su empresa. Cuarenta pisos. Treinta segundos.',
    lines: [
      N("Alex is in an elevator with his company's CEO. Floor 1 to 40. About thirty seconds.", 'Alex está en un ascensor con la directora general de su empresa. Del piso 1 al 40. Unos treinta segundos.'),
      { who: 'CEO', en: "You're on the security team, right? Give me your elevator pitch.", es: 'Eres del equipo de seguridad, ¿no? Véndeme tu idea en treinta segundos.' },
      { who: 'alex', en: "We're in an elevator. So technically, this is just a pitch.", es: 'Estamos en un ascensor. Así que, técnicamente, esto es solo un discurso.' },
      { who: 'CEO', en: '...Okay. What keeps you up at night?', es: '…Vale. ¿Qué te quita el sueño?' },
      { who: 'alex', en: 'Honestly? Your password is your dog\'s name.', es: '¿Sinceramente? Que tu contraseña sea el nombre de tu perro.' },
      { who: 'CEO', en: "How do you know my dog's name?", es: '¿Cómo sabes cómo se llama mi perro?' },
      { who: 'alex', en: "That's exactly my point.", es: 'A eso me refiero exactamente.' },
      N('The doors open. Silence.', 'Se abren las puertas. Silencio.'),
      { who: 'CEO', en: "Let's set up a meeting.", es: 'Organicemos una reunión.' },
    ],
    notes: [
      ['Elevator pitch', 'Presentación de una idea en 30 segundos, lo que dura un viaje en ascensor. Alex lo toma al pie de la letra.'],
      ['What keeps you up at night?', '¿Qué te quita el sueño? ¿Qué te preocupa de verdad?'],
      ["That's exactly my point", 'A eso me refiero. Justo eso quería demostrar.'],
      ['Set up a meeting', 'Organizar una reunión.'],
    ],
    question: {
      q: 'What does Alex mean by "That\'s exactly my point"?',
      options: ["If he knows her dog's name, anyone can guess her password.", 'He is friends with her dog.', 'He wants a dog too.', 'He wants a promotion.'],
      answer: 0,
      explain: 'Si Alex sabe cómo se llama el perro (está en sus redes), cualquiera puede adivinar la contraseña. La pregunta de ella le da la razón. Humor seco: no explica, deja que ella llegue sola.',
    },
  },

  /* ───────── SARCASM ───────── */
  {
    id: 'st-sarcasm-1', type: 'sarcasm', level: 'easy', tier: 2,
    title: 'Picnic Weather',
    logline: 'Domingo de pícnic en Central Park. Empieza a llover. Mucho.',
    lines: [
      N('Sunday. The gang has a picnic in Central Park. It starts to rain. A lot.', 'Domingo. El grupo hace un pícnic en Central Park. Empieza a llover. Mucho.'),
      { who: 'jake', en: 'Okay! Picnic time!', es: '¡Venga! ¡Hora del pícnic!' },
      { who: 'sarah', en: "It's raining, Jake.", es: 'Está lloviendo, Jake.' },
      { who: 'jake', en: "It's just a little rain.", es: 'Es solo un poco de lluvia.' },
      N('Thunder.', 'Un trueno.'),
      { who: 'daniel', en: 'Oh, great. My sandwiches love water.', es: 'Genial. A mis sándwiches les encanta el agua.' },
      { who: 'mia', en: 'Perfect day for a picnic.', es: 'Día perfecto para un pícnic.' },
      { who: 'jake', en: 'See? Mia agrees with me!', es: '¿Veis? ¡Mia está de acuerdo conmigo!' },
      { who: 'mia', en: "Jake. I don't.", es: 'Jake. No lo estoy.' },
    ],
    notes: [
      ['Oh, great', 'Genial… dicho con sarcasmo: qué desastre.'],
      ['Perfect day for...', 'Día perfecto para… Con lluvia, significa lo contrario.'],
      ['Agree with', 'Estar de acuerdo con alguien.'],
    ],
    question: {
      q: 'Does Mia think it is a good day for a picnic?',
      options: ["No. She's being sarcastic.", 'Yes, she loves the rain.', 'Yes, she wants more sandwiches.', "She doesn't know."],
      answer: 0,
      explain: 'Sarcasmo básico: con un trueno de fondo, «día perfecto para un pícnic» significa «qué desastre». Jake no lo pilla y Mia se lo tiene que aclarar.',
    },
  },
  {
    id: 'st-sarcasm-2', type: 'sarcasm', level: 'intermediate', tier: 3,
    title: 'Thanks for the Heads-Up',
    logline: 'Las 19:00 en el restaurante de Daniel. Entra un grupo de veinte personas. Nadie se lo había dicho.',
    lines: [
      N("Daniel's restaurant, 7 p.m. A group of twenty walks in. Nobody told Daniel.", 'Restaurante de Daniel, 19:00. Entra un grupo de veinte. Nadie había avisado a Daniel.'),
      { who: 'daniel', en: 'Twenty people? Now? Who booked this?', es: '¿Veinte personas? ¿Ahora? ¿Quién ha reservado esto?' },
      { who: 'Waiter', en: 'Your business partner. Last week.', es: 'Tu socio. La semana pasada.' },
      { who: 'daniel', en: 'Oh, wonderful. Thanks for the heads-up. Really. Very early.', es: 'Ah, maravilloso. Gracias por avisar. De verdad. Con mucha antelación.' },
      { who: 'Waiter', en: 'Should I tell them to wait?', es: '¿Les digo que esperen?' },
      { who: 'daniel', en: "No, no. Let's cook for twenty with five tomatoes. I love a challenge.", es: 'No, no. Cocinemos para veinte con cinco tomates. Me encantan los retos.' },
      { who: 'Waiter', en: 'Really?', es: '¿En serio?' },
      { who: 'daniel', en: 'No. Go buy tomatoes. Run.', es: 'No. Ve a comprar tomates. Corre.' },
    ],
    notes: [
      ['Heads-up', 'Aviso. «Give me a heads-up» = avísame antes.'],
      ['Thanks for the heads-up', 'Gracias por avisar. Dicho tarde y con tono plano = sarcasmo.'],
      ['Booked', 'Reservado (book = reservar).'],
      ['I love a challenge', 'Me encantan los retos. Aquí, irónico.'],
    ],
    question: {
      q: 'How does Daniel really feel?',
      options: ['Stressed and annoyed that nobody warned him.', 'Happy: he loves big groups.', 'He wants the group to leave.', "He doesn't like tomatoes."],
      answer: 0,
      explain: 'Todo lo que dice suena positivo («wonderful», «I love a challenge»), pero es sarcasmo: le han avisado tarde y no tiene ingredientes. El «Really?» del camarero le obliga a decirlo claro.',
    },
  },
  {
    id: 'st-sarcasm-3', type: 'sarcasm', level: 'advanced', tier: 4,
    title: '2 A.M. Group Chat',
    logline: 'Las dos de la mañana. Emma no puede dormir. El resto del grupo, tampoco.',
    lines: [
      N("Group chat, 2 a.m. Emma can't sleep.", 'Chat del grupo, las dos de la mañana. Emma no puede dormir.'),
      { who: 'emma', en: 'Is anyone awake?', es: '¿Alguien despierto?' },
      { who: 'alex', en: 'Technically, yes. Emotionally, no.', es: 'Técnicamente, sí. Emocionalmente, no.' },
      { who: 'jake', en: "I'm up! Writing a song about my landlord. It's angry jazz.", es: '¡Yo sí! Estoy escribiendo una canción sobre mi casero. Es jazz cabreado.' },
      { who: 'sarah', en: 'At the hospital. A guy ate a candle. He thought it was cheese.', es: 'En el hospital. Un tío se ha comido una vela. Creía que era queso.' },
      { who: 'emma', en: 'Wait, are you at work right now?', es: 'Espera, ¿estás trabajando ahora mismo?' },
      { who: 'sarah', en: "No, I'm at the hospital for fun. It's my favorite club. Yes, Emma. Work.", es: 'No, estoy en el hospital por diversión. Es mi discoteca favorita. Sí, Emma. Trabajando.' },
      { who: 'emma', en: 'Okay, Captain Obvious here. Go save the candle guy.', es: 'Vale, aquí la capitana Obvia. Ve a salvar al de la vela.' },
    ],
    notes: [
      ['Technically, yes. Emotionally, no.', 'Humor seco: estar despierto no es lo mismo que estar «presente».'],
      ["I'm up", 'Estoy despierto/a (no «estoy arriba»).'],
      ['For fun', 'Por diversión. Aquí, sarcasmo puro.'],
      ['Captain Obvious', 'El capitán Obvio: quien dice algo evidente. Emma se lo llama a sí misma.'],
    ],
    question: {
      q: 'Why does Sarah say "I\'m at the hospital for fun"?',
      options: ["She's being sarcastic: obviously she's working.", 'She really enjoys hospitals at night.', 'She is a patient.', 'She is at a club.'],
      answer: 0,
      explain: 'Emma pregunta algo evidente y Sarah contesta con lo contrario de la verdad («por diversión», «mi discoteca favorita») para remarcar lo obvio. Emma lo pilla y se ríe de sí misma: «Captain Obvious».',
    },
  },

  /* ───────── EVERYDAY ───────── */
  {
    id: 'st-everyday-1', type: 'everyday', level: 'easy', tier: 1,
    title: 'The Yogurt',
    logline: 'Sábado por la mañana en casa de Jake y Alex. Alex abre la nevera. Falta algo.',
    lines: [
      N("Saturday morning at Jake and Alex's apartment. Alex opens the fridge.", 'Sábado por la mañana en el piso de Jake y Alex. Alex abre la nevera.'),
      { who: 'alex', en: 'Jake, where is my yogurt?', es: 'Jake, ¿dónde está mi yogur?' },
      { who: 'jake', en: 'What yogurt?', es: '¿Qué yogur?' },
      { who: 'alex', en: 'The yogurt with my name on it.', es: 'El yogur que tiene mi nombre escrito.' },
      { who: 'jake', en: 'Oh. That yogurt.', es: 'Ah. Ese yogur.' },
      { who: 'alex', en: 'Did you eat it?', es: '¿Te lo has comido?' },
      { who: 'jake', en: 'Technically, it was a very small yogurt.', es: 'Técnicamente, era un yogur muy pequeño.' },
      { who: 'alex', en: 'That is not a no.', es: 'Eso no es un no.' },
    ],
    notes: [
      ['With my name on it', 'Con mi nombre escrito. Típico en neveras compartidas.'],
      ['Technically', 'Técnicamente. La palabra favorita para excusarse.'],
      ['That is not a no', 'Eso no es un no (o sea: sí, te lo has comido).'],
    ],
    question: {
      q: 'What does Alex understand?',
      options: ['Jake ate the yogurt.', 'Jake bought a new yogurt.', 'The yogurt was too small to find.', "Jake doesn't know about any yogurt."],
      answer: 0,
      explain: 'Jake no lo niega: solo dice que era pequeño. Alex, lógico como siempre, lo traduce: si no dices «no», es «sí».',
    },
  },
  {
    id: 'st-everyday-2', type: 'everyday', level: 'intermediate', tier: 3,
    title: 'A Little Something',
    logline: 'Daniel invita al grupo a cenar a su piso nuevo. «Algo sencillo», dice.',
    lines: [
      N("Daniel's first dinner party in his new apartment.", 'Primera cena de Daniel en su piso nuevo.'),
      { who: 'daniel', en: 'Come in! Make yourselves at home.', es: '¡Pasad! Estáis en vuestra casa.' },
      N('Jake sits on the kitchen counter.', 'Jake se sienta en la encimera de la cocina.'),
      { who: 'daniel', en: 'Not that at home.', es: 'No tan en vuestra casa.' },
      { who: 'mia', en: 'Can I help with anything?', es: '¿Te ayudo con algo?' },
      { who: 'daniel', en: "No. Sit. Don't touch anything. Enjoy.", es: 'No. Siéntate. No toques nada. Disfruta.' },
      { who: 'emma', en: "What's for dinner?", es: '¿Qué hay de cena?' },
      { who: 'daniel', en: 'Just a little something I threw together.', es: 'Nada, una cosita que he preparado en un momento.' },
      { who: 'sarah', en: "It's eleven courses, Daniel.", es: 'Son once platos, Daniel.' },
      { who: 'daniel', en: 'Eleven little somethings.', es: 'Once cositas.' },
    ],
    notes: [
      ['Make yourselves at home', 'Estáis en vuestra casa. Hospitalidad… con límites.'],
      ['Something I threw together', 'Algo que he preparado en un momento. Falsa modestia típica.'],
      ["What's for dinner?", '¿Qué hay de cena?'],
      ['Courses', 'Platos de un menú (primero, segundo, postre…).'],
    ],
    question: {
      q: 'What is funny about "a little something I threw together"?',
      options: ['Daniel says it was easy, but he cooked eleven dishes.', 'Daniel threw the food on the table.', 'The dinner is very small.', 'Daniel bought the food.'],
      answer: 0,
      explain: '«Throw together» = preparar algo rápido, sin esfuerzo. Daniel lo dice por modestia, pero son once platos. Sarah lo desmonta en tres palabras y él insiste: «once cositas».',
    },
  },
  {
    id: 'st-everyday-3', type: 'everyday', level: 'advanced', tier: 4,
    title: 'Ballpark',
    logline: 'Enero. La calefacción de Mia y Emma no funciona. Por fin contesta el casero.',
    lines: [
      N("January. Mia and Emma's heater is broken. Their landlord, Mr. Kowalski, finally answers.", 'Enero. La calefacción de Mia y Emma está rota. Su casero, el señor Kowalski, por fin contesta.'),
      { who: 'Mr. Kowalski', en: "I'll get to it when I get to it.", es: 'Ya me pondré cuando me ponga.' },
      { who: 'emma', en: "It's nine degrees in here.", es: 'Aquí dentro estamos a nueve grados.' },
      { who: 'Mr. Kowalski', en: 'Fahrenheit or Celsius?', es: '¿Fahrenheit o Celsius?' },
      { who: 'emma', en: 'Does it matter? I can see my breath.', es: '¿Importa? Veo el vaho al respirar.' },
      { who: 'Mr. Kowalski', en: 'Wear a sweater.', es: 'Poneos un jersey.' },
      { who: 'mia', en: "We're wearing three. The cat is wearing one.", es: 'Llevamos tres. El gato lleva uno.' },
      { who: 'Mr. Kowalski', en: "Fine. I'll send someone tomorrow. Or Thursday. Ballpark.", es: 'Vale. Mando a alguien mañana. O el jueves. Más o menos.' },
      { who: 'emma', en: '"Ballpark" is not a day of the week.', es: '«Más o menos» no es un día de la semana.' },
    ],
    notes: [
      ["I'll get to it when I get to it", 'Ya lo haré cuando pueda: sin fecha ni compromiso.'],
      ['I can see my breath', 'Veo el vaho al respirar: hace muchísimo frío.'],
      ['Ballpark', 'Aproximadamente. De «ballpark figure» (cifra aproximada), una expresión que viene del béisbol.'],
      ['Fahrenheit or Celsius?', 'En EE. UU. se usa Fahrenheit: 9 °F son unos −13 °C.'],
    ],
    question: {
      q: 'What does Emma mean by "Ballpark is not a day of the week"?',
      options: ['She wants a real, specific day, not an approximation.', 'She wants to go to a baseball game.', "She doesn't know the days in English.", 'She thinks Thursday is too late.'],
      answer: 0,
      explain: '«Ballpark» significa «aproximadamente»: el casero no se compromete a nada. Emma le contesta tomando la palabra al pie de la letra para exigir una fecha concreta. Además, en Fahrenheit, 9 grados es congelarse.',
    },
  },
];

export const STORY_BY_ID: Record<string, Story> = Object.fromEntries(STORIES.map((s) => [s.id, s]));

/** Reading level recommended for an English level (SIDEYE tier). */
export const readingLevelFor = (tier: Tier): ReadingLevel => (tier <= 2 ? 'easy' : tier === 3 ? 'intermediate' : 'advanced');

/** A different episode every day, at the reader's level. */
export function storyOfTheDay(day: string, level: ReadingLevel): Story {
  const pool = STORIES.filter((s) => s.level === level);
  const n = Number(day.replace(/-/g, '')) || 0;
  return pool[n % pool.length];
}
