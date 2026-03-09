import React from 'react';

export default function SkillChart({ skills = [], title = 'Skills', color = '#3b82f6' }) {
    if (!skills.length) return (
        <div style={{ textAlign: 'center', color: '#64748b', padding: '20px 0' }}>
            No skills detected yet
        </div>
    );

    const skillLevels = skills.map((s, i) => ({
        name: s,
        level: Math.floor(60 + Math.random() * 40),
    }));

    return (
        <div>
            {title && <h4 style={{ margin: '0 0 16px', fontSize: 15, fontWeight: 600, color: '#f1f5f9' }}>{title}</h4>}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {skillLevels.map((skill, i) => (
                    <div key={i}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13 }}>
                            <span style={{ color: '#e2e8f0', fontWeight: 500 }}>{skill.name}</span>
                            <span style={{ color: '#94a3b8' }}>{skill.level}%</span>
                        </div>
                        <div className="progress-bar" style={{ height: 6 }}>
                            <div
                                className="progress-fill"
                                style={{
                                    width: `${skill.level}%`,
                                    background: `linear-gradient(90deg, ${color}, ${color}cc)`,
                                    animation: `none`,
                                    transition: 'width 1.2s ease',
                                }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export function SkillBadgeGrid({ skills = [], color }) {
    const palette = [
        { bg: 'rgba(59,130,246,0.15)', border: 'rgba(59,130,246,0.35)', text: '#93c5fd' },
        { bg: 'rgba(139,92,246,0.15)', border: 'rgba(139,92,246,0.35)', text: '#c4b5fd' },
        { bg: 'rgba(6,182,212,0.15)', border: 'rgba(6,182,212,0.35)', text: '#67e8f9' },
        { bg: 'rgba(16,185,129,0.15)', border: 'rgba(16,185,129,0.35)', text: '#6ee7b7' },
        { bg: 'rgba(245,158,11,0.15)', border: 'rgba(245,158,11,0.35)', text: '#fcd34d' },
    ];

    return (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {skills.map((skill, i) => {
                const c = palette[i % palette.length];
                return (
                    <span key={i} style={{
                        background: c.bg, border: `1px solid ${c.border}`, color: c.text,
                        padding: '5px 14px', borderRadius: 20, fontSize: 13, fontWeight: 600,
                        display: 'flex', alignItems: 'center', gap: 5,
                    }}>
                        ✦ {skill}
                    </span>
                );
            })}
        </div>
    );
}

export function CircularScore({ score, label, size = 100, color = '#3b82f6' }) {
    const r = (size - 14) / 2;
    const circumference = 2 * Math.PI * r;
    const dashOffset = circumference - (score / 100) * circumference;

    let scoreColor = color;
    if (score >= 80) scoreColor = '#22d3ee';
    else if (score >= 60) scoreColor = '#60a5fa';
    else if (score >= 40) scoreColor = '#fbbf24';
    else scoreColor = '#f87171';

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <div style={{ position: 'relative', width: size, height: size }}>
                <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: 'rotate(-90deg)' }}>
                    <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={10} />
                    <circle
                        cx={size / 2} cy={size / 2} r={r} fill="none"
                        stroke={scoreColor} strokeWidth={10}
                        strokeDasharray={circumference}
                        strokeDashoffset={dashOffset}
                        strokeLinecap="round"
                        style={{ transition: 'stroke-dashoffset 1.2s ease', filter: `drop-shadow(0 0 8px ${scoreColor})` }}
                    />
                </svg>
                <div style={{
                    position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
                    textAlign: 'center',
                }}>
                    <div style={{ fontSize: size * 0.24, fontWeight: 800, color: scoreColor, lineHeight: 1 }}>{score}%</div>
                </div>
            </div>
            {label && <span style={{ color: '#94a3b8', fontSize: 13, fontWeight: 600, textAlign: 'center' }}>{label}</span>}
        </div>
    );
}
