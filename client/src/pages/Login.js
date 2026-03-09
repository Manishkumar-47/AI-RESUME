import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Login() {
    const [form, setForm] = useState({ email: '', password: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true); setError('');
        try {
            const res = await authAPI.login(form);
            login(res.data);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Please try again.');
        }
        setLoading(false);
    };

    return (
        <div style={{
            minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: '#030712', padding: '80px 24px 24px', position: 'relative',
        }}>
            {/* Bg orbs */}
            <div style={{ position: 'fixed', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle,rgba(59,130,246,0.12) 0%,transparent 70%)', top: '10%', left: '15%', pointerEvents: 'none' }} />
            <div style={{ position: 'fixed', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle,rgba(139,92,246,0.1) 0%,transparent 70%)', bottom: '10%', right: '15%', pointerEvents: 'none' }} />

            <div style={{ width: '100%', maxWidth: 440, position: 'relative', zIndex: 1 }}>
                {/* Logo */}
                <div style={{ textAlign: 'center', marginBottom: 36 }}>
                    <div style={{
                        width: 56, height: 56, borderRadius: 16, margin: '0 auto 16px',
                        background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 24, fontWeight: 900, color: 'white',
                        boxShadow: '0 0 30px rgba(59,130,246,0.4)',
                    }}>AI</div>
                    <h1 style={{ fontSize: 28, fontWeight: 800, margin: '0 0 8px' }}>
                        Welcome <span className="gradient-text">Back</span>
                    </h1>
                    <p style={{ color: '#64748b', fontSize: 14, margin: 0 }}>Sign in to your Career Advisor account</p>
                </div>

                <div className="glass-card" style={{ padding: 36 }}>
                    {error && (
                        <div style={{
                            background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.3)',
                            borderRadius: 10, padding: '12px 16px', marginBottom: 20,
                            color: '#fca5a5', fontSize: 14,
                        }}>⚠️ {error}</div>
                    )}

                    <form onSubmit={handleSubmit}>
                        <div style={{ marginBottom: 20 }}>
                            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#94a3b8', marginBottom: 8 }}>Email Address</label>
                            <input
                                type="email" required placeholder="your@email.com"
                                value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                                className="input-field"
                            />
                        </div>
                        <div style={{ marginBottom: 28 }}>
                            <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#94a3b8', marginBottom: 8 }}>Password</label>
                            <input
                                type="password" required placeholder="Enter your password"
                                value={form.password} onChange={e => setForm({ ...form, password: e.target.value })}
                                className="input-field"
                            />
                        </div>

                        <button type="submit" disabled={loading} className="neon-btn" style={{ width: '100%', padding: '14px', fontSize: 16 }}>
                            {loading ? <span>Signing in...</span> : <span>🚀 Sign In</span>}
                        </button>
                    </form>

                    <p style={{ textAlign: 'center', marginTop: 24, fontSize: 14, color: '#64748b' }}>
                        Don't have an account?{' '}
                        <Link to="/signup" style={{ color: '#60a5fa', fontWeight: 600, textDecoration: 'none' }}>Create one free</Link>
                    </p>
                </div>

                <p style={{ textAlign: 'center', marginTop: 20, color: '#475569', fontSize: 12 }}>
                    <Link to="/" style={{ color: '#475569', textDecoration: 'none' }}>← Back to Home</Link>
                </p>
            </div>
        </div>
    );
}
