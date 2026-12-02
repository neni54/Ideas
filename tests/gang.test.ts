// SIDEYE sitcom direction: THE GANG, STORIES and the cast across every section (run: npm run test:gang).
import { ALL_LIST, chunkOf } from '../src/data/content';
import { CAST, isCastId } from '../src/data/cast';
import { SITCOM } from '../src/data/sitcom';
import { SCENES } from '../src/data/twists';
import { LINES } from '../src/data/voiceacting';
import { DAILY_LINES } from '../src/data/dailyline';
import { STORIES, STORY_TYPES, READING_LEVELS, storyOfTheDay } from '../src/data/stories';
import { tierOf } from '../src/data/levels';

let failed = 0;
const ok = (name: string, cond: boolean, extra = '') => {
  if (!cond) failed++;
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${extra ? `  (${extra})` : ''}`);
};

// 1. Cast
ok('The Gang: 6 personajes (Mia, Jake, Sarah, Alex, Emma, Daniel)', CAST.map((c) => c.name).join(',') === 'Mia,Jake,Sarah,Alex,Emma,Daniel');
ok('Cada personaje tiene oficio, descripción, forma de hablar y frase propia', CAST.every((c) => c.job && c.es && c.voice && c.line[0] && c.line[1]));

// 2. Phrases
const missing = ALL_LIST.filter((x) => !SITCOM[x.id]);
ok('Las 125 frases tienen situación con el grupo', missing.length === 0 && ALL_LIST.length === 125, missing.map((x) => x.id).join(','));
ok('Ninguna entrada apunta a una frase inexistente', Object.keys(SITCOM).every((id) => ALL_LIST.some((x) => x.id === id)));
ok('Los personajes de las frases son válidos', Object.values(SITCOM).every(([w]) => w === null || isCastId(w)));
const withGang = ALL_LIST.filter((x) => x.who).length;
ok('La mayoría de situaciones las protagoniza el grupo (≥ 75 %)', withGang / ALL_LIST.length >= 0.75, `${withGang}/125`);
const uses = Object.fromEntries(CAST.map((c) => [c.id, ALL_LIST.filter((x) => x.who === c.id).length]));
ok('Todos los personajes aparecen y ninguno acapara (≥ 8 y ≤ 30 cada uno)', Object.values(uses).every((n) => n >= 8 && n <= 30), JSON.stringify(uses));
ok('El inglés enseñado no cambia ([fragmento] y respuestas intactas)', ALL_LIST.every((x) => chunkOf(x.en) && (!x.reply || chunkOf(x.reply) === chunkOf(x.en))));
ok('Situaciones en español y frases dichas por el grupo no vacías', ALL_LIST.every((x) => x.scene.length > 20 && x.cue[0].length > 2));

// 3. Twist
ok('The Unexpected Twist: 41 escenas, ids únicos', SCENES.length === 41 && new Set(SCENES.map((s) => s.id)).size === 41);
const gangScenes = SCENES.filter((s) => [...s.lines.map((l) => l[0]), s.twist[0]].some((n) => CAST.some((c) => n.startsWith(c.name)))).length;
ok('La mayoría de escenas tienen a alguien del grupo', gangScenes >= 30, `${gangScenes}/41`);
ok('Escenas: respuesta válida y 4 opciones', SCENES.every((s) => s.options.length === 4 && s.answer >= 0 && s.answer <= 3));

// 4. Voice Acting
ok('Voice Acting: cada frase con personaje', LINES.every((l) => l.who && isCastId(l.who)));
ok('Voice Acting: cada interpretación con su momento del grupo', LINES.every((l) => l.deliveries.every((d) => d.scene && d.scene.length > 10)));

// 5. Daily Line
ok('Daily Line: 60 frases, todas firmadas por el grupo', DAILY_LINES.length === 60 && DAILY_LINES.every((l) => l.who && isCastId(l.who)));
const byTier = [1, 2, 3].map((t) => DAILY_LINES.filter((l) => l.tier === t).length).concat(DAILY_LINES.filter((l) => l.tier >= 4).length);
ok('Daily Line mantiene la proporción 4·3·2·1 (24·18·12·6)', byTier.join('·') === '24·18·12·6', byTier.join('·'));

// 6. Stories
ok('SIDEYE STORIES: 18 episodios = 6 tipos × 3 niveles de lectura', STORIES.length === 18 && STORY_TYPES.every((t) => READING_LEVELS.every((r) => STORIES.filter((s) => s.type === t.id && s.level === r.id).length === 1)));
ok('Stories: ids únicos', new Set(STORIES.map((s) => s.id)).size === STORIES.length);
ok('Stories: cada línea en inglés con traducción', STORIES.every((s) => s.lines.length >= 7 && s.lines.every((l) => l.en && l.es)));
ok('Stories: personajes válidos (grupo o secundarios con nombre)', STORIES.every((s) => s.lines.every((l) => l.who === '' || isCastId(l.who) || /^[A-Z]/.test(l.who))));
ok('Stories: cada episodio tiene a alguien del grupo', STORIES.every((s) => s.lines.some((l) => isCastId(l.who))));
const inStories = Object.fromEntries(CAST.map((c) => [c.id, STORIES.filter((s) => s.lines.some((l) => l.who === c.id)).length]));
ok('Stories: los seis personajes aparecen (≥ 4 episodios cada uno)', Object.values(inStories).every((n) => n >= 4), JSON.stringify(inStories));
ok('Stories: expresiones clave (≥ 3) y pregunta con 4 opciones', STORIES.every((s) => s.notes.length >= 3 && s.question.options.length === 4 && s.question.explain.length > 30));
ok('Stories: el nivel de lectura respeta el nivel de inglés', STORIES.every((s) => READING_LEVELS.find((r) => r.id === s.level)!.tiers.includes(s.tier)));
ok('Stories: el episodio del día respeta tu nivel', READING_LEVELS.every((r) => storyOfTheDay('2026-12-02', r.id).level === r.id));

// 7. Originality: nothing from the reference sitcoms (names, catchphrases, places, title format)
const text = JSON.stringify([CAST, SITCOM, SCENES, LINES, DAILY_LINES, STORIES, ALL_LIST.map((x) => [x.en, x.reply, x.cue, x.ex, x.scene])]);
const banned = /\b(Ross|Rachel|Monica|Chandler|Joey|Phoebe|Gunther|Janice|Sheldon|Leonard|Penny|Howard|Wolowitz|Koothrappali|Bernadette|Amy Farrah|Central Perk|Cheesecake Factory|Caltech|Bazinga|How you doin|we were on a break|smelly cat|soft kitty|PIVOT|The One Where|The One With|knock knock knock|my spot)\b/i;
const hit = text.match(banned);
ok('Contenido original: ningún personaje, frase célebre, lugar ni formato de título de las series de referencia', !hit, hit?.[0] ?? '');
ok('Inglés americano (sin favourite, colour, flatmate, mum, postcode, tyre…)', !/\b(favourite|colour|flatmate|Mum\b|postcode|tyre|civilisation|neighbour)\b/.test(JSON.stringify([SCENES, LINES, DAILY_LINES, STORIES].map((a) => JSON.stringify(a).replace(/"es":"[^"]*"|"explain":"[^"]*"/g, '')))));

// 8. Levels still hold
ok('Twist y Stories siguen teniendo nivel 1–5', SCENES.every((s) => tierOf(s) >= 1 && tierOf(s) <= 5) && STORIES.every((s) => s.tier >= 1 && s.tier <= 5));

console.log(failed ? `\n${failed} FALLOS` : '\nTodo correcto.');
process.exit(failed ? 1 : 0);
