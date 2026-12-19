import type { CSSProperties } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';

/** footer: tagline, links, call/email/map icons, the full-width wordmark in two halves, copyright and the Design: 8B credit (animation: scene:footer) */
export default function Footer() {
  return (
    <footer id="footer" className="ft" data-8b-section="footer">
      <div className="ft-inner">
        <div className="ft-top">
          <p className="m-text-3 ft-tag">
          Vinjo Solutions<br />web development and mobile applications
          for businesses ready to grow.
          </p>

          <nav aria-label="Footer">
            <ul className="ft-links m-text"
            data-8b-items=":scope > li">
              <li>
                <a className="m-link" href="#services">Services</a>
              </li>
              <li>
                <a className="m-link" href="#month">A month</a>
              </li>
              <li>
                <a className="m-link" href="#clients">Clients</a>
              </li>
              <li>
                <a className="m-link" href="#prices">Prices</a>
              </li>
              <li>
                <a className="m-link" href="#team">Team</a>
              </li>
              <li>
                <a className="m-link" href="#faq">Questions</a>
              </li>
              <li>
                <a className="m-link" href="#contact">Contact</a>
              </li>
            </ul>

          </nav>

          <ul className="ft-icons" data-8b-items=":scope > li">
            <li>
              <a data-8b-placeholder="phone" className="m-icon"
              href="tel:+255766355608" aria-label="Call us">
                <Phone className="m-icon__glyph" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a data-8b-placeholder="email" className="m-icon"
              href="mailto:vincentfrank5432@gmail.com"
              aria-label="Write to us">
                <Mail className="m-icon__glyph" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a data-8b-placeholder="map" className="m-icon"
              href="https://www.openstreetmap.org/search?query=Mbeya"
              aria-label="Find the office on a map">
                <MapPin className="m-icon__glyph" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </div>

        <p className="m-text-2 ft-word" style={{ '--len': "8" } as CSSProperties}>
          {/* in smaller devices */}
          <span className='text-[2.5rem] tracking-[.1rem] md:hidden
          '>vinjo solutions</span>

          {/* in medium to larger devices */}
          <span className='text-[12rem] tracking-[.1rem] hidden
          md:block pl-[0rem] '>vinjo solutions</span>

        </p>

        <div className="ft-bottom m-text-3">
          <span>© 2026 Vinjo Solutions·</span>
          <a className="m-link" href="#opening">Back to the top</a>
        </div>
      </div>
      {/* along the site logo */}
      <div className="ghost m-text-2" aria-hidden="true">
        <span className="ghost__a">vinjo</span>
        <span className="ghost__b">solutions</span>
      </div>
    </footer>
  );
}
