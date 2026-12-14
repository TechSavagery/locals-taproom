const BeerGlass404 = () => {
  return (
    <div className="ptf-beer-glass" aria-hidden="true">
      <svg
        className="ptf-beer-glass__svg"
        viewBox="0 0 300 420"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g className="ptf-beer-glass__sway">
          <path
            className="ptf-beer-glass__body"
            d="M62 70 L238 70 L214 370 Q212 392 190 392 L110 392 Q88 392 86 370 Z"
          />
          <ellipse
            className="ptf-beer-glass__rim"
            cx="150"
            cy="70"
            rx="88"
            ry="12"
          />
          <path
            className="ptf-beer-glass__shine"
            d="M84 110 L100 110 L94 330 L88 330 Z"
          />
          <g className="ptf-beer-glass__logo">
            <image
              href="/assets/img/root/locals-logo-dark.png"
              x="58"
              y="168"
              width="184"
              height="92"
              preserveAspectRatio="xMidYMid meet"
            />
          </g>
        </g>
        <g className="ptf-beer-glass__sparkles">
          <circle cx="250" cy="60" r="5" />
          <circle cx="36" cy="150" r="4" />
          <circle cx="262" cy="230" r="3" />
        </g>
      </svg>
    </div>
  );
};

export default BeerGlass404;
