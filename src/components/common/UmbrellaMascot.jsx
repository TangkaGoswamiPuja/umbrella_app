import { useId } from "react";

// Chhata mascot: open hole bristi-r phota porte thake, close hole shorto hoye jay.
const UmbrellaMascot = ({ open = true, size = 220, onClick, label, className = "" }) => {
  const gid = useId();
  const Tag = onClick ? "button" : "div";
  return (
    <Tag
      {...(onClick ? { type: "button", onClick, "aria-label": label } : {})}
      className={`inline-block ${onClick ? "cursor-pointer" : ""} ${className}`}
      style={{ width: size, height: size * 1.1, background: "none", border: 0, padding: 0 }}
    >
      <svg viewBox="0 0 200 220" width="100%" height="100%" aria-hidden="true">
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#38bdf8" />
            <stop offset="1" stopColor="#6366f1" />
          </linearGradient>
        </defs>

        {open &&
          [20, 62, 140, 180].map((x, i) => (
            <line
              key={x}
              className="mascot-drop"
              x1={x}
              y1="108"
              x2={x - 4}
              y2="122"
              stroke="#7dd3fc"
              strokeWidth="3"
              strokeLinecap="round"
              style={{ animationDelay: `${i * 0.25}s` }}
            />
          ))}

        <path
          d="M100 100 V172 a15 15 0 0 1 -30 0"
          fill="none"
          stroke="#475569"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path d="M100 24 V10" stroke="#475569" strokeWidth="5" strokeLinecap="round" />

        <g className="mascot-canopy" style={{ transform: `scaleX(${open ? 1 : 0.26})` }}>
          <path
            d="M10 100 Q100 -20 190 100 Q165 84 145 100 Q122 82 100 100 Q78 82 55 100 Q35 84 10 100 Z"
            fill={`url(#${gid})`}
          />
          <path d="M100 24 L56 98 M100 24 L144 98 M100 24 L100 98" stroke="rgba(255,255,255,0.35)" strokeWidth="3" fill="none" />
          <g className="mascot-face" style={{ opacity: open ? 1 : 0 }}>
            <circle cx="78" cy="68" r="5" fill="#fff" />
            <circle cx="122" cy="68" r="5" fill="#fff" />
            <circle cx="79" cy="69" r="2.4" fill="#1e1b4b" />
            <circle cx="123" cy="69" r="2.4" fill="#1e1b4b" />
            <path d="M88 82 Q100 94 112 82" stroke="#fff" strokeWidth="3.5" fill="none" strokeLinecap="round" />
            <circle cx="64" cy="80" r="5" fill="#f9a8d4" opacity="0.7" />
            <circle cx="136" cy="80" r="5" fill="#f9a8d4" opacity="0.7" />
          </g>
        </g>
      </svg>
    </Tag>
  );
};

export default UmbrellaMascot;
