import { useState } from 'react';

import Car from './Car';

const START = [
  'yellow', null, 'white', 'pink',
  'orange', 'sky', null, 'white',
];
const PAINT = ['yellow', 'sky', 'white', 'pink', 'orange', 'yellow', 'pink', 'white'];

// A small working drawing of what NordLot does: count the free spots.
export default function SpotFinder() {
  const [taken, setTaken] = useState(() => START.map(Boolean));
  const free = taken.filter((t) => !t).length;

  const toggle = (i) =>
    setTaken((now) => now.map((t, n) => (n === i ? !t : t)));

  return (
    <div className="finder">
      <p className="finder-count" aria-live="polite">
        <span className="finder-number">{free}</span>{' '}
        {free === 1 ? 'spot free' : 'spots free'}
      </p>
      <div className="finder-lot">
        {taken.map((isTaken, i) => (
          <button
            key={i}
            type="button"
            className="spot"
            aria-pressed={isTaken}
            aria-label={`Spot ${i + 1}, ${isTaken ? 'taken' : 'free'}`}
            onClick={() => toggle(i)}
          >
            <span className="spot-inner">
              <span className="spot-free">Free</span>
              <Car color={START[i] ?? PAINT[i]} className="spot-car" />
            </span>
          </button>
        ))}
      </div>
      <p className="note">
        Tap a spot to park a car or move it. This is a drawing, not live data.
      </p>
    </div>
  );
}
