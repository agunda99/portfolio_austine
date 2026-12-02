const dataMarks = [
  ["Σ", "one"],
  ["SQL", "two"],
  ["01", "three"],
  ["↗", "four"],
];

const decisionStages = ["DATA", "SIGNAL", "DECISION", "IMPACT"];

export default function PortfolioLoader({ exiting = false }) {
  return (
    <div
      className={`portfolio-loader${exiting ? " is-exiting" : ""}`}
      role="status"
      aria-live="polite"
    >
      <div className="portfolio-loader__content">
        <p className="portfolio-loader__eyebrow">
          <span aria-hidden="true" />
          AUSTINE AGUNDA <i>·</i> NAIROBI, KENYA
        </p>

        <div className="portfolio-loader__visual" aria-hidden="true">
          <div className="portfolio-loader__ring portfolio-loader__ring--outer" />
          <div className="portfolio-loader__ring portfolio-loader__ring--inner" />
          {dataMarks.map(([mark, position]) => (
            <span className={`portfolio-loader__mark portfolio-loader__mark--${position}`} key={mark}>
              {mark}
            </span>
          ))}
          <svg className="portfolio-loader__trace" viewBox="0 0 220 50" fill="none">
            <path d="M2 28h28l13-17 16 31 18-40 17 42 17-22 13 8h28l14-17 14 17h18" />
          </svg>
          <span className="portfolio-loader__monogram">AA<span>.</span></span>
        </div>

        <p className="portfolio-loader__title">The signal in the noise.</p>
        <p className="portfolio-loader__roles">DATA ANALYST <i /> DEVELOPER <i /> BRAND STRATEGIST</p>
        <div className="portfolio-loader__journey" aria-hidden="true">
          {decisionStages.map((stage) => (
            <span className="portfolio-loader__step" key={stage}>{stage}</span>
          ))}
        </div>
        <div className="portfolio-loader__meter" aria-hidden="true"><span /></div>
        <p className="portfolio-loader__message">Turning evidence into clearer choices</p>
      </div>
    </div>
  );
}
