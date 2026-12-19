import type { CSSProperties } from 'react';

/** prices: fee table: four plans in hairline rows with who each is for, what is included and the monthly fee */
export default function Prices() {
  return (

    <section id="prices" className="pr" data-8b-section="prices">
      <h2 className="m-text-2 pr-h">
        <span className="pr-l1"><span className="l-left
        ">Fixed</span>fees,</span>
        <span className="l-a">clear deliverables.</span>
      </h2>

      <div className="pr-table">

        <div className="l-ledger pr-cols m-text-3" aria-hidden="true">
          <span>Plan</span>
          <span>For</span>
          <span>What is in it</span>
          <span>Fee</span>
        </div>

        <ul className="pr-plans" data-8b-items=":scope > li">
          <li className="l-ledger pr-plan">
            <h3 className="m-text-4 pr-name">Digital starter</h3>
            <p className="m-text pr-for">startups and small businesses
            building <br /> their online presence.</p>
            <ul className="pr-items" data-8b-items=":scope > li">
              <li className="m-text">Custom responsive website
              (up to 5 pages)</li>
              <li className="m-text">Basic SEO setup</li>
              <li className="m-text">Contact form and WhatsApp
              integration</li>
              <li className="m-text">Mobile-friendly design</li>
              <li className="m-text">Basic brand styling</li>
            </ul>
            <p className="m-text-4 pr-fee" data-8b-motion="post"
            data-post="right" style={{ '--post-translate-x-from': "36px", '--post-delay': "0.12s" } as CSSProperties}
            data-8b-enter="90%">Tsh.650,000/=<span className="m-text-3">once</span></p>
            {" "}
            <span className="pr-rule" aria-hidden="true"
            data-8b-motion="rule" data-8b-enter="90%" />
          </li>

          <li className="l-ledger pr-plan">
            <h3 className="m-text-4 pr-name">Business growth</h3>
            <p className="m-text pr-for">Established businesses
            looking for a stronger <br /> digital presence.</p>
            <ul className="pr-items" data-8b-items=":scope > li">
              <li className="m-text">Everything id Digital starter</li>
              <li className="m-text">Customised UI/UX design</li>
              <li className="m-text">Customised website
              (up to 10 pages)</li>
              <li className="m-text">Advanced SEO setup</li>
              <li className="m-text">Google Analytics integration</li>
              <li className="m-text">Brand Identity essentials</li>
            </ul>
            <p className="m-text-4 pr-fee" data-8b-motion="post"
            data-post="right" style={{ '--post-translate-x-from': "36px", '--post-delay': "0.12s" } as CSSProperties}
            data-8b-enter="90%">Tsh 950,000/=<span className="m-text-3
            ">once</span></p>
            {" "}
            <span className="pr-rule" aria-hidden="true"
            data-8b-motion="rule" data-8b-enter="90%" />
          </li>

          <li className="l-ledger pr-plan">
            <h3 className="m-text-4 pr-name">Growth and support</h3>
            <p className="m-text pr-for">Businesses looking for ongoing
            visibility and technical improvements.</p>
            <ul className="pr-items" data-8b-items=":scope > li">
              <li className="m-text">Monthly SEO optimisation</li>
              <li className="m-text">Website maintanance and
              updates</li>
              <li className="m-text">Performance monitoring</li>
              <li className="m-text">Security checks and backups</li>
              <li className="m-text">Monthly performance report</li>
              <li className="m-text">Technical guidance and support</li>
            </ul>
            <p className="m-text-4 pr-fee" data-8b-motion="post"
            data-post="right" style={{ '--post-translate-x-from': "36px", '--post-delay': "0.12s" } as CSSProperties}
            data-8b-enter="90%">Tsh 250,000/=<span className="m-text-3
            ">a month</span></p>
            {" "}
            <span className="pr-rule" aria-hidden="true"
            data-8b-motion="rule" data-8b-enter="90%" />
          </li>
    
          <li className="l-ledger pr-plan">
            <h3 className="m-text-4 pr-name">Custom digital solutions</h3>
            <p className="m-text pr-for">Businesses requiring tailored
            applications and advanced systems.</p>
            <ul className="pr-items" data-8b-items=":scope > li">
              <li className="m-text">Custom mobile application
              development</li>
              <li className="m-text">UI/UX design and implementation</li>
              <li className="m-text">API and third-party integrations</li>
              <li className="m-text">Testing across supported devices</li>
              <li className="m-text">Deployment and launch support</li>
              <li className="m-text">Tailored technical maintenance options</li>
            </ul>
            <p className="m-text-4 pr-fee" data-8b-motion="post"
            data-post="right" style={{ '--post-translate-x-from': "36px", '--post-delay': "0.12s" } as CSSProperties}
            data-8b-enter="90%">from Tsh 1,000,000/=<span className="m-text-3">once</span></p>
            {" "}
            <span className="pr-rule" aria-hidden="true"
            data-8b-motion="rule" data-8b-enter="90%" />
          </li>

        </ul>

        <p className="m-text pr-note l-b">
        Prices exclude VAT. No set-up fee and no notice period
        — leave in any month and we hand everything over.</p>

      </div>

    </section>
  );
}
