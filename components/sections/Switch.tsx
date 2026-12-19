/** switch: three steps of moving from another accountant, each tile completing with a closing red ring (animation: scene:switch) */
export default function Switch() {
  return (
    <section id="switch" className="sw" data-8b-section="switch">
      <div className="sw-stage">
        <h2 className="m-text-2 sw-h">
          <span className="l-a">Moving to us</span>
          <span className="l-b">takes one</span>
          <span className="l-b">afternoon.</span>
        </h2>

        <div className="sw-body">
          <span className="l-rule sw-rule" aria-hidden="true" />
          {" "}
          <div className="sw-old">
            <p className="m-text-3">From traditional ways to digital
            solutions</p>
            <p className="m-text">You share your vision. We handle the
            planning, design and development, keeping you informed at
            every stage until your digital solution is ready.</p>
          </div>

          <ol className="sw-tiles" data-8b-items=":scope > li">
            <li className="sw-tile m-surface-3">
              <svg className="sw-ring" viewBox="0 0 40 40"
              aria-hidden="true">
                <circle className="sw-ring__track" cx="20" cy="20" r="17" />
                <circle className="sw-ring__arc" cx="20" cy="20" r="17" pathLength="1" />
              </svg>
              <h3 className="m-text-4">Share your requirements</h3>
              <p className="m-text sw-text">Tell us about your business,
              your goals and the digital solution you need.
              We turn your ideas into a clear project plan.</p>
            </li>

            <li className="sw-tile m-surface-3">
              <svg className="sw-ring" viewBox="0 0 40 40" aria-hidden="true">
                <circle className="sw-ring__track" cx="20" cy="20" r="17" />
                <circle className="sw-ring__arc" cx="20" cy="20" r="17" pathLength="1" />
              </svg>
              <h3 className="m-text-4">We design your solution</h3>
              <p className="m-text sw-text">We create the structure,
              interfaces and visual direction, giving you a chance to
              review the design before development begins.</p>
            </li>

            <li className="sw-tile m-surface-3">
              <svg className="sw-ring" viewBox="0 0 40 40" aria-hidden="true">
                <circle className="sw-ring__track" cx="20" cy="20" r="17" />
                <circle className="sw-ring__arc" cx="20" cy="20" r="17" pathLength="1" />
              </svg>
              <h3 className="m-text-4">we build & launch</h3>
              <p className="m-text sw-text">We develop, test and
              prepare your website or application for launch,
              ensuring everything works smoothly across
              supported devices.</p>
            </li>
          </ol>

        </div>

      </div>
    </section>
  );
}
