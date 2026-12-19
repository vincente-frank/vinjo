import type { CSSProperties } from 'react';
import OpLevel from '@/components/ui/OpLevel';

/** opening: two screens: big type hung on a vertical hairline rule with a booking button, then a black screen with a statement, a paragraph and four photos (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" className="op" data-8b-section="opening">
      <div className="op-one">
        <span className="l-rule op-rule" aria-hidden="true" />
        {" "}
        <p className="m-text-3 op-where l-b">
          <span>Vinjo, since 2009</span>
          <span>Creative developers for good</span>
        </p>
        <div className="op-head">
          <div className="op-name">
            <p className="m-text-3 op-what
            ">websites &amp; apps development</p>
            <h1 className="m-text-2 op-h1">
            <span className="ln"><span className="ln__i
            ">Vinjo</span></span> <span className="ln">
              <span className="ln__i">Solutions</span></span></h1>
          </div>
          <p className="m-text-2 op-sub">
            <span className="ln l-a op-a">
              <span className="ln__i">great</span>
            </span>
            {" "}
            <span className="ln l-a op-a">
              <span className="ln__i">software,</span>
            </span>
            {" "}
            <span className="ln l-b">
              <span className="ln__i">developed</span>
            </span>
            {" "}
            <span className="ln l-b op-in">
              <span className="ln__i">on time.</span>
            </span>
          </p>
          <div className="op-foot">
            <OpLevel />
            <div className="op-actions">
              <a className="m-btn" href="#contact">
                <span className="m-btn__label">Book a free call</span>
              </a>
              {" "}
              <a className="m-link" href="#prices">See our fixed fees</a>
            </div>
          </div>
        </div>
      </div>
      <div className="op-two">
        <ul className="op-tiles" data-8b-items=":scope > li" data-8b-fixed="4">
          <li className="op-tile" style={{ '--opening-li-op-tile-translate-from-2': "150px" } as CSSProperties}>
            <img className="m-photo" src="/consultation.webp"
            alt="Receipts, a cheque book and a calculator on a desk"
            width="1600" height="1254" loading="lazy" />
          </li>
          <li className="op-tile" style={{ '--opening-li-op-tile-translate-from-2': "240px" } as CSSProperties}>
            <img className="m-photo" src="/hero.webp"
            alt="Hands holding a tax form beside a calculator"
            width="1600" height="1067" loading="lazy" />
          </li>
          <li className="op-tile" style={{ '--opening-li-op-tile-translate-from-2': "190px" } as CSSProperties}>
            <img className="m-photo" src="/team.webp"
            alt="A calculator resting on a sheet of figures"
            width="1600" height="1067" loading="lazy" />
          </li>
          <li className="op-tile" style={{ '--opening-li-op-tile-translate-from-2': "280px" } as CSSProperties}>
            <img className="m-photo" src="/keyboard.webp"
            alt="Printed forms and a pen on a wooden table"
            width="1600" height="1067" loading="lazy" />
          </li>
        </ul>
        <p className="m-text op-para l-b">
        Vinjo Solutions is an African-based software development
        company specializing in custom website development,
        mobile applications, fintech solutions, brand identity
        and digital transformation.
        <a className="m-link-2" href="#month">
        See how the process goes</a></p>

        <p className="m-text-2 op-say">
          <span className="ln">
            <span className="ln__i l-left">the</span>
            <span className="ln__i">best</span>
          </span>
          {" "}
          <span className="ln l-a">
            <span className="ln__i">solutions are the</span>
          </span>
          {" "}
          <span className="ln l-a">
            <span className="ln__i">boring ones.</span>
          </span>
        </p>
      </div>
    </section>
  );
}
