import type { CSSProperties } from 'react';

/** services: ledger of four services: what the client sends left of the rule, what the firm returns right of it, how often */
export default function Services() {
  return (
    <section id="services" className="sv" data-8b-section="services">
      <h2 className="m-text-2 sv-h">
        <span className="l-a">Four things</span>
        <span className="l-b">we create</span>
        <span className="l-b sv-in">for you.</span>
      </h2>
      <div className="sv-ledger">
        <span className="l-rule sv-rule" aria-hidden="true" data-8b-motion="rule" data-8b-enter="90%" style={{ '--rule-from': "1 0", '--rule-origin': "50% 0%" } as CSSProperties} />
        {" "}
        <div className="l-ledger sv-head m-text-3" aria-hidden="true">
          <span>Service</span>
          <span>You send</span>
          <span>We return</span>
          <span>How often</span>
        </div>
        <ul className="sv-rows" data-8b-items=":scope > li">
          <li className="l-ledger sv-row">

            <h3 className="m-text-4 sv-name">customised websites</h3>
            <p className="m-text sv-send" data-8b-motion="post"
            style={{ '--post-translate-x-from': "-36px", '--post-delay': "0s" } as CSSProperties}
            data-8b-enter="90%"><span className="sr-only">
              You send: </span> your style, brand, audience and
              business objectives.</p>
            <p className="m-text sv-return" data-8b-motion="post"
            data-post="right" style={{
               '--post-translate-x-from': "36px", '--post-delay': "0.12s" } as
               CSSProperties} data-8b-enter="90%">
                <span className="sr-only">
                  We return: </span> a clear, fast and responsive website
                  to accessible mobile-first implementation</p>
            <p className="m-text-3 sv-often">Per Project</p>
            {" "}
            <span className="sv-line" aria-hidden="true"
            data-8b-motion="rule" data-8b-enter="90%" />
          </li>


          <li className="l-ledger sv-row">
            <h3 className="m-text-4 sv-name">mobile applications</h3>
            <p className="m-text sv-send" data-8b-motion="post"
            style={{ '--post-translate-x-from': "-36px", '--post-delay': "0s" } as CSSProperties}
            data-8b-enter="90%"><span className="sr-only">
              You send: </span>Nothing new. We work from the
              project requirements you proposed.</p>
            <p className="m-text sv-return" data-8b-motion="post"
            data-post="right" style={{ '--post-translate-x-from': "36px", '--post-delay': "0.12s" } as CSSProperties}
            data-8b-enter="90%"><span className="sr-only">
              We return: </span>A fully designed, developed and tested
              mobile application tailored to your users and
              business goals..</p>
            <p className="m-text-3 sv-often">Per Project</p>
            {" "}
            <span className="sv-line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="90%" />
          </li>


          <li className="l-ledger sv-row">
            <h3 className="m-text-4 sv-name">SEO ranking</h3>
            <p className="m-text sv-send" data-8b-motion="post"
            style={{ '--post-translate-x-from': "-36px", '--post-delay': "0s" } as CSSProperties}
            data-8b-enter="90%"><span className="sr-only">
              You send: </span>your website URL, business details,
              target audience and desired search keywords.</p>
            <p className="m-text sv-return" data-8b-motion="post"
            data-post="right" style={{ '--post-translate-x-from': "36px", '--post-delay': "0.12s" } as CSSProperties}
            data-8b-enter="90%"><span className="sr-only">
              We return: </span>An SEO-optimised website with improved
              technical health, page structure, performance,
              mobile usability and search visibility.</p>
            <p className="m-text-3 sv-often">Ongoing</p>
            {" "}
            <span className="sv-line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="90%" />
          </li>


          <li className="l-ledger sv-row">
            <h3 className="m-text-4 sv-name">support and growth</h3>
            <p className="m-text sv-send" data-8b-motion="post"
            style={{ '--post-translate-x-from': "-36px", '--post-delay': "0s" } as CSSProperties}
            data-8b-enter="90%"><span className="sr-only">
            You send: </span>your website or app, support
            requirements, business priorities and requested
            improvements.</p>
            <p className="m-text sv-return" data-8b-motion="post"
            data-post="right" style={{ '--post-translate-x-from': "36px", '--post-delay': "0.12s" } as CSSProperties}
            data-8b-enter="90%"><span className="sr-only">
            We return: </span>Ongoing maintenance, security updates,
            technical support, feature improvements and platform
            compatibility.</p>
            <p className="m-text-3 sv-often">Always</p>
            {" "}
            <span className="sv-line" aria-hidden="true"
            data-8b-motion="rule" data-8b-enter="90%" />
          </li>

          <li className="l-ledger sv-row">
            <h3 className="m-text-4 sv-name">brand identity</h3>
            <p className="m-text sv-send" data-8b-motion="post"
            style={{ '--post-translate-x-from': "-36px", '--post-delay': "0s" } as CSSProperties}
            data-8b-enter="90%"><span className="sr-only">
            You send: </span>your business vision, values, target
            audience, brand personality and design preferences.</p>
            <p className="m-text sv-return" data-8b-motion="post"
            data-post="right" style={{ '--post-translate-x-from': "36px", '--post-delay': "0.12s" } as CSSProperties}
            data-8b-enter="90%"><span className="sr-only">
            We return: </span>a distinctive brand identity featuring
            logo design, typography, colour palette, graphic elements
            and brand usage guidelines</p>
            <p className="m-text-3 sv-often">Per Project</p>
            {" "}
            <span className="sv-line" aria-hidden="true"
            data-8b-motion="rule" data-8b-enter="90%" />
          </li>

        </ul>
      </div>
    </section>
  );
}
