"use client";

import styles from "./compass.module.css";

export function TravelCompass({ bearing = 32 }: { bearing?: number }) {
  return (
    <div
      aria-hidden="true"
      className={styles.stage}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        const el = event.currentTarget;
        const rect = el.getBoundingClientRect();
        el.style.setProperty(
          "--pitch",
          24 - (20 * (event.clientY - rect.top)) / rect.height + "deg",
        );
        el.style.setProperty("--yaw", (24 * (event.clientX - rect.left)) / rect.width - 12 + "deg");
      }}
      onPointerLeave={({ currentTarget }) => {
        currentTarget.style.removeProperty("--pitch");
        currentTarget.style.removeProperty("--yaw");
      }}
    >
      <div className={styles.case}>
        <div className={styles.face}>
          <svg viewBox="0 0 240 240" className={styles.dial}>
            <circle cx="120" cy="120" r="106" stroke="#927443" fill="none" />
            <circle cx="120" cy="120" r="71" stroke="#927443" strokeDasharray="1 4" fill="none" />
            {Array.from({ length: 16 }, (_, i) => (
              <g key={i} transform={`rotate(${22.5 * i} 120 120)`} opacity={i % 2 ? 0.52 : 1}>
                <path d={i % 2 ? "M120 68L128 120H120Z" : "M120 48L132 120H120Z"} fill="#9f723d" />
                <path d={i % 2 ? "M120 68L112 120H120Z" : "M120 48L108 120H120Z"} fill="#f2d697" />
              </g>
            ))}
            {["N", "E", "S", "W"].map((d, i) => (
              <text
                key={d}
                textAnchor="middle"
                fontSize="18"
                fontWeight="bold"
                fontFamily="Georgia,serif"
                fill={i === 0 ? "#f3b05d" : "#fff2d1"}
                x={[120, 207, 120, 33][i]}
                y={[39, 126, 214, 126][i]}
              >
                {d}
              </text>
            ))}
          </svg>
          <div
            className={styles.hand}
            style={{ transform: `translateZ(9px) rotate(${bearing}deg)` }}
          >
            <svg viewBox="0 0 240 240">
              <path d="M120 20L134 120H106Z" fill="#ff724f" />
              <path d="M120 20L134 120H120Z" fill="#ac301e" />
              <path d="M120 220L134 120H106Z" fill="#f9efe1" />
              <path d="M120 220L134 120H120Z" fill="#90abb1" />
            </svg>
          </div>
          <span className={styles.hub} />
        </div>
      </div>
    </div>
  );
}
