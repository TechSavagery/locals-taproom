"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { onTapContent } from "../../data/onTap";

/** Inner liquid bounds for the can tumbler. */
const GLASS_TOP = 26;
const GLASS_HEIGHT = 100;

/* Outer can silhouette + slight inward shoulder */
const outerPath =
  "M20 26 C20 16 32 11 50 11 C68 11 80 16 80 26 L80 126 Q80 134 72 134 L28 134 Q20 134 20 126 Z";
/* Inner wall — gives glass thickness */
const innerPath =
  "M24 28 C24 19 34 15 50 15 C66 15 76 19 76 28 L76 124 Q76 130 70 130 L30 130 Q24 130 24 124 Z";

const OnTap = () => {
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
      { threshold: 0.4, rootMargin: "0px 0px -8% 0px" }
    );

    cardRefs.current.forEach((node) => {
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="lt-tap-board">
      <div
        className="row"
        style={{
          "--bs-gutter-x": "2.5rem",
          "--bs-gutter-y": "3.5rem",
        }}
      >
        {onTapContent.map((val) => {
          const isInView = inViewIds.has(val.id);
          const fillLevel = isInView ? val.body : 12;
          const clipId = `lt-tumbler-clip-${val.id}`;
          const liquidHeight = (GLASS_HEIGHT * fillLevel) / 100;
          const liquidY = GLASS_TOP + GLASS_HEIGHT - liquidHeight;
          const foamY = Math.max(GLASS_TOP + 8, liquidY + 1);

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
                  isInView ? " is-in-view is-poured" : ""
                }`}
                data-tap-id={val.id}
                ref={(node) => {
                  if (node) cardRefs.current.set(val.id, node);
                  else cardRefs.current.delete(val.id);
                }}
              >
                <div className="lt-tap-card__tumbler" aria-hidden="true">
                  <svg
                    className="lt-tap-card__tumbler-svg"
                    viewBox="0 0 100 148"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <clipPath id={clipId}>
                        <path d={innerPath} />
                      </clipPath>
                      <linearGradient
                        id={`lt-liquid-grad-${val.id}`}
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop offset="0%" stopColor="var(--lt-liquid-1)" />
                        <stop offset="55%" stopColor="var(--lt-liquid-2)" />
                        <stop offset="100%" stopColor="var(--lt-liquid-3)" />
                      </linearGradient>
                      <linearGradient
                        id={`lt-liquid-shine-${val.id}`}
                        x1="0"
                        y1="0"
                        x2="1"
                        y2="0"
                      >
                        <stop offset="0%" stopColor="rgba(255,255,255,0.28)" />
                        <stop offset="22%" stopColor="rgba(255,255,255,0)" />
                        <stop offset="78%" stopColor="rgba(255,255,255,0)" />
                        <stop
                          offset="100%"
                          stopColor="rgba(255,255,255,0.12)"
                        />
                      </linearGradient>
                      <linearGradient
                        id={`lt-glass-body-${val.id}`}
                        x1="0"
                        y1="0"
                        x2="1"
                        y2="0"
                      >
                        <stop offset="0%" stopColor="rgba(255,255,255,0.22)" />
                        <stop offset="18%" stopColor="rgba(255,255,255,0.05)" />
                        <stop offset="50%" stopColor="rgba(255,255,255,0.02)" />
                        <stop offset="82%" stopColor="rgba(255,255,255,0.04)" />
                        <stop
                          offset="100%"
                          stopColor="rgba(255,255,255,0.18)"
                        />
                      </linearGradient>
                      <radialGradient
                        id={`lt-foam-grad-${val.id}`}
                        cx="50%"
                        cy="35%"
                        r="70%"
                      >
                        <stop offset="0%" stopColor="#ffffff" />
                        <stop offset="55%" stopColor="var(--lt-foam)" />
                        <stop offset="100%" stopColor="#efe6d4" />
                      </radialGradient>
                      <filter
                        id={`lt-soft-shadow-${val.id}`}
                        x="-20%"
                        y="-10%"
                        width="140%"
                        height="140%"
                      >
                        <feDropShadow
                          dx="0"
                          dy="6"
                          stdDeviation="3.5"
                          floodColor="rgba(0,0,0,0.28)"
                        />
                      </filter>
                    </defs>

                    {/* Floor contact shadow */}
                    <ellipse
                      cx="50"
                      cy="140"
                      rx="28"
                      ry="4"
                      fill="rgba(0,0,0,0.18)"
                    />

                    <g filter={`url(#lt-soft-shadow-${val.id})`}>
                      {/* Glass thickness shell */}
                      <path
                        d={outerPath}
                        fill={`url(#lt-glass-body-${val.id})`}
                        stroke="rgba(255,255,255,0.55)"
                        strokeWidth="1.4"
                      />
                      <path
                        d={innerPath}
                        fill="rgba(255,255,255,0.04)"
                        stroke="rgba(255,255,255,0.2)"
                        strokeWidth="0.8"
                      />

                      {/* Liquid + foam clipped to inner wall */}
                      <g clipPath={`url(#${clipId})`}>
                        <rect
                          className="lt-tap-card__liquid-rect"
                          x="22"
                          y={liquidY}
                          width="56"
                          height={liquidHeight}
                          fill={`url(#lt-liquid-grad-${val.id})`}
                        />
                        <rect
                          x="22"
                          y={liquidY}
                          width="56"
                          height={liquidHeight}
                          fill={`url(#lt-liquid-shine-${val.id})`}
                        />
                        {/* Meniscus */}
                        <ellipse
                          cx="50"
                          cy={liquidY + 1}
                          rx="26"
                          ry="3"
                          fill="rgba(255,255,255,0.18)"
                        />
                        {/* Foam head */}
                        <ellipse
                          className="lt-tap-card__foam-ellipse"
                          cx="50"
                          cy={foamY}
                          rx="25"
                          ry={isInView ? 11 : 3.5}
                          fill={`url(#lt-foam-grad-${val.id})`}
                          opacity={isInView ? 0.98 : 0.4}
                        />
                        {isInView && (
                          <>
                            <circle cx="38" cy={foamY - 2} r="2.4" fill="rgba(255,255,255,0.85)" />
                            <circle cx="48" cy={foamY - 4} r="3" fill="rgba(255,255,255,0.7)" />
                            <circle cx="58" cy={foamY - 1} r="2.2" fill="rgba(255,255,255,0.8)" />
                            <circle cx="44" cy={foamY + 2} r="1.6" fill="rgba(255,245,230,0.75)" />
                            <circle
                              className="lt-tap-card__bubble lt-tap-card__bubble--1"
                              cx="36"
                              cy={liquidY + liquidHeight * 0.62}
                              r="1.8"
                              fill="var(--lt-bubble)"
                            />
                            <circle
                              className="lt-tap-card__bubble lt-tap-card__bubble--2"
                              cx="50"
                              cy={liquidY + liquidHeight * 0.45}
                              r="1.3"
                              fill="var(--lt-bubble)"
                            />
                            <circle
                              className="lt-tap-card__bubble lt-tap-card__bubble--3"
                              cx="61"
                              cy={liquidY + liquidHeight * 0.7}
                              r="1.6"
                              fill="var(--lt-bubble)"
                            />
                            <circle
                              className="lt-tap-card__bubble lt-tap-card__bubble--2"
                              cx="42"
                              cy={liquidY + liquidHeight * 0.3}
                              r="1.1"
                              fill="var(--lt-bubble)"
                            />
                          </>
                        )}
                      </g>

                      {/* Specular rim + side highlight */}
                      <path
                        d="M24 28 C26 18 36 14 50 14 C54 14 58 14.5 61 15.5"
                        fill="none"
                        stroke="rgba(255,255,255,0.85)"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M26 34 L26 118"
                        fill="none"
                        stroke="rgba(255,255,255,0.35)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        opacity="0.7"
                      />
                      <path
                        d="M74 40 L74 112"
                        fill="none"
                        stroke="rgba(255,255,255,0.16)"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                      />
                    </g>
                  </svg>

                  <div className="lt-tap-card__tumbler-logo">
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
                  <p className="lt-tap-card__copy">{val.descriptions}</p>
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
