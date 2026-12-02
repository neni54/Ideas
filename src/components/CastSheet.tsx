import { CAST, PREMISE } from '../data/cast';
import { GangAvatar } from './Gang';
import { Sheet } from './ui';

/** Meet THE GANG: the six friends of SIDEYE. */
export function CastSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Sheet open={open} onClose={onClose} className="cast-sheet">
      <div className="eyebrow">The Gang · New York</div>
      <h2 className="serif-lg">Your new friends.</h2>
      <p className="muted">{PREMISE.es}</p>
      <ul className="cast-list">
        {CAST.map((c) => (
          <li key={c.id}>
            <GangAvatar who={c.id} size={44} />
            <div>
              <b>
                {c.name} <small>{c.job}</small>
              </b>
              <p>{c.es}</p>
              <p className="cast-line">
                “{c.line[0]}” <span>{c.line[1]}</span>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Sheet>
  );
}
