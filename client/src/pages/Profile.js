import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';

const EDUCATION_OPTIONS = ['BCA', 'B.Tech', 'MCA', 'MBA', 'B.Sc', 'Other'];
const EXPERIENCE_OPTIONS = ['Beginner', 'Intermediate', 'Advanced'];
const ROLE_OPTIONS = ['Software Developer', 'Web Developer', 'Data Scientist', 'AI Engineer', 'Mobile Developer', 'DevOps Engineer', 'Full Stack Developer', 'Machine Learning Engineer'];
const LOCATION_OPTIONS = ['Remote', 'India', 'USA', 'Europe', 'Any'];
const ALL_SKILLS = [
    'C++', 'Python', 'JavaScript', 'Java', 'TypeScript', 'Go', 'Rust',
    'HTML', 'CSS', 'React', 'Angular', 'Vue', 'Node.js', 'Express',
    'Django', 'Flask', 'Spring', 'SQL', 'MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'Firebase',
    'Machine Learning', 'Deep Learning', 'TensorFlow', 'PyTorch', 'Scikit-learn',
    'Data Analysis', 'Data Science', 'Pandas', 'NumPy', 'Tableau', 'Power BI',
    'AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Git', 'Linux', 'Bash',
    'React Native', 'Flutter', 'Android', 'iOS', 'GraphQL', 'REST API',
    'PHP', 'Ruby', 'Ruby on Rails', 'Scala', 'R',
];

