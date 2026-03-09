import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const FEATURES = [
    { icon: '🤖', title: 'AI Resume Analysis', desc: 'Get instant, AI-powered feedback on your resume with skill extraction, ATS scoring, and personalized suggestions.', link: '/resume' },
    { icon: '🎯', title: 'Smart Job Matching', desc: 'Our algorithm matches your skills to the best job opportunities with a real-time match percentage.', link: '/jobs' },
    { icon: '📊', title: 'Skill Gap Analyzer', desc: 'Identify exactly what skills you need to land your dream role and get a personalized learning roadmap.', link: '/dashboard' },
    { icon: '🚀', title: 'Career Roadmap', desc: 'Get a step-by-step career plan tailored to your experience level and target role.', link: '/dashboard' },
    { icon: '💼', title: 'Job Recommendations', desc: 'Discover top job listings from leading companies matched perfectly to your profile.', link: '/jobs' },
    { icon: '🔐', title: 'Secure & Private', desc: 'Your data is encrypted and never shared. Your career journey stays confidential.', link: '/profile' },
];

const STATS = [
    { num: '50K+', label: 'Students Helped' },
    { num: '15K+', label: 'Jobs Matched' },
    { num: '98%', label: 'Satisfaction Rate' },
    { num: '200+', label: 'Companies' },
];

const TESTIMONIALS = [
    { name: 'Priya Sharma', role: 'Software Developer @ Google', text: 'AI Career Advisor helped me identify my skill gaps and land my dream job at Google!', avatar: 'P' },
    { name: 'Rahul Verma', role: 'Data Scientist @ Netflix', text: 'The resume analyzer gave me an 82% ATS score which helped me get 3x more interview callbacks.', avatar: 'R' },
    { name: 'Ananya Singh', role: 'ML Engineer @ OpenAI', text: 'The skill gap analysis was eye-opening. I followed the roadmap and got placed in 2 months!', avatar: 'A' },
];

function Star({ style }) {
    return <div className="star" style={{ width: 2, height: 2, ...style }} />;
}

