"use client";

import { useEffect, useRef, useState } from "react";
import { onTapContent } from "../../data/onTap";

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
                <div className="lt-tap-card__glass" aria-hidden="true">
                  <div
                    className="lt-tap-card__liquid"
                    style={{ "--lt-fill": `${fillLevel}%` }}
                  >
                    <span className="lt-tap-card__wave lt-tap-card__wave--1" />
                    <span className="lt-tap-card__wave lt-tap-card__wave--2" />
                    <span className="lt-tap-card__foam" />
                    <span className="lt-tap-card__bubbles">
                      <i />
                      <i />
                      <i />
                    </span>
                  </div>
                  <div className="lt-tap-card__rim" />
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
