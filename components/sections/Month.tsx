/** month: a month drawn as a ruler: a red marker sweeps across and four dated tasks turn from grey to black (animation: scene:month) */
export default function Month() {
  return (
    <section id="month" className="mo" data-8b-section="month">
      <div className="mo-stage">
        <h2 className="m-text-2 mo-h">
          <span className="l-a">A month</span>
          <span className="l-b">in digital growth</span>
        </h2>
        <div className="mo-board">
          <div className="mo-scale" aria-hidden="true">
            <span className="mo-fill" />
          </div>
          <span className="mo-marker" aria-hidden="true" />
          {" "}
          <ol className="mo-tasks" data-8b-items=":scope > li">
            <li className="mo-task">
              <p className="m-text-3 mo-day">Day 1</p>
              <h3 className="m-text-4">project discovery</h3>
              <p className="m-text">We gather your ideas, business
              goals and requirements to define the right digital
              solution. You tell us what you need; we plan the way
              forward. You do nothing.</p>
            </li>
            <li className="mo-task">
              <p className="m-text-3 mo-day">Day 8</p>
              <h3 className="m-text-4">design takes shape</h3>
              <p className="m-text">Your website, mobile app or brand
              identity begins to take shape through thoughtful design,
              structure and user experience.</p>
            </li>
            <li className="mo-task">
              <p className="m-text-3 mo-day">Day 15</p>
              <h3 className="m-text-4">development & testing</h3>
              <p className="m-text">We bring your digital product to
              life, building features, improving performance and
              testing across supported devices.</p>
            </li>
            <li className="mo-task">
              <p className="m-text-3 mo-day">Day 22</p>
              <h3 className="m-text-4">launch and growth</h3>
              <p className="m-text">Your solution goes live.
              We provide performance insights, technical support and
              ongoing improvements to keep your business moving
              forward.</p>
            </li>
          </ol>
        </div>
        <p className="m-text-3 mo-note l-b">Every month, February included.</p>
      </div>
    </section>
  );
}