export default function Home() {
    const canvasRef = useRef();

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const particles = Array.from({ length: 60 }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4,
            size: Math.random() * 2 + 0.5,
            alpha: Math.random() * 0.6 + 0.2,
        }));
        let raf;
        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.x += p.vx; p.y += p.vy;
                if (p.x < 0) p.x = canvas.width;
                if (p.x > canvas.width) p.x = 0;
                if (p.y < 0) p.y = canvas.height;
                if (p.y > canvas.height) p.y = 0;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(99,179,237,${p.alpha})`;
                ctx.fill();
            });
            raf = requestAnimationFrame(draw);
        };
        draw();
        return () => cancelAnimationFrame(raf);
    }, []);

    return (
        <div style={{ minHeight: '100vh', background: '#030712' }}>
            {/* Particle canvas */}
            <canvas ref={canvasRef} style={{ position: 'fixed', top: 0, left: 0, pointerEvents: 'none', zIndex: 0 }} />

            {/* Hero Section */}
            <section style={{
                minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
                position: 'relative', overflow: 'hidden', padding: '100px 24px 60px',
            }}>
                {/* Gradient orbs */}
                <div style={{
                    position: 'absolute', width: 600, height: 600, borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)',
                    top: '10%', left: '5%', pointerEvents: 'none',
                }} />
                <div style={{
                    position: 'absolute', width: 500, height: 500, borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)',
                    bottom: '10%', right: '5%', pointerEvents: 'none',
                }} />

                <div style={{ maxWidth: 800, textAlign: 'center', zIndex: 1 }}>
                    {/* Badge */}
                    <div style={{
                        display: 'inline-flex', alignItems: 'center', gap: 8,
                        background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.3)',
                        borderRadius: 30, padding: '8px 20px', marginBottom: 32, fontSize: 13,
                        color: '#93c5fd', fontWeight: 600,
                    }}>
                        <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#22d3ee', display: 'inline-block', animation: 'pulse-glow 2s infinite' }} />
                        AI-Powered Career Intelligence Platform
                    </div>

                    <h1 style={{
                        fontSize: 'clamp(40px, 8vw, 76px)', fontWeight: 900, lineHeight: 1.1,
                        margin: '0 0 24px', letterSpacing: -2,
                    }}>
                        <span className="gradient-text">AI Career</span>
                        <br />
                        <span style={{ color: '#f1f5f9' }}>Advisor</span>
                    </h1>

                    <p style={{ fontSize: 20, color: '#94a3b8', lineHeight: 1.6, margin: '0 0 48px', maxWidth: 600, marginLeft: 'auto', marginRight: 'auto' }}>
                        Discover the best career opportunities using <strong style={{ color: '#60a5fa' }}>Artificial Intelligence</strong>.
                        Analyze your resume, get personalized job matches, and accelerate your career.
                    </p>

                    {/* CTA Buttons */}
                    <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
                        <Link to="/jobs" className="neon-btn" style={{
                            textDecoration: 'none', padding: '16px 36px', fontSize: 16,
                            display: 'inline-flex', alignItems: 'center', gap: 8,
                        }}>
                            <span>💼 Find Jobs</span>
                        </Link>
                        <Link to="/resume" style={{
                            textDecoration: 'none',
                            padding: '16px 36px', borderRadius: 10, fontSize: 16, fontWeight: 600,
                            border: '1px solid rgba(59,130,246,0.4)', color: '#60a5fa',
                            display: 'inline-flex', alignItems: 'center', gap: 8,
                            transition: 'all 0.3s',
                        }}>
                            📄 Analyze Resume
                        </Link>
                        <Link to="/dashboard" style={{
                            textDecoration: 'none',
                            padding: '16px 36px', borderRadius: 10, fontSize: 16, fontWeight: 600,
                            border: '1px solid rgba(139,92,246,0.4)', color: '#a78bfa',
                            display: 'inline-flex', alignItems: 'center', gap: 8,
                            transition: 'all 0.3s',
                        }}>
                            🤖 Get Career Advice
                        </Link>
                    </div>

                    {/* Floating cards */}
                    <div style={{ marginTop: 64, display: 'flex', justifyContent: 'center', gap: 20, flexWrap: 'wrap' }}>
                        {[
                            { icon: '📄', label: 'Resume Score', value: '92%', color: '#22d3ee' },
                            { icon: '🎯', label: 'Job Match', value: '87%', color: '#a78bfa' },
                            { icon: '📈', label: 'ATS Score', value: '95%', color: '#34d399' },
                        ].map((card, i) => (
                            <div key={i} className="glass-card" style={{
                                padding: '16px 24px', display: 'flex', alignItems: 'center', gap: 12,
                                animation: `float ${6 + i}s ease-in-out infinite`,
                                animationDelay: `${i * 0.5}s`,
                            }}>
                                <span style={{ fontSize: 24 }}>{card.icon}</span>
                                <div>
                                    <div style={{ fontSize: 10, color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1 }}>{card.label}</div>
                                    <div style={{ fontSize: 22, fontWeight: 800, color: card.color }}>{card.value}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section style={{ padding: '60px 24px', background: 'rgba(255,255,255,0.02)', position: 'relative', zIndex: 1 }}>
                <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 24 }}>
                    {STATS.map((s, i) => (
                        <div key={i} style={{ textAlign: 'center', padding: '24px 16px' }}>
                            <div style={{ fontSize: 42, fontWeight: 900, marginBottom: 8 }} className="gradient-text">{s.num}</div>
                            <div style={{ color: '#64748b', fontSize: 14, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1 }}>{s.label}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Features */}
            <section style={{ padding: '100px 24px', position: 'relative', zIndex: 1 }}>
                <div style={{ maxWidth: 1100, margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: 64 }}>
                        <h2 className="section-title gradient-text" style={{ fontSize: 42 }}>Powerful Features</h2>
                        <p className="section-subtitle">Everything you need to launch and accelerate your tech career</p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(310px,1fr))', gap: 24 }}>
                        {FEATURES.map((f, i) => (
                            <Link to={f.link} key={i} className="glass-card" style={{ padding: '28px', textDecoration: 'none', display: 'block', transition: 'all 0.3s' }}>
                                <div style={{
                                    width: 52, height: 52, borderRadius: 14, marginBottom: 18,
                                    background: 'linear-gradient(135deg, rgba(59,130,246,0.2), rgba(139,92,246,0.2))',
                                    border: '1px solid rgba(59,130,246,0.3)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24,
                                    boxShadow: '0 4px 15px rgba(59,130,246,0.2)'
                                }}>{f.icon}</div>
                                <h3 style={{ margin: '0 0 10px', fontSize: 18, fontWeight: 700, color: '#f1f5f9' }}>{f.title}</h3>
                                <p style={{ margin: 0, color: '#94a3b8', fontSize: 14, lineHeight: 1.7 }}>{f.desc}</p>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section style={{ padding: '80px 24px', background: 'rgba(255,255,255,0.015)', position: 'relative', zIndex: 1 }}>
                <div style={{ maxWidth: 1100, margin: '0 auto' }}>
                    <div style={{ textAlign: 'center', marginBottom: 56 }}>
                        <h2 style={{ fontSize: 36, fontWeight: 800, margin: '0 0 12px' }}>
                            <span className="gradient-text">Success Stories</span>
                        </h2>
                        <p className="section-subtitle">Join thousands of students who found their dream careers</p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: 24 }}>
                        {TESTIMONIALS.map((t, i) => (
                            <div key={i} className="glass-card" style={{ padding: '28px' }}>
                                <div style={{ display: 'flex', gap: 4, marginBottom: 16 }}>
                                    {[...Array(5)].map((_, j) => <span key={j} style={{ color: '#fbbf24', fontSize: 14 }}>★</span>)}
                                </div>
                                <p style={{ color: '#cbd5e1', fontSize: 15, lineHeight: 1.7, margin: '0 0 20px', fontStyle: 'italic' }}>
                                    "{t.text}"
                                </p>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                    <div style={{
                                        width: 40, height: 40, borderRadius: '50%',
                                        background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        fontWeight: 700, fontSize: 16,
                                    }}>{t.avatar}</div>
                                    <div>
                                        <div style={{ fontWeight: 700, fontSize: 14, color: '#f1f5f9' }}>{t.name}</div>
                                        <div style={{ fontSize: 12, color: '#64748b' }}>{t.role}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Banner */}
            <section style={{ padding: '80px 24px', position: 'relative', zIndex: 1 }}>
                <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
                    <div style={{
                        background: 'linear-gradient(135deg, rgba(59,130,246,0.1), rgba(139,92,246,0.1))',
                        border: '1px solid rgba(59,130,246,0.2)', borderRadius: 24, padding: '60px 40px',
                    }}>
                        <h2 style={{ fontSize: 36, fontWeight: 800, margin: '0 0 16px' }}>
                            Ready to <span className="gradient-text">Launch Your Career?</span>
                        </h2>
                        <p style={{ color: '#64748b', margin: '0 0 36px', fontSize: 16 }}>
                            Join 50,000+ students already using AI Career Advisor
                        </p>
                        <Link to="/signup" className="neon-btn" style={{
                            textDecoration: 'none', padding: '18px 48px', fontSize: 17,
                            display: 'inline-block', borderRadius: 12,
                        }}>
                            <span>🚀 Get Started Free</span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer style={{ padding: '32px 24px', borderTop: '1px solid rgba(255,255,255,0.06)', textAlign: 'center', position: 'relative', zIndex: 1 }}>
                <p style={{ color: '#475569', fontSize: 14, margin: 0 }}>
                    © 2024 AI Career Advisor · Built with ❤️ using MERN Stack + AI
                </p>
            </footer>
        </div>
    );
}
