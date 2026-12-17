import { RISK_COLORS } from "../../utils/riskEngine";

// Ardhobritto meter: kom (sobuj) / majhari (holud) / beshi (lal). Kanta level onujayi ghure.
const CX = 100;
const CY = 100;
const R = 78;
const point = (deg) => {
  const a = (deg * Math.PI) / 180;
  return [CX + R * Math.cos(a), CY - R * Math.sin(a)];
};
const arc = (from, to) => {
  const [x1, y1] = point(from);
  const [x2, y2] = point(to);
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${R} ${R} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
};

const NEEDLE = { low: -60, medium: 0, high: 60 };

const RiskGauge = ({ level }) => (
  <svg viewBox="0 0 200 118" className="w-full max-w-60" role="img" aria-label={level}>
    <path d={arc(178, 122)} stroke={RISK_COLORS.low} strokeWidth="16" fill="none" strokeLinecap="round" />
    <path d={arc(118, 62)} stroke={RISK_COLORS.medium} strokeWidth="16" fill="none" strokeLinecap="round" />
    <path d={arc(58, 2)} stroke={RISK_COLORS.high} strokeWidth="16" fill="none" strokeLinecap="round" />
    <g className="gauge-needle" style={{ transform: `rotate(${NEEDLE[level] ?? 0}deg)` }}>
      <line x1={CX} y1={CY} x2={CX} y2="34" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
    </g>
    <circle cx={CX} cy={CY} r="9" fill="currentColor" />
    <circle cx={CX} cy={CY} r="3.5" fill="var(--surface-solid)" />
  </svg>
);

export default RiskGauge;
