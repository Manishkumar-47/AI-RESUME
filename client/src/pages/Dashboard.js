import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { jobAPI, resumeAPI } from '../services/api';
import JobCard from '../components/JobCard';
import { CircularScore, SkillBadgeGrid } from '../components/SkillChart';

const CAREER_ROADMAPS = {
    'Machine Learning Engineer': ['Learn Python & NumPy', 'Master Statistics', 'Study Scikit-learn', 'Learn TensorFlow/PyTorch', 'Build ML Projects', 'Learn MLOps', 'Apply for Jobs'],
    'Data Scientist': ['Learn Python & R', 'Study Statistics', 'Master Pandas & NumPy', 'Learn ML Algorithms', 'Practice Data Visualization', 'Build Kaggle Projects', 'Apply for Jobs'],
    'Full Stack Developer': ['Master HTML/CSS/JS', 'Learn React.js', 'Learn Node.js & Express', 'Master MongoDB', 'Build Full Stack Projects', 'Learn DevOps Basics', 'Apply for Jobs'],
    'Frontend Developer': ['Master HTML & CSS', 'Learn JavaScript', 'Learn React/Vue/Angular', 'Study TypeScript', 'UX/UI Design Basics', 'Build Portfolio Projects', 'Apply for Jobs'],
    'Backend Developer': ['Choose a Language (Python/Node/Java)', 'Learn REST APIs', 'Master SQL & NoSQL DBs', 'Learn Auth & Security', 'Study Microservices', 'Learn Cloud (AWS/GCP)', 'Apply for Jobs'],
    'DevOps Engineer': ['Learn Linux & Bash', 'Master Git & CI/CD', 'Learn Docker', 'Study Kubernetes', 'Learn Cloud (AWS/Azure)', 'Practice IaC (Terraform)', 'Apply for Jobs'],
    'default': ['Identify Your Target Role', 'Learn Core Programming', 'Build 3-5 Projects', 'Create Portfolio', 'Practice DSA', 'Network on LinkedIn', 'Apply & Interview'],
};

