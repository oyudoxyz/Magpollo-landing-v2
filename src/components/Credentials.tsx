import React from 'react';
import { PROGRAMS } from '@/data/site';

/** Copies of the logo set in each half of the track: enough that one half outruns a wide screen. */
const REPEAT = 4;

/**
 * The programs band between the Product System definition and "Any of these sound familiar?": a
 * "Member of" eyebrow with the programs' logos drifting past beneath it, where a
 * headline would sit. The track holds two identical halves and slides
 * by exactly one half, so the loop has no seam. Screen readers get the list once; the
 * repeats are hidden from them. Styles are in motion.css (.marquee-*).
 */
const Credentials: React.FC = () => {
  const half = (copy: number) => (
    <ul className="marquee-half" aria-hidden={copy > 0 || undefined}>
      {Array.from({ length: REPEAT }, (_, r) =>
        PROGRAMS.map((p) => (
          <li key={`${r}-${p.name}`} className={r > 0 ? 'marquee-repeat' : undefined}>
            <img
              src={p.logo}
              alt={copy === 0 && r === 0 ? p.name : ''}
              width={p.w}
              height={p.h}
              style={{ width: p.w, height: p.h }}
              loading="lazy"
            />
            {/* The alt text already names the program, so screen readers skip this. */}
            {p.program && (
              <span className="marquee-program" aria-hidden="true">
                {p.program}
              </span>
            )}
          </li>
        )),
      )}
    </ul>
  );

  return (
    <section aria-label="Programs we belong to" className="marquee">
      {/* Set like the hero: the eyebrow above, the logos in the headline's place below it. */}
      <div className="gutter">
        <p className="eyebrow mb-6">Member of</p>
        <div className="marquee-window">
          <div className="marquee-track">
            {half(0)}
            {half(1)}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Credentials;
