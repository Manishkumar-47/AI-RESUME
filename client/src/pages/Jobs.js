import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import JobCard from '../components/JobCard';
import { jobAPI } from '../services/api';

const CATEGORIES = ['All', 'AI/ML', 'Data Science', 'Web Development', 'Backend', 'DevOps', 'Mobile', 'Cloud', 'Data Engineering'];
const LOCATIONS = ['All', 'Remote', 'India', 'USA', 'Europe'];

export default function Jobs() {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');
    const [location, setLocation] = useState('All');
    const [savedIds, setSavedIds] = useState(new Set());

    useEffect(() => {
        fetchJobs();
    }, [category, search]);

    const fetchJobs = async () => {
        setLoading(true);
        try {
            const [jobsRes, savedRes] = await Promise.all([
                jobAPI.getAll({ category: category !== 'All' ? category : undefined }),
                jobAPI.getSaved().catch(() => ({ data: [] }))
            ]);
            setJobs(jobsRes.data);
            setSavedIds(new Set(savedRes.data.map(j => j._id)));
        } catch (e) {
            console.error(e);
        }
        setLoading(false);
    };

    const filtered = jobs.filter(job => {
        const matchLoc = location === 'All' || job.location?.toLowerCase().includes(location.toLowerCase());
        const matchSearch = !search || job.title.toLowerCase().includes(search.toLowerCase()) || job.company?.toLowerCase().includes(search.toLowerCase());
        return matchLoc && matchSearch;
    });

    return (
        <div style={{ minHeight: '100vh', background: '#030712', padding: '90px 24px 60px' }}>
            <div style={{ maxWidth: 1200, margin: '0 auto' }}>
                {/* Header */}
                <div style={{ marginBottom: 40 }}>
                    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, marginBottom: 8 }}>
                        <div>
                            <h1 className="section-title gradient-text" style={{ fontSize: 40, marginBottom: 8 }}>Explore Jobs</h1>
                            <p style={{ color: '#64748b', fontSize: 15, margin: 0 }}>{filtered.length} opportunities found</p>
                        </div>
                        <Link to="/dashboard" className="neon-btn" style={{ textDecoration: 'none', padding: '12px 24px', fontSize: 14 }}>
                            <span>🎯 Get Personalized Matches</span>
                        </Link>
                    </div>
                </div>

                {/* Filters */}
                <div className="glass-card" style={{ padding: '20px 24px', marginBottom: 32 }}>
                    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
                        {/* Search */}
                        <div style={{ flex: '1 1 200px', position: 'relative' }}>
                            <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#64748b' }}>🔍</span>
                            <input
                                type="text" placeholder="Search jobs or companies..."
                                value={search} onChange={e => setSearch(e.target.value)}
                                className="input-field" style={{ paddingLeft: 38 }}
                            />
                        </div>

                        {/* Location Filter */}
                        <select
                            value={location} onChange={e => setLocation(e.target.value)}
                            className="input-field" style={{ flex: '0 0 auto', width: 'auto', minWidth: 140, cursor: 'pointer' }}
                        >
                            {LOCATIONS.map(l => <option key={l} value={l} style={{ background: '#0f172a' }}>{l}</option>)}
                        </select>

                        {(search || category !== 'All' || location !== 'All') && (
                            <button
                                onClick={() => { setSearch(''); setCategory('All'); setLocation('All'); }}
                                style={{ padding: '10px 16px', borderRadius: 9, border: '1px solid rgba(248,113,113,0.3)', color: '#f87171', background: 'rgba(248,113,113,0.08)', cursor: 'pointer', fontSize: 13, whiteSpace: 'nowrap' }}
                            >✕ Clear</button>
                        )}
                    </div>

                    {/* Category Pills */}
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 16 }}>
                        {CATEGORIES.map(c => (
                            <button key={c} onClick={() => setCategory(c)} style={{
                                padding: '6px 16px', borderRadius: 20, fontSize: 12, fontWeight: 600, cursor: 'pointer', border: 'none',
                                background: category === c ? 'linear-gradient(135deg,#3b82f6,#8b5cf6)' : 'rgba(255,255,255,0.06)',
                                color: category === c ? 'white' : '#94a3b8', transition: 'all 0.2s', fontFamily: 'Inter, sans-serif',
                            }}>{c}</button>
                        ))}
                    </div>
                </div>

                {/* Jobs Grid */}
                {loading ? (
                    <div style={{ textAlign: 'center', padding: '80px 0' }}>
                        <div style={{ fontSize: 40, marginBottom: 16 }}>⚡</div>
                        <div className="gradient-text" style={{ fontSize: 18, fontWeight: 700 }}>Loading Jobs...</div>
                    </div>
                ) : filtered.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '80px 0' }}>
                        <div style={{ fontSize: 48, marginBottom: 16 }}>🔎</div>
                        <div style={{ fontSize: 20, fontWeight: 700, color: '#f1f5f9', marginBottom: 8 }}>No Jobs Found</div>
                        <p style={{ color: '#64748b' }}>Try adjusting your search or filters</p>
                    </div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(340px,1fr))', gap: 24 }}>
                        {filtered.map(job => (
                            <JobCard
                                key={job._id}
                                job={job}
                                isSaved={savedIds.has(job._id)}
                                onSaveToggle={(id, isSaved) => {
                                    setSavedIds(prev => {
                                        const next = new Set(prev);
                                        if (isSaved) next.add(id); else next.delete(id);
                                        return next;
                                    });
                                }}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
