import { CAST, CAST_BY_ID, type CastId } from '../data/cast';

const EXTRAS = ['Sam', 'Jordan', 'Riley', 'Morgan', 'Casey', 'Taylor'];

/** Who talks to you: a member of THE GANG, or an extra (a stranger, a date, a client…). */
export function speakerOf(x: { id: string; who?: CastId }) {
  const c = x.who ? CAST_BY_ID[x.who] : undefined;
  if (c) return { name: c.name, job: c.job, color: c.color, gang: true };
  return { name: EXTRAS[x.id.length % EXTRAS.length], job: '', color: '#3a3630', gang: false };
}

/** Monogram avatar in the SIDEYE palette. */
export function GangAvatar({ who, name, color, size = 34 }: { who?: CastId; name?: string; color?: string; size?: number }) {
  const c = who ? CAST_BY_ID[who] : undefined;
  const n = c?.name ?? name ?? '?';
  return (
    <span className="gang-av" style={{ width: size, height: size, fontSize: size * 0.42, ['--av' as string]: c?.color ?? color ?? '#3a3630' }} aria-hidden>
      {n[0]}
    </span>
  );
}

/** A script speaker: shows the avatar when the name belongs to THE GANG (e.g. "Alex", "Jake (text)"). */
export function Speaker({ name }: { name: string }) {
  const c = CAST.find((m) => name === m.name || name.startsWith(`${m.name} `));
  return (
    <span className={`speaker ${c ? 'speaker-gang' : ''}`}>
      {c && <GangAvatar who={c.id} size={18} />}
      {name}
    </span>
  );
}
