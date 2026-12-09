import { TECH_MARQUEE } from "../data/portfolioData";

export function TechMarquee() {
  return (
    <div className="marquee-band" aria-label="Công nghệ cốt lõi">
      <div className="marquee-viewport">
        <div className="marquee-track">
          {[0, 1].map((dupIndex) => (
            <ul
              key={dupIndex}
              className="marquee-list"
              aria-hidden={dupIndex === 1}
            >
              {TECH_MARQUEE.map((tech) => (
                <li key={`${dupIndex}-${tech}`} className="marquee-item">
                  <span className="marquee-dot" aria-hidden="true" />
                  <span>{tech}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
