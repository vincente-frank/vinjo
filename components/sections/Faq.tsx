/** faq: questions and answers (native <details>) */
export default function Faq() {
  return (
    <section id="faq" className="fq" data-8b-section="faq">
      <h2 className="m-text-2 fq-h">
        <span className="l-a">Questions</span>
        <span className="l-b">we hear</span>
        <span className="l-b">every week.</span>
      </h2>

      <div className="fq-list" data-8b-items=":scope > .fq-item">
        <div className="fq-item">
          <span className="fq-line" aria-hidden="true"
          data-8b-motion="rule" data-8b-enter="90%" />
          <details>
            <summary className="m-text-4 fq-q">
              <span>How long does it take to prepare a new
              website?</span>
              <span className="fq-icon" aria-hidden="true" />
            </summary>
            <p className="m-text fq-a">A standard project usually
            takes 3 business days. But the timeline depends on the
            scope, number of pages and how quickly the materials and
            requirements are provided.</p>
          </details>
        </div>

        <div className="fq-item">
          <span className="fq-line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="90%" />
          <details>
            <summary className="m-text-4 fq-q">
              <span>What information are required to get started?</span>
              <span className="fq-icon" aria-hidden="true" />
            </summary>
            <p className="m-text fq-a">We'll need your website
            requirements, design references (if available), content,
            images, logo and any specific features you would like
            included. If you don't have a design ready.
            We can help you figure out the best direction.</p>
          </details>
        </div>

        <div className="fq-item">
          <span className="fq-line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="90%" />
          <details>
            <summary className="m-text-4 fq-q">
              <span>Will my website be responsive on mobile,
              tablet, and desktop?</span>
              <span className="fq-icon" aria-hidden="true" />
            </summary>
            <p className="m-text fq-a">Yes! Every website We build is
            designed to be fully responsive and optimized for mobile
            phones, tablets and desktop screens to ensure a
            smooth user experience across devices.</p>
          </details>
        </div>

        <div className="fq-item">
          <span className="fq-line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="90%" />
          <details>
            <summary className="m-text-4 fq-q">
              <span>Can you create custom animations and
              interactive effects?</span>
              <span className="fq-icon" aria-hidden="true" />
            </summary>
            <p className="m-text fq-a">Absolutely! We implement
            smooth animations, scroll-triggered effects, interactive
            elements and engaging transitions using GSAP to make
            your website visually appealing and memorable.</p>
          </details>
        </div>

        <div className="fq-item">
          <span className="fq-line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="90%" />
          <details>
            <summary className="m-text-4 fq-q">
              <span>Can you redesign or improve my existing
              mobile app or website?</span>
              <span className="fq-icon" aria-hidden="true" />
            </summary>
            <p className="m-text fq-a">Yes! We redesign your existing
            mobile app and website, improve its layout, enhance its
            responsiveness, optimize the user experience and
            add modern animations to give it a fresh look.</p>
          </details>
        </div>

        <div className="fq-item">
          <span className="fq-line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="90%" />
          <details>
            <summary className="m-text-4 fq-q">
              <span>Will I be able to update my website
              or mobile app after delivery?</span>
              <span className="fq-icon" aria-hidden="true" />
            </summary>
            <p className="m-text fq-a">Yes! We provide the completed
            mobile app and website source code so you can access and
            maintain your project. If you need assistance with future
            updates or modifications, we can discuss additional services.</p>
          </details>
        </div>

        <div className="fq-item">
          <span className="fq-line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="90%" />
          <details>
            <summary className="m-text-4 fq-q">
              <span>Do you provide website hosting and domain
              registration?</span>
              <span className="fq-icon" aria-hidden="true" />
            </summary>
            <p className="m-text fq-a">We can assist you with setting
            up your website hosting and connecting your domain.
            Hosting and domain registration costs are separate from
            the development package unless explicitly included
            in your order.</p>
          </details>
        </div>
      
        <div className="fq-item">
          <span className="fq-line" aria-hidden="true" data-8b-motion="rule" data-8b-enter="90%" />
          <details>
            <summary className="m-text-4 fq-q">
              <span>Can I leave?</span>
              <span className="fq-icon" aria-hidden="true" />
            </summary>
            <p className="m-text fq-a">In any month. There is no notice period; we hand your records to whoever comes next, tidy and complete.</p>
          </details>
        </div>

      </div>
    </section>
  );
}
