// SIDEYE sitcom direction on an iPhone viewport: Today, Stories, cast in games (run: bash tests/run-gang-tests.sh).
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium, devices } = require('playwright');

const BASE = (process.env.BASE || 'http://localhost:18798') + '/?e2e';
const OUT = process.env.OUT || '.';
let failed = 0;
const check = (name, ok, detail = '') => {
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`);
};
const CAST = ['Mia', 'Jake', 'Sarah', 'Alex', 'Emma', 'Daniel'];

const b = await chromium.launch();
const ctx = await b.newContext({ ...devices['iPhone 13'] });
const p = await ctx.newPage();
const errors = [];
p.on('pageerror', (e) => errors.push(e.message));
const shot = (n) => p.screenshot({ path: `${OUT}/${n}.png` });
const st = () => p.evaluate(() => { const s = window.__store.getState(); return { tokens: s.tokens, xp: s.xp, lock: s.reviewLock, screen: s.screen }; });

await p.goto(BASE);
await p.getByRole('button', { name: /Empezar/ }).click();
await p.getByRole('button', { name: /Saltar/ }).click();
await p.fill('#ob-name', 'Gang');
await p.getByRole('button', { name: /Entrar/ }).click();
await p.locator('.nav').waitFor();
await p.waitForFunction(() => !!window.__store);
const before = await st();

// Today
const who = await p.locator('.dl-who').innerText().catch(() => '');
check('Daily Line firmada por un personaje del grupo', CAST.some((n) => who.includes(n)), who);
const tonight = await p.locator('.tonight').innerText();
check('Hoy muestra "Tonight on SIDEYE" con un episodio', /Tonight on SIDEYE/i.test(tonight), tonight.split('\n').slice(0, 2).join(' · '));
await p.locator('.tonight').scrollIntoViewIfNeeded();
await shot('g-today');

// Story from Today
await p.locator('.tonight').click();
await p.locator('.screen.story').waitFor();
const title = await p.locator('.story-h').innerText();
check('El episodio del día se abre directamente', title.length > 2, title);
await p.locator('.story-line').first().click();
check('Tocar una frase muestra la traducción', (await p.locator('.story-es').count()) >= 1);
await shot('g-story');
for (let i = 0; i < 20 && (await p.locator('.story-after').count()) === 0; i++) {
  await p.getByRole('button', { name: /Continue/ }).click();
  await p.waitForTimeout(120);
}
check('Al final: expresiones clave y pregunta', (await p.locator('.story-notes li').count()) >= 3 && (await p.locator('.story-after .reading').count()) === 4);
const sInfo = await p.evaluate(() => window.__story);
await p.locator('.story-after .reading').nth(sInfo.order.indexOf(sInfo.answer)).click();
await p.locator('.story-verdict').waitFor();
check('Respuesta correcta → explicación del humor', /Nailed it/.test(await p.locator('.story-verdict').innerText()));
await p.locator('.story-verdict').scrollIntoViewIfNeeded();
await shot('g-story-end');
const after = await st();
check('Stories no toca XP, tokens ni bloqueo', after.tokens === before.tokens && after.xp === before.xp && JSON.stringify(after.lock) === JSON.stringify(before.lock));
await p.getByRole('button', { name: /Siguiente episodio/ }).click();
await p.waitForTimeout(300);
check('"Siguiente episodio" abre otro episodio', (await p.locator('.story-h').innerText()) !== title);
await p.getByRole('button', { name: 'Volver a Stories' }).click();

// Stories list
await p.locator('.story-list').waitFor();
check('Stories: 6 episodios por nivel', (await p.locator('.story-card').count()) === 6);
check('Nivel recomendado = Easy para quien empieza', (await p.locator('.rl-chip.on').innerText()).includes('Easy'));
check('El episodio leído queda marcado como visto', (await p.locator('.story-seen').count()) >= 1);
await shot('g-stories');
for (const lv of ['Intermediate', 'Advanced']) {
  await p.locator('.rl-chip', { hasText: lv }).click();
  check(`Nivel ${lv}: 6 episodios`, (await p.locator('.story-card').count()) === 6);
}
await p.locator('.gang-strip').click();
await p.locator('.cast-sheet').waitFor();
await p.waitForTimeout(400);
const castTxt = await p.locator('.cast-list').innerText();
check('The Gang: ficha con los seis', CAST.every((n) => castTxt.includes(n)));
await shot('g-cast');
await p.keyboard.press('Escape');
await p.waitForTimeout(300);

// persisted
await p.reload();
await p.waitForFunction(() => !!window.__store);
const seen = await p.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('sideye-stories-v1') || '{}').state?.seen || {}).length);
check('Los episodios vistos se conservan al recargar', seen >= 1, `${seen}`);

// Games: cast in What Would You Say / Twist / Voice
await p.evaluate(() => window.__store.getState().go('games'));
await p.locator('.screen.games').waitFor();
await p.waitForTimeout(400);
check('Juegos muestra SIDEYE Stories', (await p.locator('.stories-card').count()) === 1);
await p.evaluate(() => window.__store.getState().start({ kind: 'practice', mode: 'reply' }));
await p.locator('.chat-head b').waitFor();
const name = await p.locator('.chat-head b').innerText();
check('What Would You Say: habla una persona con nombre y avatar', name.length > 1 && (await p.locator('.chat-head .gang-av').count()) === 1, name);
await shot('g-reply');
await p.evaluate(() => window.__store.getState().quit());
await p.waitForTimeout(300);
await p.evaluate(() => window.__store.getState().start({ kind: 'twist' }));
await p.locator('.screen.twist .cue').first().waitFor();
await p.waitForTimeout(2500);
const speakers = await p.locator('.screen.twist .speaker').allInnerTexts();
check('Unexpected Twist: el grupo aparece en las escenas', speakers.some((t) => CAST.some((n) => t.toLowerCase().includes(n.toLowerCase()))), speakers.join(' / '));
await shot('g-twist');
await p.evaluate(() => window.__store.getState().quit());
await p.waitForTimeout(300);
await p.evaluate(() => window.__store.getState().start({ kind: 'voice' }));
await p.getByRole('button', { name: /Empezar/ }).click();
await p.locator('.voice-who').waitFor({ timeout: 8000 }).catch(async () => { await shot('g-voice-fail'); });
const vw = await p.locator('.voice-who').innerText();
check('Voice Acting: la frase la dice alguien del grupo', CAST.some((n) => vw.includes(n)), vw);
await shot('g-voice');

check('Sin errores en la página', errors.length === 0, errors.join(' | '));
await b.close();
console.log(failed ? `\n${failed} FALLOS` : '\nTodo correcto.');
process.exit(failed ? 1 : 0);
