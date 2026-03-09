import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const NAV_LINKS = [
    { label: 'Home', path: '/' },
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Resume Analyzer', path: '/resume' },
    { label: 'Jobs', path: '/jobs' },
    { label: 'Profile', path: '/profile' },
];

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/');
        setDropdownOpen(false);
    };

    return (
        <nav style={{
            position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
            background: 'rgba(3, 7, 18, 0.85)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
            padding: '0 24px',
            height: '64px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
        }}>
            {/* Logo */}
            <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{
                    width: 36, height: 36, borderRadius: '10px',
                    background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 18, fontWeight: 800, color: 'white',
                    boxShadow: '0 0 20px rgba(59,130,246,0.4)',
                }}>AI</div>
                <span style={{
                    fontWeight: 700, fontSize: 18,
                    background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                }}>Career Advisor</span>
            </Link>

            {/* Desktop Nav */}
            <div style={{ display: 'flex', gap: 4, alignItems: 'center' }} className="hidden-mobile">
                {NAV_LINKS.map(link => (
                    <Link key={link.path} to={link.path} style={{
                        padding: '8px 14px', borderRadius: 8, textDecoration: 'none',
                        fontSize: 14, fontWeight: 500, transition: 'all 0.2s',
                        color: location.pathname === link.path ? '#60a5fa' : '#94a3b8',
                        background: location.pathname === link.path ? 'rgba(59,130,246,0.15)' : 'transparent',
                    }}>{link.label}</Link>
                ))}
            </div>

            {/* Auth buttons */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                {user ? (
                    <div style={{ position: 'relative' }}>
                        <button onClick={() => setDropdownOpen(!dropdownOpen)} style={{
                            display: 'flex', alignItems: 'center', gap: 8,
                            background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.3)',
                            borderRadius: 10, padding: '8px 14px', cursor: 'pointer', color: '#f1f5f9',
                            fontSize: 14, transition: 'all 0.2s',
                        }}>
                            <div style={{
                                width: 28, height: 28, borderRadius: '50%',
                                background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: 12, fontWeight: 700, color: 'white',
                            }}>{user.name?.[0]?.toUpperCase() || 'U'}</div>
                            <span style={{ fontWeight: 600 }}>{user.name?.split(' ')[0]}</span>
                            <span style={{ fontSize: 10 }}>▼</span>
                        </button>
                        {dropdownOpen && (
                            <div style={{
                                position: 'absolute', top: '110%', right: 0, minWidth: 180,
                                background: '#0f172a', border: '1px solid rgba(255,255,255,0.1)',
                                borderRadius: 12, padding: 8, boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
                            }}>
                                <Link to="/profile" onClick={() => setDropdownOpen(false)} style={{
                                    display: 'block', padding: '10px 14px', borderRadius: 8,
                                    color: '#94a3b8', textDecoration: 'none', fontSize: 14,
                                    transition: 'all 0.2s',
                                }}>👤 My Profile</Link>
                                <Link to="/dashboard" onClick={() => setDropdownOpen(false)} style={{
                                    display: 'block', padding: '10px 14px', borderRadius: 8,
                                    color: '#94a3b8', textDecoration: 'none', fontSize: 14,
                                }}>📊 Dashboard</Link>
                                <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,0.08)', margin: '8px 0' }} />
                                <button onClick={handleLogout} style={{
                                    display: 'block', width: '100%', textAlign: 'left',
                                    padding: '10px 14px', borderRadius: 8,
                                    color: '#f87171', background: 'none', border: 'none',
                                    fontSize: 14, cursor: 'pointer',
                                }}>🚪 Logout</button>
                            </div>
                        )}
                    </div>
                ) : (
                    <>
                        <Link to="/login" style={{
                            padding: '8px 18px', borderRadius: 9, textDecoration: 'none',
                            fontSize: 14, fontWeight: 600, color: '#94a3b8',
                            border: '1px solid rgba(255,255,255,0.1)',
                            transition: 'all 0.2s',
                        }}>Login</Link>
                        <Link to="/signup" className="neon-btn" style={{
                            padding: '9px 18px', borderRadius: 9,
                            textDecoration: 'none', fontSize: 14, fontWeight: 600, color: 'white',
                            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                            boxShadow: '0 0 20px rgba(59,130,246,0.3)',
                        }}>Sign Up</Link>
                    </>
                )}
            </div>
        </nav>
    );
}
