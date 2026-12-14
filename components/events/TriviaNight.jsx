import { INSTAGRAM_URL } from "../../lib/site";

const TriviaNight = () => {
  return (
    <section
      id="trivia"
      className="ptf-trivia"
      aria-labelledby="trivia-night-title"
    >
      <div className="ptf-trivia__marquee" aria-hidden="true">
        <div className="ptf-trivia__marquee-track">
          {Array.from({ length: 16 }).map((_, i) => (
            <span key={i}>
              Trivia Night <i>&#10038;</i> Every Wednesday <i>&#10038;</i>
            </span>
          ))}
        </div>
      </div>

      <div className="container-xxl">
        <div className="ptf-trivia__grid">
          <div
            className="ptf-trivia__copy ptf-animated-block"
            data-aos="fade-right"
            data-aos-delay="0"
          >
            <span className="ptf-trivia__eyebrow">Weekly Ritual</span>
            <h2 id="trivia-night-title" className="ptf-trivia__title">
              Trivia
              <span className="ptf-trivia__title-outline">Night</span>
            </h2>
            <p className="ptf-trivia__lede">
              Grab a seat, grab a pint, and bring your sharpest local knowledge.
              Teams, banter, and bragging rights on the line every Wednesday.
            </p>
            <a
              className="ptf-trivia__cta"
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Check IG for more info
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>

          <div
            className="ptf-trivia__ticket-wrap ptf-animated-block"
            data-aos="fade-left"
            data-aos-delay="150"
          >
            <div className="ptf-trivia__ticket">
              <div className="ptf-trivia__ticket-top">
                <span className="ptf-trivia__day">Wed</span>
                <span className="ptf-trivia__admit">Admit One</span>
              </div>
              <div className="ptf-trivia__ticket-divider" aria-hidden="true" />
              <dl className="ptf-trivia__details">
                <div>
                  <dt>When</dt>
                  <dd>Wednesdays</dd>
                </div>
                <div>
                  <dt>Time</dt>
                  <dd>
                    6:30<small>PM</small> &ndash; 8:00<small>PM</small>
                  </dd>
                </div>
                <div>
                  <dt>Where</dt>
                  <dd>Locals Taproom, Avila Beach</dd>
                </div>
              </dl>
              <div className="ptf-trivia__ticket-bottom">
                <span>Round 01</span>
                <span className="ptf-trivia__stamp">Guests Welcome</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TriviaNight;
