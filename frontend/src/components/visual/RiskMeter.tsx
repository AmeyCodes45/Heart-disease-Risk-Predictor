import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface RiskMeterProps {
    riskProbability: number;
    riskLevel: 'low' | 'moderate' | 'high';
}

// ── Geometry helpers ───────────────────────────────────────────────────────
const CX = 160;
const CY = 145;
const R = 120;

/** Convert a 0-100 value to an SVG arc-point on the half circle.
 *  0 → leftmost, 50 → top, 100 → rightmost  (180° sweep) */
function polarToXY(value: number): { x: number; y: number } {
    const angleDeg = 180 - value * 1.8;          // 180° → 0°
    const rad = (angleDeg * Math.PI) / 180;
    return {
        x: CX + R * Math.cos(rad),
        y: CY - R * Math.sin(rad),
    };
}

/** Build an SVG arc path from startVal to endVal (0-100). */
function arcPath(startVal: number, endVal: number): string {
    const s = polarToXY(startVal);
    const e = polarToXY(endVal);
    return `M ${s.x} ${s.y} A ${R} ${R} 0 0 1 ${e.x} ${e.y}`;
}

// ── Zone configs ───────────────────────────────────────────────────────────
const zones = [
    { from: 0, to: 33, color: '#10b981' },   // green
    { from: 33, to: 66, color: '#f59e0b' },   // amber
    { from: 66, to: 100, color: '#ef4444' },   // red
];

