import type { CSSProperties } from 'react';

/** reviews: four client reviews on sheets that stack as you scroll (animation: scene:reviews) */
export default function Reviews() {
  return (
    <section id="reviews" className="rv" data-8b-section="reviews">
      <h2 className="m-text-2 rv-h">
        <span className="l-a">What our</span>
        <span className="l-b">clients say.</span>
      </h2>

      <ol className="rv-stack" data-8b-items=":scope > li">
        <li className="rv-sheet m-surface" style={{ '--i': "0" } as CSSProperties}>
          <blockquote>
            <p className="m-text-4 rv-quote">
            “Our new website completely changed how customers interact
            with our business. It looks great, loads fast and works
            perfectly on mobile.”
            </p>
          </blockquote>
          <p className="m-text-3 rv-who">
            <span>Priya Nair</span>
            <span>Fern Street Flowers</span>
          </p>
        </li>

        <li className="rv-sheet m-surface-2" style={{ '--i': "1" } as CSSProperties}>
          <blockquote>
            <p className="m-text-4 rv-quote">
            “Our online visibility has improved, and we are getting
            better results from search. The SEO work has made a real
            difference.”
            </p>
          </blockquote>
          <p className="m-text-3 rv-who">
            <span>Dan Cole</span>
            <span>Cole &amp; Pike Joinery</span>
          </p>
        </li>

        <li className="rv-sheet m-surface" style={{ '--i': "2" } as CSSProperties}>
          <blockquote>
            <p className="m-text-4 rv-quote">
            “They understood our idea from the beginning and turned
            it into a mobile app that made our daily operations much
            easier.”
            </p>
          </blockquote>
          <p className="m-text-3 rv-who">
            <span>Lewis Marsh</span>
            <span>Redland Motors</span>
          </p>
        </li>

        <li className="rv-sheet m-surface-2" style={{ '--i': "3" } as CSSProperties}>
          <blockquote>
            <p className="m-text-4 rv-quote">
            “From the branding to the final website, everything felt
            consistent and professionally handled. Exactly what our
            business needed.”
            </p>
          </blockquote>
          <p className="m-text-3 rv-who">
            <span>Hana Wells</span>
            <span>Second Shot Coffee</span>
          </p>
        </li>
      </ol>

    </section>
  );
}
