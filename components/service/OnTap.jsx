"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { onTapContent } from "../../data/onTap";

/** Can-glass inner fill region (matches tumbler merch silhouette). */
const GLASS_TOP = 28;
const GLASS_HEIGHT = 138;

/* Straight can walls, subtle inward shoulder, nearly flat base — matches merch tumbler */
const tumblerPath =
  "M24 28 C24 20 34 14 50 14 C66 14 76 20 76 28 L76 166 Q76 172 70 172 L30 172 Q24 172 24 166 Z";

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
              ? Math.min(36, val.body * 0.4)
              : 10;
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
                <div className="lt-tap-card__tumbler" aria-hidden="true">
                  <svg
                    className="lt-tap-card__tumbler-svg"
                    viewBox="0 0 100 184"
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
                        rx="28"
                        ry={isActive ? 14 : isInView ? 8 : 4}
                        fill="var(--lt-foam)"
                        opacity={isActive ? 0.98 : isInView ? 0.75 : 0.45}
                      />
                      {(isActive || isInView) && (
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
                      d="M24 28 C26 18 36 15 50 15 C64 15 74 18 76 28"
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