const levelConfig = {
    low: { label: 'Low Risk', bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-300', dot: 'bg-emerald-500' },
    moderate: { label: 'Moderate Risk', bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-300', dot: 'bg-amber-500' },
    high: { label: 'High Risk', bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-300', dot: 'bg-red-500' },
};

const RiskMeter: React.FC<RiskMeterProps> = ({ riskProbability, riskLevel }) => {
    const [displayValue, setDisplayValue] = useState(0);
    const rafRef = useRef<number | null>(null);

    useEffect(() => {
        const start = performance.now();
        const duration = 1600; // ms

        const animate = (now: number) => {
            const elapsed = now - start;
            const t = Math.min(elapsed / duration, 1);
            // ease-out cubic
            const eased = 1 - Math.pow(1 - t, 3);
            setDisplayValue(eased * riskProbability);
            if (t < 1) {
                rafRef.current = requestAnimationFrame(animate);
            }
        };

        rafRef.current = requestAnimationFrame(animate);
        return () => { if (rafRef.current !== null) cancelAnimationFrame(rafRef.current); };
    }, [riskProbability]);

    const cfg = levelConfig[riskLevel];

    // Needle
    const needle = polarToXY(displayValue);
    const needleColor = displayValue < 33 ? '#10b981' : displayValue < 66 ? '#f59e0b' : '#ef4444';

    return (
        <div className="flex flex-col items-center gap-4">
            {/* ── Gauge SVG ── */}
            <div className="relative">
                <svg
                    viewBox="0 0 320 188"
                    width="380"
                    height="224"
                    className="drop-shadow-lg"
                    aria-label={`Risk meter: ${Math.round(displayValue)}%`}
                >
                    {/* Defs: gradient for track */}
                    <defs>
                        <linearGradient id="trackGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#10b981" />
                            <stop offset="50%" stopColor="#f59e0b" />
                            <stop offset="100%" stopColor="#ef4444" />
                        </linearGradient>
                        <filter id="glow">
                            <feGaussianBlur stdDeviation="3" result="blur" />
                            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                        </filter>
                    </defs>

                    {/* ── Background track (full 0-100) ── */}
                    <path
                        d={arcPath(0, 100)}
                        fill="none"
                        stroke="#e5e7eb"
                        strokeWidth="18"
                        strokeLinecap="round"
                    />

                    {/* ── Coloured zone arcs (always shown at 30% opacity) ── */}
                    {zones.map((z) => (
                        <path
                            key={z.from}
                            d={arcPath(z.from, z.to)}
                            fill="none"
                            stroke={z.color}
                            strokeWidth="18"
                            strokeLinecap="butt"
                            opacity="0.25"
                        />
                    ))}

                    {/* ── Filled progress arc ── */}
                    <motion.path
                        d={arcPath(0, displayValue)}
                        fill="none"
                        stroke="url(#trackGrad)"
                        strokeWidth="18"
                        strokeLinecap="round"
                        filter="url(#glow)"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0, ease: 'linear' }}
                    />

                    {/* ── Tick marks ── */}
                    {[0, 25, 50, 75, 100].map((v) => {
                        const pt = polarToXY(v);
                        const inner = polarToXY(v); // same angle, smaller radius
                        const angleDeg = 180 - v * 1.8;
                        const rad = (angleDeg * Math.PI) / 180;
                        const innerX = CX + (R - 14) * Math.cos(rad);
                        const innerY = CY - (R - 14) * Math.sin(rad);
                        return (
                            <line
                                key={v}
                                x1={innerX} y1={innerY}
                                x2={pt.x} y2={pt.y}
                                stroke="#9ca3af"
                                strokeWidth="2"
                                strokeLinecap="round"
                            />
                        );
                        void inner;
                    })}

                    {/* ── Tick labels ── */}
                    {[0, 25, 50, 75, 100].map((v) => {
                        const angleDeg = 180 - v * 1.8;
                        const rad = (angleDeg * Math.PI) / 180;
                        const lx = CX + (R + 18) * Math.cos(rad);
                        const ly = CY - (R + 18) * Math.sin(rad);
                        return (
                            <text
                                key={v}
                                x={lx} y={ly}
                                textAnchor="middle"
                                dominantBaseline="middle"
                                fontSize="11"
                                fill="#6b7280"
                                fontFamily="Inter, sans-serif"
                            >
                                {v}
                            </text>
                        );
                    })}

                    {/* ── Needle ── */}
                    <motion.line
                        x1={CX} y1={CY}
                        x2={needle.x} y2={needle.y}
                        stroke={needleColor}
                        strokeWidth="3"
                        strokeLinecap="round"
                        filter="url(#glow)"
                    />

                    {/* ── Needle pivot ── */}
                    <circle cx={CX} cy={CY} r="10" fill="white" stroke="#e5e7eb" strokeWidth="2" />
                    <circle cx={CX} cy={CY} r="5" fill={needleColor} />

                    {/* ── Centre percentage text ── */}
                    <text
                        x={CX} y={CY - 38}
                        textAnchor="middle"
                        fontSize="32"
                        fontWeight="bold"
                        fill="#1f2937"
                        fontFamily="Inter, sans-serif"
                    >
                        {Math.round(displayValue)}%
                    </text>
                    <text
                        x={CX} y={CY - 18}
                        textAnchor="middle"
                        fontSize="11"
                        fill="#9ca3af"
                        fontFamily="Inter, sans-serif"
                    >
                        Risk Score
                    </text>

                    {/* ── Low / High labels ── */}
                    <text x="22" y="180" fontSize="11" fill="#10b981" fontFamily="Inter, sans-serif" fontWeight="600">LOW</text>
                    <text x="282" y="180" fontSize="11" fill="#ef4444" fontFamily="Inter, sans-serif" fontWeight="600" textAnchor="middle">HIGH</text>
                </svg>
            </div>

            {/* ── Risk level badge ── */}
            <div className={`inline-flex items-center gap-2 px-5 py-2 rounded-full border ${cfg.bg} ${cfg.border}`}>
                <span className={`w-2.5 h-2.5 rounded-full ${cfg.dot}`} />
                <span className={`font-semibold text-sm tracking-wide ${cfg.text}`}>{cfg.label}</span>
            </div>
        </div>
    );
};

export default RiskMeter;