export default function Profile() {
    const { user, updateUser } = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState({
        name: '', education: 'B.Tech', skills: [],
        experienceLevel: 'Beginner', preferredRole: 'Software Developer',
        preferredLocation: 'Remote', bio: '', githubProfile: '',
    });
    const [loading, setLoading] = useState(false);
    const [saved, setSaved] = useState(false);
    const [error, setError] = useState('');
    const [skillSearch, setSkillSearch] = useState('');

    useEffect(() => {
        if (!user) { navigate('/login'); return; }
        setForm({
            name: user.name || '',
            education: user.education || 'B.Tech',
            skills: user.skills || [],
            experienceLevel: user.experienceLevel || 'Beginner',
            preferredRole: user.preferredRole || 'Software Developer',
            preferredLocation: user.preferredLocation || 'Remote',
            bio: user.bio || '',
            githubProfile: user.githubProfile || '',
        });
    }, [user]);

    const toggleSkill = (skill) => {
        setForm(prev => ({
            ...prev,
            skills: prev.skills.includes(skill)
                ? prev.skills.filter(s => s !== skill)
                : [...prev.skills, skill],
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true); setError(''); setSaved(false);
        try {
            const res = await authAPI.updateProfile(form);
            updateUser(res.data);
            setSaved(true);
            setTimeout(() => setSaved(false), 3000);
        } catch (err) {
            setError(err.response?.data?.message || 'Update failed');
        }
        setLoading(false);
    };

    const filteredSkills = skillSearch
        ? ALL_SKILLS.filter(s => s.toLowerCase().includes(skillSearch.toLowerCase()))
        : ALL_SKILLS;

    if (!user) return null;

    return (
        <div style={{ minHeight: '100vh', background: '#030712', padding: '90px 24px 60px' }}>
            <div style={{ maxWidth: 860, margin: '0 auto' }}>

                {/* Header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 40 }}>
                    <div style={{
                        width: 72, height: 72, borderRadius: '50%',
                        background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 28, fontWeight: 800, color: 'white',
                        boxShadow: '0 0 30px rgba(59,130,246,0.4)',
                    }}>{user.name?.[0]?.toUpperCase() || 'U'}</div>
                    <div>
                        <h1 style={{ margin: 0, fontSize: 28, fontWeight: 800 }}>
                            <span className="gradient-text">My Profile</span>
                        </h1>
                        <p style={{ margin: '4px 0 0', color: '#64748b', fontSize: 14 }}>
                            Build your career profile and get personalized AI insights
                        </p>
                    </div>
                </div>

                <form onSubmit={handleSubmit}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

                        {/* Basic Info */}
                        <div className="glass-card" style={{ padding: 32 }}>
                            <h2 style={{ margin: '0 0 24px', fontSize: 18, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
                                👤 Basic Information
                            </h2>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#94a3b8', marginBottom: 8 }}>Full Name *</label>
                                    <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                                        placeholder="Manish Kumar" className="input-field" />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#94a3b8', marginBottom: 8 }}>Email</label>
                                    <input value={user.email} disabled className="input-field" style={{ opacity: 0.5, cursor: 'not-allowed' }} />
                                </div>
                                <div style={{ gridColumn: '1/-1' }}>
                                    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#94a3b8', marginBottom: 8 }}>Bio</label>
                                    <textarea value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })}
                                        placeholder="Tell employers about yourself..."
                                        className="input-field" style={{ minHeight: 80, resize: 'vertical', fontFamily: 'Inter, sans-serif' }} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#94a3b8', marginBottom: 8 }}>GitHub Profile</label>
                                    <input value={form.githubProfile} onChange={e => setForm({ ...form, githubProfile: e.target.value })}
                                        placeholder="https://github.com/username" className="input-field" />
                                </div>
                            </div>
                        </div>

                        {/* Education & Experience */}
                        <div className="glass-card" style={{ padding: 32 }}>
                            <h2 style={{ margin: '0 0 24px', fontSize: 18, fontWeight: 700 }}>🎓 Education & Experience</h2>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 20 }}>
                                {[
                                    { label: 'Education', key: 'education', options: EDUCATION_OPTIONS },
                                    { label: 'Experience Level', key: 'experienceLevel', options: EXPERIENCE_OPTIONS },
                                    { label: 'Preferred Role', key: 'preferredRole', options: ROLE_OPTIONS },
                                    { label: 'Preferred Location', key: 'preferredLocation', options: LOCATION_OPTIONS },
                                ].map(({ label, key, options }) => (
                                    <div key={key}>
                                        <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#94a3b8', marginBottom: 8 }}>{label}</label>
                                        <select value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })}
                                            className="input-field" style={{ cursor: 'pointer' }}>
                                            {options.map(o => <option key={o} value={o} style={{ background: '#0f172a' }}>{o}</option>)}
                                        </select>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Skills */}
                        <div className="glass-card" style={{ padding: 32 }}>
                            <h2 style={{ margin: '0 0 8px', fontSize: 18, fontWeight: 700 }}>⚡ Skills</h2>
                            <p style={{ margin: '0 0 20px', color: '#64748b', fontSize: 13 }}>
                                Select all skills that apply. Selected: <strong style={{ color: '#60a5fa' }}>{form.skills.length}</strong>
                            </p>

                            {/* Search skills */}
                            <input
                                value={skillSearch} onChange={e => setSkillSearch(e.target.value)}
                                placeholder="🔍 Search skills..."
                                className="input-field" style={{ marginBottom: 16 }}
                            />

                            {/* Selected skills */}
                            {form.skills.length > 0 && (
                                <div style={{ marginBottom: 16, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                                    {form.skills.map(s => (
                                        <span key={s} onClick={() => toggleSkill(s)} style={{
                                            background: 'linear-gradient(135deg,rgba(59,130,246,0.2),rgba(139,92,246,0.2))',
                                            border: '1px solid rgba(59,130,246,0.4)', color: '#93c5fd',
                                            padding: '5px 14px', borderRadius: 20, fontSize: 13, cursor: 'pointer',
                                            display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600,
                                        }}>
                                            {s} <span style={{ fontSize: 14 }}>×</span>
                                        </span>
                                    ))}
                                </div>
                            )}

                            {/* All skills grid */}
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                                {filteredSkills.map(skill => (
                                    <button key={skill} type="button" onClick={() => toggleSkill(skill)} style={{
                                        padding: '7px 16px', borderRadius: 20, fontSize: 13, cursor: 'pointer',
                                        background: form.skills.includes(skill) ? 'linear-gradient(135deg,#3b82f6,#8b5cf6)' : 'rgba(255,255,255,0.05)',
                                        color: form.skills.includes(skill) ? 'white' : '#94a3b8',
                                        border: form.skills.includes(skill) ? 'none' : '1px solid rgba(255,255,255,0.1)',
                                        transition: 'all 0.2s', fontFamily: 'Inter, sans-serif',
                                    }}>{skill}</button>
                                ))}
                            </div>
                        </div>

                        {/* Notifications & Submit */}
                        <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
                            {error && (
                                <div style={{ color: '#f87171', fontSize: 14, flex: 1 }}>⚠️ {error}</div>
                            )}
                            {saved && (
                                <div style={{ color: '#4ade80', fontSize: 14, flex: 1 }}>✅ Profile updated successfully!</div>
                            )}
                            <button type="submit" disabled={loading} className="neon-btn" style={{ padding: '14px 48px', fontSize: 16, marginLeft: 'auto' }}>
                                <span>{loading ? 'Saving...' : '🚀 Generate Career Insights'}</span>
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}
