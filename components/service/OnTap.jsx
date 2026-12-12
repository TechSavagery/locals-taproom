"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { onTapContent } from "../../data/onTap";

const PINT_INNER_TOP = 10;
const PINT_INNER_HEIGHT = 148;

const OnTap = () => {
  const [activeId, setActiveId] = useState(null);
  const [inViewIds, setInViewIds] = useState(() => new Set());
  const cardRefs = useRef(new Map());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        setInViewIds((prev) => {
          const next = new Set(prev);
          entries.forEach((entry) => {
            const id = Number(entry.target.getAttribute("data-tap-id"));
            if (entry.isIntersecting) next.add(id);
          });
          return next;
        });
      },
      { threshold: 0.35 }
    );

    cardRefs.current.forEach((node) => {
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  const togglePour = (id) => {
    setActiveId((current) => (current === id ? null : id));
  };

  return (
    <div className="lt-tap-board">
      <p className="lt-tap-board__hint d-md-none">Tap a pour to fill the glass</p>
      <p className="lt-tap-board__hint d-none d-md-block">
        Hover or click a pour to fill the glass
      </p>

      <div
        className="row"
        style={{
          "--bs-gutter-x": "2.5rem",
          "--bs-gutter-y": "3.5rem",
        }}
      >
        {onTapContent.map((val) => {
          const isActive = activeId === val.id;
          const isInView = inViewIds.has(val.id);
          const fillLevel = isActive
            ? val.body
            : isInView
              ? Math.min(38, val.body * 0.45)
              : 8;
          const hasAbv = typeof val.abv === "number";
          const clipId = `lt-pint-clip-${val.id}`;
          const liquidHeight = (PINT_INNER_HEIGHT * fillLevel) / 100;
          const liquidY = PINT_INNER_TOP + PINT_INNER_HEIGHT - liquidHeight;
          const foamY = Math.max(PINT_INNER_TOP + 4, liquidY - 2);

          return (
            <div
              id={`on-tap-${val.anchor}`}
              className="col-xl-4 col-lg-6"
              key={val.id}
              data-aos="fade"
              data-aos-delay={val.delayAnimation}
            >
              <div
                className={`lt-tap-card lt-tap-card--${val.liquid}${
                  isActive ? " is-poured" : ""
                }${isInView ? " is-in-view" : ""}`}
                data-tap-id={val.id}
                ref={(node) => {
                  if (node) cardRefs.current.set(val.id, node);
                  else cardRefs.current.delete(val.id);
                }}
                role="button"
                tabIndex={0}
                aria-pressed={isActive}
                onClick={() => togglePour(val.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    togglePour(val.id);
                  }
                }}
              >
                <div className="lt-tap-card__pint" aria-hidden="true">
                  <svg
                    className="lt-tap-card__pint-svg"
                    viewBox="0 0 90 190"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <clipPath id={clipId}>
                        <path d="M16 10 C16 10 18 6 45 6 C72 6 74 10 74 10 L66 158 L24 158 Z" />
                      </clipPath>
                      <linearGradient
                        id={`lt-liquid-grad-${val.id}`}
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop offset="0%" stopColor="var(--lt-liquid-1)" />
                        <stop offset="100%" stopColor="var(--lt-liquid-2)" />
                      </linearGradient>
                      <linearGradient
                        id={`lt-glass-shine-${val.id}`}
                        x1="0"
                        y1="0"
                        x2="1"
                        y2="0"
                      >
                        <stop offset="0%" stopColor="rgba(255,255,255,0.38)" />
                        <stop offset="32%" stopColor="rgba(255,255,255,0)" />
                        <stop offset="72%" stopColor="rgba(255,255,255,0)" />
                        <stop
                          offset="100%"
                          stopColor="rgba(255,255,255,0.2)"
                        />
                      </linearGradient>
                    </defs>

                    <path
                      className="lt-tap-card__pint-foot"
                      d="M22 158 L68 158 L70 176 C70 180 64 184 45 184 C26 184 20 180 20 176 Z"
                    />
                    <path
                      className="lt-tap-card__pint-wall"
                      d="M16 10 C16 10 18 6 45 6 C72 6 74 10 74 10 L66 158 L24 158 Z"
                    />

                    <g clipPath={`url(#${clipId})`}>
                      <rect
                        className="lt-tap-card__liquid-rect"
                        x="14"
                        y={liquidY}
                        width="62"
                        height={liquidHeight}
                        fill={`url(#lt-liquid-grad-${val.id})`}
                      />
                      <ellipse
                        className="lt-tap-card__foam-ellipse"
                        cx="45"
                        cy={foamY}
                        rx="26"
                        ry={isActive ? 7 : isInView ? 5 : 3.5}
                        fill="var(--lt-foam)"
                        opacity={isActive ? 0.95 : isInView ? 0.7 : 0.4}
                      />
                      {(isActive || isInView) && (
                        <>
                          <circle
                            className="lt-tap-card__bubble lt-tap-card__bubble--1"
                            cx="34"
                            cy={liquidY + liquidHeight * 0.7}
                            r="2.2"
                            fill="var(--lt-bubble)"
                          />
                          <circle
                            className="lt-tap-card__bubble lt-tap-card__bubble--2"
                            cx="48"
                            cy={liquidY + liquidHeight * 0.55}
                            r="1.6"
                            fill="var(--lt-bubble)"
                          />
                          <circle
                            className="lt-tap-card__bubble lt-tap-card__bubble--3"
                            cx="58"
                            cy={liquidY + liquidHeight * 0.8}
                            r="1.9"
                            fill="var(--lt-bubble)"
                          />
                        </>
                      )}
                    </g>

                    <path
                      d="M16 10 C16 10 18 6 45 6 C72 6 74 10 74 10 L66 158 L24 158 Z"
                      fill={`url(#lt-glass-shine-${val.id})`}
                      opacity="0.55"
                    />
                    <path
                      className="lt-tap-card__pint-outline"
                      d="M16 10 C16 10 18 6 45 6 C72 6 74 10 74 10 L66 158 L24 158 Z"
                      fill="none"
                    />
                    <path
                      className="lt-tap-card__pint-rim"
                      d="M16 10 C18 5 28 3 45 3 C62 3 72 5 74 10"
                      fill="none"
                    />
                    <ellipse
                      className="lt-tap-card__pint-foot-edge"
                      cx="45"
                      cy="176"
                      rx="24"
                      ry="5"
                    />
                  </svg>

                  <div className="lt-tap-card__pint-logo">
                    <Image
                      src="/assets/img/root/locals-taproom-logo-orange-tree.png"
                      alt=""
                      width={220}
                      height={76}
                      style={{ width: "100%", height: "auto" }}
                    />
                  </div>
                </div>

                <div className="lt-tap-card__meta">
                  <div className="lt-tap-card__eyebrow">
                    <span>{val.subTitle}</span>
                    <span className="lt-tap-card__style">{val.styleLabel}</span>
                  </div>
                  <h3 className="lt-tap-card__title">{val.title}</h3>
                  {val.featuredPour ? (
                    <p className="lt-tap-card__brewery">
                      Featured: {val.featuredPour}
                      {val.featuredStyle ? ` · ${val.featuredStyle}` : ""}
                    </p>
                  ) : null}

                  {hasAbv ? (
                    <div
                      className="lt-tap-card__abv"
                      aria-label={`${val.abv}% ABV`}
                    >
                      <div className="lt-tap-card__abv-label">
                        <span>ABV</span>
                        <strong>{val.abv.toFixed(1)}%</strong>
                      </div>
                      <div className="lt-tap-card__abv-track">
                        <span
                          className="lt-tap-card__abv-fill"
                          style={{
                            width:
                              isActive || isInView
                                ? `${Math.min(val.abv * 12, 100)}%`
                                : "12%",
                          }}
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="lt-tap-card__abv lt-tap-card__abv--rotating">
                      <div className="lt-tap-card__abv-label">
                        <span>On tap</span>
                        <strong>Ask the bar</strong>
                      </div>
                      <div className="lt-tap-card__abv-track">
                        <span
                          className="lt-tap-card__abv-fill"
                          style={{
                            width: isActive || isInView ? `${val.body}%` : "12%",
                          }}
                        />
                      </div>
                    </div>
                  )}

                  <p className="lt-tap-card__copy">{val.descriptions}</p>
                  {val.source ? (
                    <p className="lt-tap-card__source">{val.source}</p>
                  ) : null}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OnTap;
