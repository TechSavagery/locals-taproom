"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { recordsContent } from "../../data/records";

const VISIBLE_RANGE = 2;

const RecordShelf = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const touchStartX = useRef(null);
  const vinylPopTimer = useRef(null);
  const stageRef = useRef(null);
  const album = recordsContent[activeIndex];

  const goTo = useCallback(
    (nextIndex) => {
      if (isAnimating) return;
      const total = recordsContent.length;
      const normalized = ((nextIndex % total) + total) % total;
      if (normalized === activeIndex) return;

      setIsAnimating(true);
      setActiveIndex(normalized);

      window.clearTimeout(vinylPopTimer.current);
      vinylPopTimer.current = window.setTimeout(() => {
        setIsAnimating(false);
      }, 700);
    },
    [activeIndex, isAnimating]
  );

  useEffect(() => {
    return () => window.clearTimeout(vinylPopTimer.current);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "ArrowLeft") goTo(activeIndex - 1);
      if (event.key === "ArrowRight") goTo(activeIndex + 1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, goTo]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;

    const onTouchStartNative = (event) => {
      touchStartX.current = event.changedTouches[0].clientX;
    };

    const onTouchMoveNative = (event) => {
      if (touchStartX.current == null) return;
      const delta = event.changedTouches[0].clientX - touchStartX.current;
      if (Math.abs(delta) > 12) event.preventDefault();
    };

    const onTouchEndNative = (event) => {
      if (touchStartX.current == null) return;
      const delta = event.changedTouches[0].clientX - touchStartX.current;
      touchStartX.current = null;
      if (Math.abs(delta) < 40) return;
      if (delta > 0) goTo(activeIndex - 1);
      else goTo(activeIndex + 1);
    };

    stage.addEventListener("touchstart", onTouchStartNative, { passive: true });
    stage.addEventListener("touchmove", onTouchMoveNative, { passive: false });
    stage.addEventListener("touchend", onTouchEndNative, { passive: true });

    return () => {
      stage.removeEventListener("touchstart", onTouchStartNative);
      stage.removeEventListener("touchmove", onTouchMoveNative);
      stage.removeEventListener("touchend", onTouchEndNative);
    };
  }, [activeIndex, goTo]);

  return (
    <div className="record-shelf">
      <div
        ref={stageRef}
        className="record-shelf__stage"
        role="region"
        aria-roledescription="carousel"
        aria-label="Vinyl records on the deck"
      >
        <button
          type="button"
          className="record-shelf__nav record-shelf__nav--prev"
          aria-label="Previous record"
          onClick={() => goTo(activeIndex - 1)}
        >
          <i className="lnil lnil-chevron-left" aria-hidden="true"></i>
        </button>

        <div className="record-shelf__rail">
          {recordsContent.map((record, index) => {
            const rawOffset = index - activeIndex;
            let offset = rawOffset;
            const half = Math.floor(recordsContent.length / 2);
            if (offset > half) offset -= recordsContent.length;
            if (offset < -half) offset += recordsContent.length;

            const isActive = offset === 0;
            const isVisible = Math.abs(offset) <= VISIBLE_RANGE;

            return (
              <button
                type="button"
                key={record.id}
                className={[
                  "record-sleeve",
                  isActive ? "is-active" : "",
                  isVisible ? "is-visible" : "is-hidden",
                ]
                  .filter(Boolean)
                  .join(" ")}
                style={{
                  "--offset": offset,
                  "--abs-offset": Math.abs(offset),
                  zIndex: isActive ? 30 : 20 - Math.abs(offset),
                }}
                onClick={() => goTo(index)}
                aria-label={`${record.artist} — ${record.title}`}
                aria-current={isActive ? "true" : undefined}
                tabIndex={isVisible ? 0 : -1}
              >
                <span className="record-sleeve__stack">
                  <span
                    className={`record-vinyl ${
                      isActive && !isAnimating ? "is-out" : ""
                    }`}
                    aria-hidden="true"
                  >
                    <span className="record-vinyl__disc">
                      <span className="record-vinyl__grooves"></span>
                      <span
                        className="record-vinyl__label"
                        style={{ backgroundImage: `url(${record.cover})` }}
                      ></span>
                    </span>
                  </span>

                  <span className="record-sleeve__jacket">
                    <img
                      src={record.cover}
                      alt=""
                      className="record-sleeve__art"
                      draggable="false"
                      loading={Math.abs(offset) <= 1 ? "eager" : "lazy"}
                    />
                    <span className="record-sleeve__spine" aria-hidden="true"></span>
                    <span className="record-sleeve__shadow" aria-hidden="true"></span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className="record-shelf__nav record-shelf__nav--next"
          aria-label="Next record"
          onClick={() => goTo(activeIndex + 1)}
        >
          <i className="lnil lnil-chevron-right" aria-hidden="true"></i>
        </button>
      </div>

      <div className="record-shelf__dots" role="tablist" aria-label="Album picker">
        {recordsContent.map((record, index) => (
          <button
            type="button"
            key={record.id}
            className={`record-shelf__dot ${
              index === activeIndex ? "is-active" : ""
            }`}
            aria-label={`Show ${record.title}`}
            aria-selected={index === activeIndex}
            onClick={() => goTo(index)}
          />
        ))}
      </div>

      <div
        className={`record-shelf__details ${isAnimating ? "is-swapping" : ""}`}
        key={album.id}
      >
        <p className="record-shelf__eyebrow">
          Now spinning · {album.year} · {album.label}
        </p>
        <h3 className="record-shelf__title">{album.title}</h3>
        <p className="record-shelf__artist">{album.artist}</p>
        <p className="record-shelf__description">{album.description}</p>

        <ol className="record-shelf__tracks">
          {album.tracks.map((track, index) => (
            <li key={`${album.id}-${track}`}>
              <span className="record-shelf__track-num">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="record-shelf__track-name">{track}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
};

export default RecordShelf;
