import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Signup() {
    const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (form.password !== form.confirm) return setError('Passwords do not match');
        if (form.password.length < 6) return setError('Password must be at least 6 characters');
        setLoading(true);
        try {
            const res = await authAPI.register({ name: form.name, email: form.email, password: form.password });
            login(res.data);
            navigate('/profile');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed.');
        }
        setLoading(false);
    };

    const strength = form.password.length === 0 ? 0 : form.password.length < 6 ? 1 : form.password.length < 10 ? 2 : 3;
    const strengthColors = ['transparent', '#f87171', '#fbbf24', '#34d399'];
    const strengthLabels = ['', 'Weak', 'Medium', 'Strong'];

    return (
        <div style={{
            minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: '#030712', padding: '80px 24px 24px', position: 'relative',
        }}>
            <div style={{ position: 'fixed', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle,rgba(139,92,246,0.12) 0%,transparent 70%)', top: '5%', right: '10%', pointerEvents: 'none' }} />
            <div style={{ position: 'fixed', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle,rgba(59,130,246,0.1) 0%,transparent 70%)', bottom: '5%', left: '10%', pointerEvents: 'none' }} />

            <div style={{ width: '100%', maxWidth: 480, position: 'relative', zIndex: 1 }}>
                <div style={{ textAlign: 'center', marginBottom: 32 }}>
                    <div style={{
                        width: 56, height: 56, borderRadius: 16, margin: '0 auto 16px',
                        background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 24, fontWeight: 900, boxShadow: '0 0 30px rgba(59,130,246,0.4)',
                    }}>AI</div>
                    <h1 style={{ fontSize: 28, fontWeight: 800, margin: '0 0 8px' }}>
                        Create <span className="gradient-text">Free Account</span>
                    </h1>
                    <p style={{ color: '#64748b', fontSize: 14, margin: 0 }}>Start your AI-powered career journey today</p>
                </div>

                <div className="glass-card" style={{ padding: 36 }}>
                    {error && (
                        <div style={{
                            background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.3)',
                            borderRadius: 10, padding: '12px 16px', marginBottom: 20, color: '#fca5a5', fontSize: 14,
                        }}>⚠️ {error}</div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div style={{ marginBottom: 18 }}>
                            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#94a3b8', marginBottom: 8 }}>Full Name</label>
                            <input required placeholder="Manish Kumar" value={form.name}
                                onChange={e => setForm({ ...form, name: e.target.value })}
                                className="input-field" />
                        </div>
                        <div style={{ marginBottom: 18 }}>
                            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#94a3b8', marginBottom: 8 }}>Email Address</label>
                            <input type="email" required placeholder="manish@email.com" value={form.email}
                                onChange={e => setForm({ ...form, email: e.target.value })}
                                className="input-field" />
                        </div>
                        <div style={{ marginBottom: 18 }}>
                            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#94a3b8', marginBottom: 8 }}>Password</label>
                            <input type="password" required placeholder="Min 6 characters" value={form.password}
                                onChange={e => setForm({ ...form, password: e.target.value })}
                                className="input-field" />
                            {form.password.length > 0 && (
                                <div style={{ marginTop: 8 }}>
                                    <div style={{ display: 'flex', gap: 4, marginBottom: 4 }}>
                                        {[1, 2, 3].map(i => (
                                            <div key={i} style={{ flex: 1, height: 3, borderRadius: 4, background: i <= strength ? strengthColors[strength] : 'rgba(255,255,255,0.1)', transition: 'background 0.3s' }} />
                                        ))}
                                    </div>
                                    <span style={{ fontSize: 11, color: strengthColors[strength] }}>{strengthLabels[strength]}</span>
                                </div>
                            )}
                        </div>
                        <div style={{ marginBottom: 28 }}>
                            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#94a3b8', marginBottom: 8 }}>Confirm Password</label>
                            <input type="password" required placeholder="Repeat password" value={form.confirm}
                                onChange={e => setForm({ ...form, confirm: e.target.value })}
                                className="input-field"
                                style={{ borderColor: form.confirm && form.confirm !== form.password ? '#f87171' : undefined }} />
                        </div>

                        <button type="submit" disabled={loading} className="neon-btn" style={{ width: '100%', padding: '14px', fontSize: 16 }}>
                            {loading ? <span>Creating Account...</span> : <span>✨ Create Account</span>}
                        </button>
                    </form>

                    <p style={{ textAlign: 'center', marginTop: 24, fontSize: 14, color: '#64748b' }}>
                        Already have an account?{' '}
                        <Link to="/login" style={{ color: '#60a5fa', fontWeight: 600, textDecoration: 'none' }}>Sign in</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
