"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { onTapContent } from "../../data/onTap";

/** Shorter can-glass fill region (merch tumbler proportions). */
const GLASS_TOP = 22;
const GLASS_HEIGHT = 108;

/* Straight can walls, subtle inward shoulder, flat-ish base — shorter aspect */
const tumblerPath =
  "M22 24 C22 16 32 12 50 12 C68 12 78 16 78 24 L78 128 Q78 134 72 134 L28 134 Q22 134 22 128 Z";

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
      <p className="lt-tap-board__hint">
        Scroll to pour — each partner fills as it comes into view
      </p>

      <div
        className="row"
        style={{
          "--bs-gutter-x": "2.5rem",
          "--bs-gutter-y": "3.5rem",
        }}
      >
        {onTapContent.map((val) => {
          const isInView = inViewIds.has(val.id);
          const fillLevel = isInView ? val.body : 10;
          const clipId = `lt-tumbler-clip-${val.id}`;
          const liquidHeight = (GLASS_HEIGHT * fillLevel) / 100;
          const liquidY = GLASS_TOP + GLASS_HEIGHT - liquidHeight;
          const foamY = Math.max(GLASS_TOP + 6, liquidY);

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
                        <path d={tumblerPath} />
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
                        <stop offset="0%" stopColor="rgba(255,255,255,0.4)" />
                        <stop offset="28%" stopColor="rgba(255,255,255,0)" />
                        <stop offset="70%" stopColor="rgba(255,255,255,0)" />
                        <stop
                          offset="100%"
                          stopColor="rgba(255,255,255,0.22)"
                        />
                      </linearGradient>
                    </defs>

                    <path className="lt-tap-card__tumbler-wall" d={tumblerPath} />

                    <g clipPath={`url(#${clipId})`}>
                      <rect
                        className="lt-tap-card__liquid-rect"
                        x="20"
                        y={liquidY}
                        width="60"
                        height={liquidHeight}
                        fill={`url(#lt-liquid-grad-${val.id})`}
                      />
                      <ellipse
                        className="lt-tap-card__foam-ellipse"
                        cx="50"
                        cy={foamY}
                        rx="27"
                        ry={isInView ? 12 : 4}
                        fill="var(--lt-foam)"
                        opacity={isInView ? 0.98 : 0.45}
                      />
                      {isInView && (
                        <>
                          <circle
                            className="lt-tap-card__bubble lt-tap-card__bubble--1"
                            cx="38"
                            cy={liquidY + liquidHeight * 0.65}
                            r="2.1"
                            fill="var(--lt-bubble)"
                          />
                          <circle
                            className="lt-tap-card__bubble lt-tap-card__bubble--2"
                            cx="52"
                            cy={liquidY + liquidHeight * 0.48}
                            r="1.5"
                            fill="var(--lt-bubble)"
                          />
                          <circle
                            className="lt-tap-card__bubble lt-tap-card__bubble--3"
                            cx="62"
                            cy={liquidY + liquidHeight * 0.72}
                            r="1.8"
                            fill="var(--lt-bubble)"
                          />
                        </>
                      )}
                    </g>

                    <path
                      d={tumblerPath}
                      fill={`url(#lt-glass-shine-${val.id})`}
                      opacity="0.5"
                    />
                    <path
                      className="lt-tap-card__tumbler-outline"
                      d={tumblerPath}
                      fill="none"
                    />
                    <path
                      className="lt-tap-card__tumbler-rim"
                      d="M22 24 C24 16 34 13 50 13 C66 13 76 16 78 24"
                      fill="none"
                    />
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
