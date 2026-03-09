import React, { useState, useRef } from 'react';

export default function ResumeUpload({ onAnalyze, loading }) {
    const [mode, setMode] = useState('text'); // 'file' | 'text'
    const [text, setText] = useState('');
    const [file, setFile] = useState(null);
    const [dragOver, setDragOver] = useState(false);
    const fileRef = useRef();

    const handleFileDrop = (e) => {
        e.preventDefault();
        setDragOver(false);
        const dropped = e.dataTransfer.files[0];
        if (dropped) {
            setFile(dropped);
            setMode('file');
        }
    };

    const handleFileChange = (e) => {
        const f = e.target.files[0];
        if (f) { setFile(f); setMode('file'); }
    };

    const handleSubmit = () => {
        if (mode === 'file' && file) {
            const fd = new FormData();
            fd.append('resume', file);
            onAnalyze(fd, 'file');
        } else if (mode === 'text' && text.trim()) {
            onAnalyze(text, 'text');
        } else {
            alert('Please upload a file or paste some resume text.');
        }
    };

    return (
        <div>
            {/* Mode toggle */}
            <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', borderRadius: 12, padding: 4, marginBottom: 24, width: 'fit-content' }}>
                {['file', 'text'].map(m => (
                    <button key={m} onClick={() => setMode(m)} style={{
                        padding: '10px 24px', borderRadius: 10, border: 'none',
                        background: mode === m ? 'linear-gradient(135deg,#3b82f6,#8b5cf6)' : 'transparent',
                        color: mode === m ? 'white' : '#64748b', fontWeight: 600, cursor: 'pointer',
                        fontSize: 14, transition: 'all 0.3s', fontFamily: 'Inter, sans-serif',
                    }}>
                        {m === 'file' ? '📁 Upload File' : '📝 Paste Text'}
                    </button>
                ))}
            </div>

            {mode === 'file' ? (
                <div
                    onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={handleFileDrop}
                    onClick={() => fileRef.current?.click()}
                    style={{
                        border: `2px dashed ${dragOver ? '#3b82f6' : file ? '#22d3ee' : 'rgba(255,255,255,0.15)'}`,
                        borderRadius: 16, padding: '48px 24px', textAlign: 'center', cursor: 'pointer',
                        background: dragOver ? 'rgba(59,130,246,0.05)' : file ? 'rgba(34,211,238,0.03)' : 'rgba(255,255,255,0.02)',
                        transition: 'all 0.3s',
                        marginBottom: 24,
                    }}
                >
                    <input ref={fileRef} type="file" accept=".pdf,.doc,.docx,.txt" onChange={handleFileChange} style={{ display: 'none' }} />
                    <div style={{ fontSize: 40, marginBottom: 12 }}>{file ? '✅' : '☁️'}</div>
                    {file ? (
                        <>
                            <p style={{ color: '#22d3ee', fontWeight: 600, fontSize: 16, margin: '0 0 8px' }}>{file.name}</p>
                            <p style={{ color: '#64748b', fontSize: 13, margin: 0 }}>
                                {(file.size / 1024).toFixed(1)} KB · Click to change file
                            </p>
                        </>
                    ) : (
                        <>
                            <p style={{ color: '#f1f5f9', fontWeight: 600, fontSize: 16, margin: '0 0 8px' }}>Drop your resume here</p>
                            <p style={{ color: '#64748b', fontSize: 13, margin: '0 0 8px' }}>or click to browse</p>
                            <p style={{ color: '#475569', fontSize: 12, margin: 0 }}>Supports: PDF, DOC, DOCX, TXT (max 5MB)</p>
                        </>
                    )}
                </div>
            ) : (
                <div style={{ marginBottom: 24 }}>
                    <textarea
                        value={text}
                        onChange={e => setText(e.target.value)}
                        placeholder={`Paste your resume text here...\n\nExample:\nJohn Doe | john@email.com | github.com/johndoe\n\nSkills: Python, JavaScript, React, Node.js, MongoDB, Machine Learning, SQL\n\nEducation: B.Tech Computer Science, XYZ University 2023\n\nProjects: Built an AI-powered chatbot using Python and TensorFlow...`}
                        style={{
                            width: '100%', minHeight: 220, background: 'rgba(255,255,255,0.04)',
                            border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12,
                            padding: '16px', color: '#f1f5f9', fontSize: 14, resize: 'vertical',
                            outline: 'none', fontFamily: 'Inter, sans-serif', lineHeight: 1.6,
                            boxSizing: 'border-box', transition: 'border-color 0.3s',
                        }}
                        onFocus={e => e.target.style.borderColor = '#3b82f6'}
                        onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                    />
                    <p style={{ color: '#64748b', fontSize: 12, margin: '8px 0 0', textAlign: 'right' }}>
                        {text.trim().split(/\s+/).filter(Boolean).length} words
                    </p>
                </div>
            )}

            <button
                onClick={handleSubmit}
                disabled={loading}
                className="neon-btn"
                style={{ width: '100%', padding: '14px', fontSize: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}
            >
                {loading ? (
                    <>
                        <div style={{ width: 18, height: 18, border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin-slow 0.8s linear infinite' }} />
                        <span>Analyzing with AI...</span>
                    </>
                ) : (
                    <span>🤖 Analyze Resume</span>
                )}
            </button>
        </div>
    );
}