export default function Dashboard() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [jobs, setJobs] = useState([]);
    const [savedJobs, setSavedJobs] = useState([]);
    const [resume, setResume] = useState(null);
    const [skillGap, setSkillGap] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('overview');
    const [targetRole, setTargetRole] = useState('');
    const [gapLoading, setGapLoading] = useState(false);

    useEffect(() => {
        if (!user) { navigate('/login'); return; }
        loadData();
        setTargetRole(user.preferredRole || 'Full Stack Developer');
    }, [user]);

    const loadData = async () => {
        setLoading(true);
        try {
            const [jobRes, savedRes] = await Promise.all([
                jobAPI.recommend(user?.skills || []),
                jobAPI.getSaved().catch(() => ({ data: [] })),
            ]);
            setJobs(jobRes.data.slice(0, 6));
            setSavedJobs(savedRes.data);

            // Try to load resume data
            try {
                const rRes = await resumeAPI.getLatest();
                setResume(rRes.data);
            } catch (e) { /* no resume yet */ }
        } catch (e) { console.error(e); }
        setLoading(false);
    };

    const analyzeGap = async () => {
        if (!targetRole) return;
        setGapLoading(true);
        try {
            const res = await jobAPI.skillGap({ skills: user?.skills || [], targetRole });
            setSkillGap(res.data);
        } catch (e) { setSkillGap(null); }
        setGapLoading(false);
    };

    const roadmap = CAREER_ROADMAPS[user?.preferredRole] || CAREER_ROADMAPS.default;

    const TABS = [
        { id: 'overview', icon: '📊', label: 'Overview' },
        { id: 'jobs', icon: '💼', label: 'Job Matches' },
        { id: 'saved', icon: '🔖', label: `Saved (${savedJobs.length})` },
        { id: 'skillgap', icon: '⚡', label: 'Skill Gap' },
        { id: 'roadmap', icon: '🗺️', label: 'Career Roadmap' },
    ];

    if (!user) return null;

    return (
        <div style={{ minHeight: '100vh', background: '#030712', padding: '90px 24px 60px' }}>
            <div style={{ maxWidth: 1200, margin: '0 auto' }}>

                {/* Welcome Header */}
                <div className="glass-card" style={{
                    padding: '28px 32px', marginBottom: 32,
                    background: 'linear-gradient(135deg, rgba(59,130,246,0.08), rgba(139,92,246,0.08))',
                    border: '1px solid rgba(59,130,246,0.2)',
                    display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap',
                }}>
                    <div style={{
                        width: 60, height: 60, borderRadius: '50%', flexShrink: 0,
                        background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 24, fontWeight: 800, boxShadow: '0 0 25px rgba(59,130,246,0.4)',
                    }}>{user.name?.[0]?.toUpperCase() || 'U'}</div>
                    <div style={{ flex: 1 }}>
                        <h1 style={{ margin: '0 0 6px', fontSize: 26, fontWeight: 800 }}>
                            Welcome back, <span className="gradient-text">{user.name?.split(' ')[0]}!</span> 👋
                        </h1>
                        <p style={{ margin: 0, color: '#64748b', fontSize: 14 }}>
                            {user.preferredRole} · {user.experienceLevel} · {user.preferredLocation}
                        </p>
                    </div>
                    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                        <Link to="/resume" className="neon-btn" style={{ textDecoration: 'none', padding: '10px 20px', fontSize: 14 }}>
                            <span>📄 Analyze Resume</span>
                        </Link>
                        <Link to="/profile" style={{
                            textDecoration: 'none', padding: '10px 20px', borderRadius: 10,
                            border: '1px solid rgba(255,255,255,0.15)', color: '#94a3b8', fontSize: 14, fontWeight: 600,
                        }}>⚙️ Edit Profile</Link>
                    </div>
                </div>

                {/* Stat Cards */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 16, marginBottom: 32 }}>
                    {[
                        { icon: '⚡', label: 'Skills Listed', value: user.skills?.length || 0, color: '#60a5fa' },
                        { icon: '💼', label: 'Job Matches', value: jobs.length, color: '#a78bfa' },
                        { icon: '🔖', label: 'Saved Jobs', value: savedJobs.length, color: '#34d399' },
                        { icon: '📄', label: 'Resume Score', value: resume ? `${resume.resumeScore}%` : '—', color: '#fbbf24' },
                    ].map((s, i) => (
                        <div key={i} className="stat-card">
                            <div style={{ fontSize: 28, marginBottom: 10 }}>{s.icon}</div>
                            <div style={{ fontSize: 30, fontWeight: 900, color: s.color, marginBottom: 4 }}>{s.value}</div>
                            <div style={{ fontSize: 13, color: '#64748b', fontWeight: 600 }}>{s.label}</div>
                        </div>
                    ))}
                </div>

                {/* Tabs */}
                <div style={{ display: 'flex', gap: 4, background: 'rgba(255,255,255,0.04)', borderRadius: 14, padding: 6, marginBottom: 28, flexWrap: 'wrap' }}>
                    {TABS.map(tab => (
                        <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
                            flex: '1 1 auto', padding: '11px 18px', borderRadius: 10, border: 'none',
                            background: activeTab === tab.id ? 'linear-gradient(135deg,#3b82f6,#8b5cf6)' : 'transparent',
                            color: activeTab === tab.id ? 'white' : '#64748b',
                            fontWeight: 600, fontSize: 13, cursor: 'pointer', transition: 'all 0.3s',
                            fontFamily: 'Inter, sans-serif', whiteSpace: 'nowrap',
                        }}>{tab.icon} {tab.label}</button>
                    ))}
                </div>

                {/* Tab Content */}
                {loading ? (
                    <div style={{ textAlign: 'center', padding: '80px 0' }}>
                        <div style={{ fontSize: 40, animation: 'spin-slow 1s linear infinite', display: 'inline-block' }}>⚡</div>
                        <div className="gradient-text" style={{ fontSize: 18, fontWeight: 700 }}>Loading your dashboard...</div>
                    </div>
                ) : (
                    <>
                        {/* Overview Tab */}
                        {activeTab === 'overview' && (
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 24 }}>
                                {/* Resume Summary */}
                                <div className="glass-card" style={{ padding: 28 }}>
                                    <h3 style={{ margin: '0 0 20px', fontSize: 17, fontWeight: 700 }}>📄 Resume Analysis</h3>
                                    {resume ? (
                                        <div>
                                            <div style={{ display: 'flex', gap: 20, marginBottom: 20 }}>
                                                <CircularScore score={resume.resumeScore} label="Resume" size={80} />
                                                <CircularScore score={resume.atsScore} label="ATS" size={80} />
                                            </div>
                                            <div style={{ marginBottom: 12 }}>
                                                <div style={{ fontSize: 12, color: '#64748b', marginBottom: 8, fontWeight: 600 }}>DETECTED SKILLS</div>
                                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                                                    {resume.extractedSkills?.slice(0, 6).map((s, i) => (
                                                        <span key={i} className="skill-badge" style={{ fontSize: 11 }}>{s}</span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <div style={{ textAlign: 'center', padding: '20px 0' }}>
                                            <div style={{ fontSize: 32, marginBottom: 12 }}>📄</div>
                                            <p style={{ color: '#64748b', fontSize: 13 }}>No resume analyzed yet</p>
                                            <Link to="/resume" className="neon-btn" style={{ textDecoration: 'none', padding: '10px 20px', fontSize: 13, marginTop: 12, display: 'inline-block' }}>
                                                <span>Analyze Now</span>
                                            </Link>
                                        </div>
                                    )}
                                </div>

                                {/* Skills */}
                                <div className="glass-card" style={{ padding: 28 }}>
                                    <h3 style={{ margin: '0 0 16px', fontSize: 17, fontWeight: 700 }}>⚡ Your Skills</h3>
                                    {user.skills?.length > 0 ? (
                                        <SkillBadgeGrid skills={user.skills.slice(0, 12)} />
                                    ) : (
                                        <div style={{ textAlign: 'center', padding: '20px 0' }}>
                                            <p style={{ color: '#64748b', fontSize: 13 }}>No skills added yet</p>
                                            <Link to="/profile" style={{ color: '#60a5fa', textDecoration: 'none', fontWeight: 600, fontSize: 13 }}>Add skills in Profile →</Link>
                                        </div>
                                    )}
                                </div>

                                {/* AI Tips */}
                                <div className="glass-card" style={{ padding: 28, background: 'linear-gradient(135deg,rgba(59,130,246,0.06),rgba(139,92,246,0.06))' }}>
                                    <h3 style={{ margin: '0 0 16px', fontSize: 17, fontWeight: 700 }}>🤖 AI Career Tips</h3>
                                    {[
                                        `As a ${user.experienceLevel || 'Beginner'}, focus on building projects`,
                                        `Target ${user.preferredRole || 'Software Developer'} roles with portfolio projects`,
                                        `Improve ATS score by adding keywords from job descriptions`,
                                        `Network on LinkedIn with professionals in your target field`,
                                        `Contribute to open source to stand out from the crowd`,
                                    ].map((tip, i) => (
                                        <div key={i} style={{
                                            display: 'flex', gap: 10, alignItems: 'flex-start',
                                            padding: '10px 0', borderBottom: i < 4 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                                        }}>
                                            <span style={{ color: '#60a5fa', marginTop: 2, flexShrink: 0 }}>→</span>
                                            <span style={{ color: '#cbd5e1', fontSize: 13, lineHeight: 1.5 }}>{tip}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Jobs Tab */}
                        {activeTab === 'jobs' && (
                            <div>
                                <p style={{ color: '#64748b', fontSize: 14, marginBottom: 24 }}>
                                    Based on your skills: <strong style={{ color: '#60a5fa' }}>{user.skills?.slice(0, 4).join(', ') || 'None added'}</strong>
                                </p>
                                {jobs.length > 0 ? (
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(340px,1fr))', gap: 24 }}>
                                        {jobs.map(job => <JobCard key={job._id} job={job} />)}
                                    </div>
                                ) : (
                                    <div style={{ textAlign: 'center', padding: '60px 0' }}>
                                        <div style={{ fontSize: 48, marginBottom: 16 }}>💼</div>
                                        <p style={{ color: '#64748b' }}>Add skills to your profile to get personalized job matches</p>
                                        <Link to="/profile" className="neon-btn" style={{ textDecoration: 'none', padding: '12px 24px', display: 'inline-block', marginTop: 16 }}>
                                            <span>Add Skills</span>
                                        </Link>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Saved Jobs Tab */}
                        {activeTab === 'saved' && (
                            <div>
                                {savedJobs.length > 0 ? (
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(340px,1fr))', gap: 24 }}>
                                        {savedJobs.map(job => job && <JobCard key={job._id} job={job} isSaved={true} />)}
                                    </div>
                                ) : (
                                    <div style={{ textAlign: 'center', padding: '80px 0' }}>
                                        <div style={{ fontSize: 48, marginBottom: 16 }}>🔖</div>
                                        <p style={{ color: '#64748b', marginBottom: 16 }}>No saved jobs yet</p>
                                        <Link to="/jobs" className="neon-btn" style={{ textDecoration: 'none', padding: '12px 24px', display: 'inline-block' }}>
                                            <span>Browse Jobs</span>
                                        </Link>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Skill Gap Tab */}
                        {activeTab === 'skillgap' && (
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(380px,1fr))', gap: 24 }}>
                                <div className="glass-card" style={{ padding: 32 }}>
                                    <h3 style={{ margin: '0 0 20px', fontSize: 18, fontWeight: 700 }}>⚡ Skill Gap Analyzer</h3>
                                    <div style={{ marginBottom: 16 }}>
                                        <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#94a3b8', marginBottom: 8 }}>Target Job Role</label>
                                        <input
                                            value={targetRole} onChange={e => setTargetRole(e.target.value)}
                                            placeholder="e.g. Machine Learning Engineer"
                                            className="input-field" style={{ marginBottom: 16 }}
                                        />
                                        <button onClick={analyzeGap} disabled={gapLoading} className="neon-btn" style={{ width: '100%', padding: '12px' }}>
                                            <span>{gapLoading ? '⏳ Analyzing...' : '🔍 Analyze Gap'}</span>
                                        </button>
                                    </div>

                                    {skillGap && (
                                        <div>
                                            <div style={{ marginBottom: 20 }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                                                    <span style={{ fontSize: 13, color: '#94a3b8' }}>Match for <strong>{skillGap.targetRole}</strong></span>
                                                    <span style={{ fontSize: 14, fontWeight: 700, color: skillGap.matchPercentage >= 70 ? '#34d399' : '#fbbf24' }}>
                                                        {skillGap.matchPercentage}%
                                                    </span>
                                                </div>
                                                <div className="progress-bar" style={{ height: 10 }}>
                                                    <div className="progress-fill" style={{ width: `${skillGap.matchPercentage}%` }} />
                                                </div>
                                            </div>

                                            {skillGap.yourSkills?.length > 0 && (
                                                <div style={{ marginBottom: 16 }}>
                                                    <div style={{ fontSize: 12, fontWeight: 700, color: '#34d399', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 }}>✅ Your Skills</div>
                                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                                                        {skillGap.yourSkills.map((s, i) => (
                                                            <span key={i} style={{ background: 'rgba(52,211,153,0.15)', border: '1px solid rgba(52,211,153,0.4)', color: '#6ee7b7', padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600 }}>{s}</span>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}

                                            {skillGap.missingSkills?.length > 0 && (
                                                <div style={{ marginBottom: 16 }}>
                                                    <div style={{ fontSize: 12, fontWeight: 700, color: '#f87171', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 }}>❌ Missing Skills</div>
                                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                                                        {skillGap.missingSkills.map((s, i) => (
                                                            <span key={i} style={{ background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.3)', color: '#fca5a5', padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600 }}>{s}</span>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}

                                            <div style={{ padding: '14px', background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.2)', borderRadius: 10, color: '#93c5fd', fontSize: 13, lineHeight: 1.6 }}>
                                                💡 {skillGap.suggestion}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Roadmap Tab */}
                        {activeTab === 'roadmap' && (
                            <div className="glass-card" style={{ padding: 32 }}>
                                <h3 style={{ margin: '0 0 8px', fontSize: 20, fontWeight: 700 }}>
                                    🗺️ Career Roadmap: <span className="gradient-text">{user.preferredRole || 'Software Developer'}</span>
                                </h3>
                                <p style={{ color: '#64748b', fontSize: 13, marginBottom: 32 }}>Your personalized step-by-step learning path</p>
                                <div style={{ position: 'relative' }}>
                                    {roadmap.map((step, i) => (
                                        <div key={i} style={{ display: 'flex', gap: 20, marginBottom: 12 }}>
                                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                                                <div style={{
                                                    width: 44, height: 44, borderRadius: '50%', flexShrink: 0,
                                                    background: i <= 2 ? 'linear-gradient(135deg,#3b82f6,#8b5cf6)' : 'rgba(255,255,255,0.06)',
                                                    border: i <= 2 ? 'none' : '2px solid rgba(255,255,255,0.1)',
                                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                    fontWeight: 800, fontSize: 14,
                                                    color: i <= 2 ? 'white' : '#64748b',
                                                    boxShadow: i <= 2 ? '0 0 20px rgba(59,130,246,0.4)' : 'none',
                                                }}>{i <= 2 ? '✓' : i + 1}</div>
                                                {i < roadmap.length - 1 && (
                                                    <div style={{ width: 2, height: 40, background: i <= 1 ? 'rgba(59,130,246,0.4)' : 'rgba(255,255,255,0.08)', margin: '4px 0' }} />
                                                )}
                                            </div>
                                            <div style={{ paddingTop: 10, flex: 1 }}>
                                                <div style={{
                                                    fontSize: 15, fontWeight: 600,
                                                    color: i <= 2 ? '#f1f5f9' : '#64748b',
                                                    marginBottom: 2,
                                                }}>
                                                    {step}
                                                    {i <= 2 && <span style={{ marginLeft: 10, fontSize: 11, color: '#34d399', fontWeight: 700 }}>COMPLETED</span>}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}
