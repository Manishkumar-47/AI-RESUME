import React, { useState, useEffect } from 'react';
import ResumeUpload from '../components/ResumeUpload';
import SkillChart, { SkillBadgeGrid, CircularScore } from '../components/SkillChart';
import { resumeAPI, jobAPI } from '../services/api';
import JobCard from '../components/JobCard';

const SUGGESTIONS_ICONS = ['✔', '✔', '✔', '✔', '✔', '✔'];

export default function ResumeAnalyzer() {
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [relatedJobs, setRelatedJobs] = useState([]);
    const [error, setError] = useState('');

    const handleAnalyze = async (payload, type) => {
        setLoading(true);
        setError('');
        setResult(null);
        try {
            let res;
            if (type === 'file') {
                res = await resumeAPI.analyze(payload);
            } else {
                res = await resumeAPI.analyzeText(payload);
            }
            setResult(res.data);
            // Fetch related jobs
            if (res.data.extractedSkills?.length) {
                const jobRes = await jobAPI.recommend(res.data.extractedSkills);
                setRelatedJobs(jobRes.data.slice(0, 4));
            }
        } catch (err) {
            setError('Analysis failed. Please check your internet connection and try again.');
            console.error(err);
        }
        setLoading(false);
    };

    const atsMessage = result?.atsScore >= 80
        ? '🎉 Excellent! Your resume is highly optimized for ATS systems.'
        : result?.atsScore >= 60
            ? '✅ Good! Your resume is well optimized for job applications.'
            : '⚠️ Your resume needs improvement for ATS compatibility.';

    return (
        <div style={{ minHeight: '100vh', background: '#030712', padding: '90px 24px 60px' }}>
            <div style={{ maxWidth: 1100, margin: '0 auto' }}>

                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: 48 }}>
                    <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: 8,
                        background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.3)',
                        borderRadius: 30, padding: '6px 20px', marginBottom: 20, fontSize: 12, color: '#93c5fd', fontWeight: 600,
                    }}>🤖 AI-Powered Analysis</div>
                    <h1 className="section-title gradient-text" style={{ fontSize: 44, marginBottom: 12 }}>Resume Analyzer</h1>
                    <p className="section-subtitle" style={{ fontSize: 16 }}>
                        Upload your resume and get instant AI-powered insights, ATS score, and personalized career advice
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: result ? '1fr 1.5fr' : '1fr', gap: 32, alignItems: 'start' }}>

                    {/* Upload Card */}
                    <div className="glass-card" style={{ padding: 32 }}>
                        <h2 style={{ margin: '0 0 24px', fontSize: 20, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 10 }}>
                            📄 <span>Upload Resume</span>
                        </h2>
                        <ResumeUpload onAnalyze={handleAnalyze} loading={loading} />

                        {error && (
                            <div style={{
                                marginTop: 16, background: 'rgba(248,113,113,0.1)',
                                border: '1px solid rgba(248,113,113,0.3)', borderRadius: 10,
                                padding: '12px 16px', color: '#fca5a5', fontSize: 13,
                            }}>⚠️ {error}</div>
                        )}

                        {/* Tips */}
                        <div style={{ marginTop: 28, padding: '18px', background: 'rgba(59,130,246,0.05)', borderRadius: 12, border: '1px solid rgba(59,130,246,0.15)' }}>
                            <h4 style={{ margin: '0 0 12px', fontSize: 13, fontWeight: 700, color: '#60a5fa' }}>💡 Pro Tips for Best Results</h4>
                            {['Include all your technical skills', 'Mention projects with tech stack', 'Add GitHub & LinkedIn links', 'Use action verbs like "Built", "Developed"'].map((tip, i) => (
                                <p key={i} style={{ margin: '4px 0', fontSize: 12, color: '#64748b' }}>• {tip}</p>
                            ))}
                        </div>
                    </div>

                    {/* Results */}
                    {result && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

                            {/* Score Row */}
                            <div className="glass-card" style={{ padding: 28 }}>
                                <h3 style={{ margin: '0 0 24px', fontSize: 18, fontWeight: 700 }}>📊 Analysis Results</h3>
                                <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: 24 }}>
                                    <CircularScore score={result.resumeScore} label="Resume Score" size={120} color="#3b82f6" />
                                    <CircularScore score={result.atsScore} label="ATS Score" size={120} color="#8b5cf6" />
                                    <CircularScore score={result.extractedSkills?.length * 8 > 100 ? 100 : result.extractedSkills?.length * 8} label="Skill Score" size={120} color="#22d3ee" />
                                </div>
                                <div style={{
                                    marginTop: 20, padding: '12px 16px', borderRadius: 10,
                                    background: result.atsScore >= 80 ? 'rgba(34,211,238,0.08)' : result.atsScore >= 60 ? 'rgba(59,130,246,0.08)' : 'rgba(251,191,36,0.08)',
                                    border: `1px solid ${result.atsScore >= 80 ? 'rgba(34,211,238,0.3)' : result.atsScore >= 60 ? 'rgba(59,130,246,0.3)' : 'rgba(251,191,36,0.3)'}`,
                                    fontSize: 13, color: '#94a3b8', textAlign: 'center',
                                }}>{atsMessage}</div>
                            </div>

                            {/* Detected Skills */}
                            <div className="glass-card" style={{ padding: 28 }}>
                                <h3 style={{ margin: '0 0 6px', fontSize: 17, fontWeight: 700 }}>🎯 Detected Skills</h3>
                                <p style={{ margin: '0 0 16px', color: '#64748b', fontSize: 13 }}>
                                    {result.extractedSkills?.length || 0} skills identified from your resume
                                </p>
                                <SkillBadgeGrid skills={result.extractedSkills || []} />
                                {(!result.extractedSkills?.length) && (
                                    <p style={{ color: '#475569', fontSize: 13, margin: 0 }}>No skills detected. Try pasting more detailed resume text.</p>
                                )}
                            </div>

                            {/* Education & Experience */}
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                                <div className="glass-card" style={{ padding: 20 }}>
                                    <div style={{ fontSize: 24, marginBottom: 8 }}>🎓</div>
                                    <div style={{ fontSize: 12, fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>Education</div>
                                    <div style={{ fontSize: 16, fontWeight: 700, color: '#f1f5f9' }}>{result.education || 'Not detected'}</div>
                                </div>
                                <div className="glass-card" style={{ padding: 20 }}>
                                    <div style={{ fontSize: 24, marginBottom: 8 }}>💼</div>
                                    <div style={{ fontSize: 12, fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>Experience</div>
                                    <div style={{ fontSize: 16, fontWeight: 700, color: '#f1f5f9' }}>{result.experience || 'Not detected'}</div>
                                </div>
                            </div>

                            {/* Recommended Roles */}
                            {result.recommendedRoles?.length > 0 && (
                                <div className="glass-card" style={{ padding: 28 }}>
                                    <h3 style={{ margin: '0 0 16px', fontSize: 17, fontWeight: 700 }}>🚀 Recommended Job Roles</h3>
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                                        {result.recommendedRoles.map((role, i) => (
                                            <span key={i} style={{
                                                background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.4)',
                                                color: '#c4b5fd', padding: '7px 16px', borderRadius: 20, fontSize: 13, fontWeight: 600,
                                            }}>🎯 {role}</span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Skill bar chart */}
                            {result.extractedSkills?.length > 0 && (
                                <div className="glass-card" style={{ padding: 28 }}>
                                    <SkillChart skills={result.extractedSkills.slice(0, 8)} title="📈 Skill Proficiency (Estimated)" />
                                </div>
                            )}

                            {/* Suggestions */}
                            <div className="glass-card" style={{ padding: 28 }}>
                                <h3 style={{ margin: '0 0 18px', fontSize: 17, fontWeight: 700 }}>💡 AI Improvement Suggestions</h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                                    {(result.suggestions || []).map((s, i) => (
                                        <div key={i} style={{
                                            display: 'flex', alignItems: 'flex-start', gap: 12,
                                            padding: '12px 14px', borderRadius: 10,
                                            background: 'rgba(34,197,94,0.05)', border: '1px solid rgba(34,197,94,0.15)',
                                        }}>
                                            <span style={{ color: '#4ade80', fontSize: 14, marginTop: 1 }}>✔</span>
                                            <span style={{ color: '#cbd5e1', fontSize: 14, lineHeight: 1.5 }}>{s}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Related Jobs */}
                {relatedJobs.length > 0 && (
                    <div style={{ marginTop: 48 }}>
                        <h2 style={{ fontSize: 26, fontWeight: 800, margin: '0 0 24px' }}>
                            💼 <span className="gradient-text">Jobs Matching Your Resume</span>
                        </h2>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 24 }}>
                            {relatedJobs.map(job => <JobCard key={job._id} job={job} />)}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
