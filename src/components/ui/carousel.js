"use client";

import { useEffect, useId, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
} from "@hugeicons/core-free-icons";

function Slide({
  index,
  current,
  handleSlideClick,
  renderItem,
  item,
}) {
  const slideRef = useRef(null);
  const xRef = useRef(0);
  const yRef = useRef(0);
  const frameRef = useRef(0);

  useEffect(() => {
    const animate = () => {
      if (!slideRef.current) return;
      slideRef.current.style.setProperty("--x", `${xRef.current}px`);
      slideRef.current.style.setProperty("--y", `${yRef.current}px`);
      frameRef.current = requestAnimationFrame(animate);
    };

    frameRef.current = requestAnimationFrame(animate);
    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  const handleMouseMove = (event) => {
    const el = slideRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    xRef.current = event.clientX - (r.left + Math.floor(r.width / 2));
    yRef.current = event.clientY - (r.top + Math.floor(r.height / 2));
  };

  const handleMouseLeave = () => {
    xRef.current = 0;
    yRef.current = 0;
  };

  const isCurrent = current === index;

  return (
    <div className="[perspective:1200px] [transform-style:preserve-3d]">
      <li
        ref={slideRef}
        onClick={() => handleSlideClick(index)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: !isCurrent
            ? "scale(0.95) rotateX(6deg)"
            : "scale(1) rotateX(0deg)",
          transition: "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
          transformOrigin: "bottom",
        }}
        className={`relative flex flex-col w-[82vw] sm:w-[440px] lg:w-[480px] h-[270px] sm:h-[290px] mx-3 shrink-0 z-10 ${
          !isCurrent ? "opacity-75 hover:opacity-95" : "opacity-100"
        }`}
      >
        <div
          className="w-full h-full rounded-3xl transition-transform duration-150 ease-out"
          style={{
            transform: isCurrent
              ? "translate3d(calc(var(--x, 0px) / 36), calc(var(--y, 0px) / 36), 0)"
              : "none",
          }}
        >
          {renderItem(item, isCurrent)}
        </div>
      </li>
    </div>
  );
}

function CarouselControl({ type, title, handleClick }) {
  return (
    <button
      type="button"
      onClick={handleClick}
      title={title}
      aria-label={title}
      className="w-10 h-10 flex items-center justify-center bg-[#F7F8FC] hover:bg-white border border-slate-200/90 text-slate-800 hover:text-indigo-600 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-95 transition-all duration-200 cursor-pointer shadow-xs"
    >
      <HugeiconsIcon
        icon={type === "previous" ? ArrowLeft01Icon : ArrowRight01Icon}
        size={17}
        strokeWidth={1.8}
      />
    </button>
  );
}

export default function Carousel({ items, renderItem, resetKey }) {
  const [current, setCurrent] = useState(0);
  const id = useId();

  useEffect(() => {
    setCurrent(0);
  }, [resetKey]);

  const safeCurrent =
    items.length === 0 ? 0 : Math.min(current, items.length - 1);

  const handlePreviousClick = () => {
    if (items.length <= 1) return;
    const previous = safeCurrent - 1;
    setCurrent(previous < 0 ? items.length - 1 : previous);
  };

  const handleNextClick = () => {
    if (items.length <= 1) return;
    const next = safeCurrent + 1;
    setCurrent(next === items.length ? 0 : next);
  };

  const handleSlideClick = (index) => {
    if (safeCurrent !== index) {
      setCurrent(index);
    }
  };

  if (items.length === 0) return null;

  return (
    <div
      className="relative w-full overflow-hidden py-4"
      aria-labelledby={`carousel-heading-${id}`}
    >
      <div className="relative w-[82vw] sm:w-[440px] lg:w-[480px] h-[280px] sm:h-[300px] mx-auto">
        <ul
          className="absolute flex -mx-3 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            transform: `translateX(-${safeCurrent * (100 / items.length)}%)`,
          }}
        >
          {items.map((item, index) => (
            <Slide
              key={item.id || index}
              item={item}
              index={index}
              current={safeCurrent}
              handleSlideClick={handleSlideClick}
              renderItem={renderItem}
            />
          ))}
        </ul>
      </div>

      {/* Controls & indicator */}
      {items.length > 1 && (
        <div className="mt-6 flex items-center justify-center gap-4">
          <CarouselControl
            type="previous"
            title="Go to previous service"
            handleClick={handlePreviousClick}
          />

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100/80 border border-slate-200/70">
            {items.map((item, idx) => (
              <button
                key={item.id || idx}
                type="button"
                aria-label={`Go to ${item.title}`}
                onClick={() => setCurrent(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  safeCurrent === idx
                    ? "w-6 bg-indigo-600"
                    : "w-1.5 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>

          <CarouselControl
            type="next"
            title="Go to next service"
            handleClick={handleNextClick}
          />
        </div>
      )}
    </div>
  );
}
