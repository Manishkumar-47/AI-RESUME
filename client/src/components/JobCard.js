import React, { useState, useEffect } from 'react';
import { jobAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const categoryColors = {
    'AI/ML': { bg: 'rgba(139,92,246,0.15)', border: 'rgba(139,92,246,0.4)', text: '#a78bfa' },
    'Data Science': { bg: 'rgba(6,182,212,0.15)', border: 'rgba(6,182,212,0.4)', text: '#22d3ee' },
    'Web Development': { bg: 'rgba(59,130,246,0.15)', border: 'rgba(59,130,246,0.4)', text: '#60a5fa' },
    'Backend': { bg: 'rgba(16,185,129,0.15)', border: 'rgba(16,185,129,0.4)', text: '#34d399' },
    'DevOps': { bg: 'rgba(245,158,11,0.15)', border: 'rgba(245,158,11,0.4)', text: '#fbbf24' },
    'Mobile': { bg: 'rgba(236,72,153,0.15)', border: 'rgba(236,72,153,0.4)', text: '#f472b6' },
    'Cloud': { bg: 'rgba(59,130,246,0.15)', border: 'rgba(59,130,246,0.4)', text: '#93c5fd' },
    'default': { bg: 'rgba(255,255,255,0.08)', border: 'rgba(255,255,255,0.15)', text: '#94a3b8' },
};

export default function JobCard({ job, isSaved = false, onSaveToggle }) {
    const { user } = useAuth();
    const [saved, setSaved] = useState(isSaved);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        setSaved(isSaved);
    }, [isSaved]);
    const cat = categoryColors[job.category] || categoryColors.default;

    const handleSave = async () => {
        if (!user) { alert('Please login to save jobs'); return; }
        setSaving(true);
        try {
            const res = await jobAPI.save(job._id);
            setSaved(res.data.saved);
            if (onSaveToggle) onSaveToggle(job._id, res.data.saved);
            if (res.data.saved) toast.success('Job saved!');
            else toast('Job removed from saved.');
        } catch (e) {
            console.error(e);
            toast.error('Failed to save job');
        }
        setSaving(false);
    };

    const matchColor = job.matchScore >= 70 ? '#22d3ee' : job.matchScore >= 40 ? '#fbbf24' : '#f87171';

    return (
        <div className="glass-card" style={{ padding: '20px', position: 'relative', overflow: 'hidden' }}>
            {/* Match Score Badge */}
            {job.matchScore !== undefined && (
                <div style={{
                    position: 'absolute', top: 16, right: 16,
                    background: `rgba(${job.matchScore >= 70 ? '34,211,238' : job.matchScore >= 40 ? '251,191,36' : '248,113,113'},0.15)`,
                    border: `1px solid ${matchColor}`,
                    color: matchColor, padding: '3px 10px', borderRadius: 20, fontSize: 12, fontWeight: 700,
                }}>{job.matchScore}% Match</div>
            )}

            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, marginBottom: 14 }}>
                <div style={{
                    width: 46, height: 46, borderRadius: 12, flexShrink: 0,
                    background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 18, fontWeight: 800,
                }}>
                    {job.company?.[0] || '?'}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                    <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: '#f1f5f9', marginBottom: 4 }}>
                        {job.title}
                    </h3>
                    <p style={{ margin: 0, color: '#94a3b8', fontSize: 13 }}>{job.company}</p>
                </div>
            </div>

            {/* Meta tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
                <span style={{
                    background: 'rgba(255,255,255,0.06)', padding: '4px 10px',
                    borderRadius: 14, fontSize: 12, color: '#94a3b8', display: 'flex', alignItems: 'center', gap: 4,
                }}>📍 {job.location}</span>
                <span style={{
                    background: 'rgba(255,255,255,0.06)', padding: '4px 10px',
                    borderRadius: 14, fontSize: 12, color: '#94a3b8',
                }}>⏰ {job.experience}</span>
                <span style={{
                    background: 'rgba(255,255,255,0.06)', padding: '4px 10px',
                    borderRadius: 14, fontSize: 12, color: '#94a3b8',
                }}>💰 {job.salary}</span>
                <span style={{
                    background: cat.bg, border: `1px solid ${cat.border}`,
                    color: cat.text, padding: '4px 10px', borderRadius: 14, fontSize: 12, fontWeight: 600,
                }}>{job.category}</span>
            </div>

            {/* Skills */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
                {(job.requiredSkills || []).slice(0, 5).map((skill, i) => (
                    <span key={i} className="skill-badge">{skill}</span>
                ))}
                {job.requiredSkills?.length > 5 && (
                    <span style={{ fontSize: 12, color: '#64748b', alignSelf: 'center' }}>
                        +{job.requiredSkills.length - 5} more
                    </span>
                )}
            </div>

            {/* Buttons */}
            <div style={{ display: 'flex', gap: 10 }}>
                <button onClick={() => toast.success('Application submitted successfully!')} className="neon-btn" style={{ flex: 1, padding: '10px 16px', fontSize: 13 }}>
                    <span>Apply Now</span>
                </button>
                <button onClick={handleSave} disabled={saving} style={{
                    padding: '10px 16px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.1)',
                    background: saved ? 'rgba(59,130,246,0.15)' : 'transparent',
                    color: saved ? '#60a5fa' : '#64748b', cursor: 'pointer', transition: 'all 0.3s',
                    fontSize: 18, lineHeight: 1,
                }}>
                    {saved ? '🔖' : '🤍'}
                </button>
            </div>
        </div>
    );
}
