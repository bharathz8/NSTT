"use client";

import { useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import styles from "./MobileSlides.module.css";

export function MobileSlides({
  label,
  names,
  children,
  className = "",
}: {
  label: string;
  names: string[];
  children: ReactNode;
  className?: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  function go(i: number) {
    const row = track.current;
    if (!row || !row.children[i]) return;
    if (row.getBoundingClientRect().top > window.innerHeight / 2) {
      row.parentElement?.scrollIntoView({ block: "start" });
    }
    row.scrollTo({ left: (row.children[i] as HTMLElement).offsetLeft });
  }
  return (
    <div className={styles.slider} role="group" aria-label={label}>
      <div className={styles.controls}>
        <select
          aria-label={"Choose " + label}
          value={index}
          onChange={(e) => go(Number(e.target.value))}
        >
          {names.map((name, i) => (
            <option key={name} value={i}>
              {name}
            </option>
          ))}
        </select>
        <span aria-live="polite">
          {index + 1} / {names.length}
        </span>
        <button
          type="button"
          aria-label={"Previous " + label}
          disabled={!index}
          onClick={() => go(index - 1)}
        >
          <ArrowLeft size={17} />
        </button>
        <button
          type="button"
          aria-label={"Next " + label}
          disabled={index === names.length - 1}
          onClick={() => go(index + 1)}
        >
          <ArrowRight size={17} />
        </button>
      </div>
      <div
        ref={track}
        className={styles.track + " " + className}
        onScroll={(e) => {
          const row = e.currentTarget;
          const step = (row.children[1] as HTMLElement)?.offsetLeft;
          if (step)
            setIndex(Math.min(names.length - 1, Math.max(0, Math.round(row.scrollLeft / step))));
        }}
      >
        {children}
      </div>
    </div>
  );
}
