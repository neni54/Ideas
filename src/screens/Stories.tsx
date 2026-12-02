import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { GangAvatar } from '../components/Gang';
import { CastSheet } from '../components/CastSheet';
import { LevelTag } from '../components/LevelTag';
import { Speak } from '../components/Speak';
import { Btn, Icon } from '../components/ui';
import { CAST, isCastId, CAST_BY_ID } from '../data/cast';
import { READING_LEVELS, STORIES, STORY_BY_ID, STORY_TYPES, readingLevelFor, type ReadingLevel, type Story } from '../data/stories';
import { TWIST_COLLECTIONS } from '../data/twists';
import { currentLevel } from '../engine/levelProgress';
import { useGame } from '../store/game';
import { useStories } from '../store/stories';

const LETTERS = 'ABCD';
const shuffle = <T,>(a: T[]) => a.map((v) => [Math.random(), v] as const).sort((x, y) => x[0] - y[0]).map(([, v]) => v);

/** Episode to open when the Stories screen mounts (e.g. "Tonight on SIDEYE" on Today). */
let pending: string | null = null;
export const openStoryNext = (id: string) => {
  pending = id;
};

export function Stories() {
  const s = useGame();
  const seen = useStories((x) => x.seen);
  const mine = readingLevelFor(currentLevel(s.cards).tier);
  const [level, setLevel] = useState<ReadingLevel>(mine);
  const [open, setOpen] = useState<string | null>(() => {
    const p = pending;
    pending = null;
    return p && STORY_BY_ID[p] ? p : null;
  });
  const [cast, setCast] = useState(false);
  if (typeof window !== 'undefined' && window.location.search.includes('e2e')) (window as unknown as { __stories: unknown }).__stories = { open: setOpen, level: setLevel };

  if (open) return <Episode story={STORY_BY_ID[open]} onClose={() => setOpen(null)} onNext={(id) => setOpen(id)} />;

  const list = STORIES.filter((x) => x.level === level);
  return (
    <div className="screen stories">
      <header className="stories-top">
        <button className="icon-btn" onClick={() => s.go('games')} aria-label="Volver a Juegos">
          <span className="flip-wrap">
            <Icon name="arrow" size={18} />
          </span>
        </button>
        <span className="eyebrow">SIDEYE Stories · {Object.keys(seen).filter((id) => STORY_BY_ID[id]).length}/{STORIES.length} vistos</span>
      </header>
      <h1 className="display">Tonight on SIDEYE.</h1>
      <p className="muted lead">Episodios cortos con el grupo. Lee en inglés, toca una frase para verla en español y descubre qué quería decir cada uno de verdad.</p>

      <button className="gang-strip" onClick={() => setCast(true)} aria-label="Conoce al grupo">
        <span className="gang-faces">
          {CAST.map((c) => (
            <GangAvatar key={c.id} who={c.id} size={30} />
          ))}
        </span>
        <span>
          <b>The Gang</b>
          <small>Conoce a los seis</small>
        </span>
        <Icon name="arrow" size={16} />
      </button>

      <div className="rl-chips" role="tablist" aria-label="Nivel de lectura">
        {READING_LEVELS.map((r) => (
          <button key={r.id} role="tab" aria-selected={level === r.id} className={`rl-chip ${level === r.id ? 'on' : ''}`} onClick={() => setLevel(r.id)}>
            {r.name}
            {r.id === mine && <small>Tu nivel</small>}
          </button>
        ))}
      </div>
      <p className="note">{READING_LEVELS.find((r) => r.id === level)!.es}</p>

      <ul className="story-list">
        {list.map((st, i) => {
          const col = TWIST_COLLECTIONS.find((c) => c.id === st.type)!;
          const type = STORY_TYPES.find((t) => t.id === st.type)!;
          const who = [...new Set(st.lines.map((l) => l.who).filter(isCastId))];
          return (
            <motion.li key={st.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
              <button className="story-card" style={{ ['--p1' as string]: col.colors[0], ['--p2' as string]: col.colors[1] }} onClick={() => setOpen(st.id)}>
                <span className="story-type">
                  {type.name} <LevelTag tier={st.tier} />
                  {seen[st.id] && (
                    <span className="story-seen">
                      <Icon name="check" size={12} /> Visto
                    </span>
                  )}
                </span>
                <b className="story-title">{st.title}</b>
                <small>{st.logline}</small>
                <span className="story-cast">
                  {who.map((w) => (
                    <GangAvatar key={w} who={w} size={20} />
                  ))}
                </span>
              </button>
            </motion.li>
          );
        })}
      </ul>
      <CastSheet open={cast} onClose={() => setCast(false)} />
    </div>
  );
}

function Episode({ story, onClose, onNext }: { story: Story; onClose: () => void; onNext: (id: string) => void }) {
  const markSeen = useStories((x) => x.markSeen);
  const [shown, setShown] = useState(Math.min(3, story.lines.length));
  const [es, setEs] = useState<Set<number>>(new Set());
  const [allEs, setAllEs] = useState(false);
  const [picked, setPicked] = useState<number | null>(null);
  const order = useMemo(() => shuffle([0, 1, 2, 3]), [story.id]);
  useEffect(() => {
    setShown(Math.min(3, story.lines.length));
    setEs(new Set());
    setPicked(null);
    window.scrollTo({ top: 0 });
  }, [story.id]);
  if (typeof window !== 'undefined' && window.location.search.includes('e2e')) (window as unknown as { __story: unknown }).__story = { id: story.id, answer: story.question.answer, order };

  const done = shown >= story.lines.length;
  const next = STORIES.filter((x) => x.level === story.level);
  const after = next[(next.findIndex((x) => x.id === story.id) + 1) % next.length];
  const col = TWIST_COLLECTIONS.find((c) => c.id === story.type)!;
  const toggle = (k: number) => setEs((p) => { const n = new Set(p); if (n.has(k)) n.delete(k); else n.add(k); return n; });
  const pick = (o: number) => {
    if (picked !== null) return;
    setPicked(o);
    markSeen(story.id, o === story.question.answer);
  };

  return (
    <div className="screen story" style={{ ['--p1' as string]: col.colors[0], ['--p2' as string]: col.colors[1] }}>
      <header className="stories-top">
        <button className="icon-btn" onClick={onClose} aria-label="Volver a Stories">
          <Icon name="x" size={18} />
        </button>
        <span className="eyebrow">
          {STORY_TYPES.find((t) => t.id === story.type)!.name} · {READING_LEVELS.find((r) => r.id === story.level)!.name}
        </span>
        <button className={`es-toggle ${allEs ? 'on' : ''}`} onClick={() => setAllEs((v) => !v)} aria-pressed={allEs}>
          ES
        </button>
      </header>
      <h1 className="story-h">{story.title}</h1>
      <p className="muted">{story.logline}</p>

      <div className="story-script">
        {story.lines.slice(0, shown).map((l, k) => {
          const c = isCastId(l.who) ? CAST_BY_ID[l.who] : null;
          const showEs = allEs || es.has(k);
          if (!l.who)
            return (
              <motion.p key={k} className="story-dir" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={() => toggle(k)}>
                {l.en}
                {showEs && <span className="story-es">{l.es}</span>}
              </motion.p>
            );
          return (
            <motion.div key={k} className="story-line" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} onClick={() => toggle(k)}>
              {c ? <GangAvatar who={c.id} size={30} /> : <GangAvatar name={l.who} size={30} />}
              <div>
                <span className="story-who">{c ? c.name : l.who}</span>
                <p className="story-en">
                  {l.en} <Speak clips={[{ text: l.en.replace(/^\([^)]*\)\s*/, ''), tone: 'casual', voice: k % 2 ? 'partner' : 'main' }]} slowButton={false} size="sm" />
                </p>
                <AnimatePresence>{showEs && <motion.p className="story-es" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>{l.es}</motion.p>}</AnimatePresence>
              </div>
            </motion.div>
          );
        })}
      </div>
      {!done && (
        <>
          <p className="note">Toca una frase para verla en español.</p>
          <Btn wide onClick={() => setShown((n) => n + 1)}>
            Continue <Icon name="arrow" size={14} />
          </Btn>
        </>
      )}

      {done && (
        <motion.section className="story-after" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="label">Expresiones clave</div>
          <ul className="story-notes">
            {story.notes.map(([en, es]) => (
              <li key={en}>
                <b>{en}</b>
                <span>{es}</span>
              </li>
            ))}
          </ul>
          <div className="label">¿Lo has pillado?</div>
          <p className="twist-question">{story.question.q}</p>
          <div className="readings">
            {order.map((o, k) => {
              const st = picked === null ? '' : o === story.question.answer ? 'right' : o === picked ? 'wrong' : 'dim';
              return (
                <button key={o} className={`reading ${st}`} disabled={picked !== null} onClick={() => pick(o)}>
                  <span className="reading-key">{LETTERS[k]}</span>
                  <span>{story.question.options[o]}</span>
                </button>
              );
            })}
          </div>
          {picked !== null && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`story-verdict ${picked === story.question.answer ? 'ok' : 'ko'}`}>
              <p>
                <b>{picked === story.question.answer ? 'Nailed it.' : 'Not quite.'}</b> {story.question.explain}
              </p>
              <div className="row-actions">
                <Btn variant="ghost" onClick={onClose}>
                  Volver
                </Btn>
                {after && after.id !== story.id && (
                  <Btn onClick={() => onNext(after.id)}>
                    Siguiente episodio <Icon name="arrow" size={14} />
                  </Btn>
                )}
              </div>
            </motion.div>
          )}
        </motion.section>
      )}
    </div>
  );
}
