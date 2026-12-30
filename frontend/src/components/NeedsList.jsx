import { useState } from 'react';

const NEEDS = ['Warm socks', 'Baby formula', 'Hot meals for ten'];

// A small working drawing of what CommonGround does: a need gets claimed.
export default function NeedsList() {
  const [claimed, setClaimed] = useState([]);

  const toggle = (need) =>
    setClaimed((now) =>
      now.includes(need) ? now.filter((n) => n !== need) : [...now, need]
    );

  return (
    <div className="needs">
      <ul>
        {NEEDS.map((need) => {
          const isClaimed = claimed.includes(need);
          return (
            <li key={need} className={isClaimed ? 'need is-claimed' : 'need'}>
              <span className="need-name">{need}</span>
              <span className="need-state" aria-live="polite">
                {isClaimed ? 'On its way' : 'Needed'}
              </span>
              <button
                type="button"
                className="btn"
                onClick={() => toggle(need)}
                aria-label={
                  isClaimed ? `Undo, ${need}` : `I’ll bring it, ${need}`
                }
              >
                <span>{isClaimed ? 'Undo' : 'I’ll bring it'}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="note">Example needs, not live requests.</p>
    </div>
  );
}
