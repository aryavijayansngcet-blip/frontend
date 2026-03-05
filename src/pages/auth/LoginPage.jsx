import React, { useState } from 'react';
import { Activity, ShieldCheck, User, ArrowRight, Server, Zap, Lock, Database, Clock, LayoutDashboard, FileCheck, LogIn, ArrowLeft, Briefcase } from 'lucide-react';

const LoginPage = ({ onLogin }) => {
    const [activePage, setActivePage] = useState('home'); // 'home', 'features', 'architecture', 'login'

    // login state
    const [selectedRole, setSelectedRole] = useState(null);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        if (selectedRole) {
            onLogin(selectedRole);
        }
    };

    const renderHome = () => (
        <div className="animate-fade-in" style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', width: '100%', padding: '2rem'
        }}>
            <div style={{
                width: '80px', height: '80px', background: 'var(--gradient-primary)',
                borderRadius: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 8px 30px rgba(14, 165, 233, 0.4)', animation: 'pulse-subtle 4s infinite', marginBottom: '2rem'
            }}>
                <Activity size={40} color="white" />
            </div>
            <h1 style={{ fontSize: '3rem', marginBottom: '0.5rem', fontWeight: 800, textAlign: 'center' }}>DischargeIQ</h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginBottom: '4rem', textAlign: 'center' }}>The Intelligent Orchestrator</p>

            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                <div
                    onClick={() => setActivePage('architecture')}
                    className="glass-panel hover-scale"
                    style={{ cursor: 'pointer', textAlign: 'center', width: '220px', padding: '2.5rem 1.5rem', transition: 'all 0.3s' }}
                >
                    <Server size={48} color="var(--primary-accent)" style={{ marginBottom: '1.5rem' }} />
                    <h3 style={{ fontSize: '1.2rem', margin: 0 }}>Architecture</h3>
                </div>

                <div
                    onClick={() => setActivePage('features')}
                    className="glass-panel hover-scale"
                    style={{ cursor: 'pointer', textAlign: 'center', width: '220px', padding: '2.5rem 1.5rem', transition: 'all 0.3s' }}
                >
                    <LayoutDashboard size={48} color="var(--warning)" style={{ marginBottom: '1.5rem' }} />
                    <h3 style={{ fontSize: '1.2rem', margin: 0 }}>Key Features</h3>
                </div>

                <div
                    onClick={() => setActivePage('login')}
                    className="glass-panel"
                    style={{ cursor: 'pointer', textAlign: 'center', width: '220px', padding: '2.5rem 1.5rem', transition: 'all 0.3s', border: '2px solid rgba(16, 185, 129, 0.4)', background: 'rgba(16, 185, 129, 0.05)' }}
                    onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 15px 35px rgba(16, 185, 129, 0.2)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'var(--glass-shadow)'; }}
                >
                    <LogIn size={48} color="var(--success)" style={{ marginBottom: '1.5rem' }} />
                    <h3 style={{ fontSize: '1.2rem', margin: 0, color: 'var(--success)' }}>Portal Login</h3>
                </div>
            </div>
        </div>
    );

    const BackButton = () => (
        <button
            onClick={() => setActivePage('home')}
            style={{
                position: 'fixed', top: '2rem', left: '2rem', zIndex: 10,
                background: 'var(--surface-color)', border: '1px solid var(--surface-border)', color: 'white',
                padding: '0.75rem 1.25rem', borderRadius: '99px', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1rem',
                backdropFilter: 'blur(12px)', transition: 'all 0.2s', boxShadow: 'var(--glass-shadow)'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'var(--surface-color)'}
        >
            <ArrowLeft size={18} /> Back to Home
        </button>
    );

    const renderFeatures = () => (
        <div className="animate-fade-in" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', animationDuration: '400ms' }}>
            <BackButton />
            <div className="glass-panel" style={{ maxWidth: '900px', width: '100%', padding: '4rem 3rem' }}>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center', color: 'var(--warning)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
                    <LayoutDashboard size={36} /> Key Features
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                    <div style={{ background: 'rgba(0,0,0,0.2)', padding: '2.5rem 2rem', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <Clock size={36} color="var(--primary-accent)" style={{ marginBottom: '1.5rem' }} />
                        <h3 style={{ fontSize: '1.3rem', marginBottom: '0.75rem' }}>Time Optimization</h3>
                        <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>Reduces average discharge delays from 2-4 hours to under 60 minutes through automated workflow coordination.</p>
                    </div>
                    <div style={{ background: 'rgba(0,0,0,0.2)', padding: '2.5rem 2rem', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <LayoutDashboard size={36} color="var(--success)" style={{ marginBottom: '1.5rem' }} />
                        <h3 style={{ fontSize: '1.3rem', marginBottom: '0.75rem' }}>Smart Orchestration</h3>
                        <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>Kanban-style boards for staff with AI-driven bottleneck predictions and dynamic bed yield trackers.</p>
                    </div>
                    <div style={{ background: 'rgba(0,0,0,0.2)', padding: '2.5rem 2rem', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <FileCheck size={36} color="var(--warning)" style={{ marginBottom: '1.5rem' }} />
                        <h3 style={{ fontSize: '1.3rem', marginBottom: '0.75rem' }}>Virtual Billing</h3>
                        <p style={{ color: 'var(--text-muted)', lineHeight: 1.6 }}>Real-time invoice generation and continuous insurance document pre-validation to avoid claim rejections.</p>
                    </div>
                </div>
            </div>
        </div>
    );

    const renderArchitecture = () => (
        <div className="animate-fade-in" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', animationDuration: '400ms' }}>
            <BackButton />
            <div className="glass-panel" style={{ maxWidth: '900px', width: '100%', padding: '4rem 3rem' }}>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center', color: 'var(--primary-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
                    <Server size={36} /> System Architecture
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
                    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', background: 'rgba(0,0,0,0.2)', padding: '2rem', borderRadius: '16px', border: '1px solid rgba(14, 165, 233, 0.2)' }}>
                        <Server size={36} color="var(--primary-accent)" style={{ flexShrink: 0 }} />
                        <div>
                            <h3 style={{ margin: '0 0 0.75rem 0', fontSize: '1.3rem' }}>Layer 1: Integration</h3>
                            <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '1rem', lineHeight: 1.5 }}>Connects with existing HIS via secure APIs for real-time bidirectional data flow across Pharmacy, Lab, and Desk.</p>
                        </div>
                    </div>
                    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', background: 'rgba(0,0,0,0.2)', padding: '2rem', borderRadius: '16px', border: '1px solid rgba(245, 158, 11, 0.2)' }}>
                        <Zap size={36} color="var(--warning)" style={{ flexShrink: 0 }} />
                        <div>
                            <h3 style={{ margin: '0 0 0.75rem 0', fontSize: '1.3rem' }}>Layer 2: AI Core</h3>
                            <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '1rem', lineHeight: 1.5 }}>Internal engine utilizing LLM models to power Document Auth, Discharge NLP translations, and ML Bottleneck Predictions.</p>
                        </div>
                    </div>
                    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', background: 'rgba(0,0,0,0.2)', padding: '2rem', borderRadius: '16px', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                        <Database size={36} color="var(--success)" style={{ flexShrink: 0 }} />
                        <div>
                            <h3 style={{ margin: '0 0 0.75rem 0', fontSize: '1.3rem' }}>Backend Engine</h3>
                            <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '1rem', lineHeight: 1.5 }}>Fast, scalable Node.js / Express.js REST application controlling all orchestration logic and data aggregation securely.</p>
                        </div>
                    </div>
                    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', background: 'rgba(0,0,0,0.2)', padding: '2rem', borderRadius: '16px', border: '1px solid rgba(139, 92, 246, 0.2)' }}>
                        <Lock size={36} color="#8b5cf6" style={{ flexShrink: 0 }} />
                        <div>
                            <h3 style={{ margin: '0 0 0.75rem 0', fontSize: '1.3rem' }}>Frontend Interface</h3>
                            <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '1rem', lineHeight: 1.5 }}>A blazing fast, responsive React UI utilizing Tailwind semantics, segmented securely for Patients and Hospital Staff.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    const renderLogin = () => (
        <div className="animate-fade-in" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', animationDuration: '400ms' }}>
            <BackButton />
            <div className="glass-panel" style={{
                maxWidth: '450px',
                width: '100%',
                padding: '3.5rem 2.5rem',
                position: 'relative',
                background: 'rgba(30, 41, 59, 0.6)',
                border: '1px solid rgba(255,255,255,0.08)'
            }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
                    <LogIn size={28} color="var(--success)" /> Portal Access
                </h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem', textAlign: 'center', fontSize: '0.95rem' }}>Select your role to securely sign in</p>

                <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                    {/* Interactive Role Switcher */}
                    <div style={{
                        display: 'flex',
                        background: 'rgba(0,0,0,0.3)',
                        borderRadius: '12px',
                        padding: '0.5rem',
                        marginBottom: '0.5rem',
                        gap: '0.25rem'
                    }}>
                        <button
                            type="button"
                            onClick={() => setSelectedRole('patient')}
                            style={{
                                flex: 1, padding: '0.75rem 0.25rem', borderRadius: '8px',
                                background: selectedRole === 'patient' ? 'rgba(255,255,255,0.1)' : 'transparent',
                                color: selectedRole === 'patient' ? 'white' : 'var(--text-muted)',
                                border: 'none', cursor: 'pointer', fontWeight: 600, transition: 'all 0.2s', fontSize: '0.85rem'
                            }}
                        >
                            <User size={16} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} /> Patient
                        </button>
                        <button
                            type="button"
                            onClick={() => setSelectedRole('staff')}
                            style={{
                                flex: 1, padding: '0.75rem 0.25rem', borderRadius: '8px',
                                background: selectedRole === 'staff' ? 'rgba(255,255,255,0.1)' : 'transparent',
                                color: selectedRole === 'staff' ? 'white' : 'var(--text-muted)',
                                border: 'none', cursor: 'pointer', fontWeight: 600, transition: 'all 0.2s', fontSize: '0.85rem'
                            }}
                        >
                            <ShieldCheck size={16} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} /> Staff
                        </button>
                        <button
                            type="button"
                            onClick={() => setSelectedRole('insurance')}
                            style={{
                                flex: 1, padding: '0.75rem 0.25rem', borderRadius: '8px',
                                background: selectedRole === 'insurance' ? 'rgba(245, 158, 11, 0.1)' : 'transparent',
                                color: selectedRole === 'insurance' ? 'var(--warning)' : 'var(--text-muted)',
                                border: 'none', cursor: 'pointer', fontWeight: 600, transition: 'all 0.2s', fontSize: '0.85rem'
                            }}
                        >
                            <Briefcase size={16} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} /> Payer
                        </button>
                    </div>

                    {/* Expandable Credentials Section for Staff & Insurance */}
                    <div style={{
                        maxHeight: (selectedRole === 'staff' || selectedRole === 'insurance') ? '200px' : '0',
                        overflow: 'hidden',
                        transition: 'max-height 0.4s ease-in-out',
                        opacity: (selectedRole === 'staff' || selectedRole === 'insurance') ? 1 : 0,
                        display: 'flex', flexDirection: 'column', gap: '1rem'
                    }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Staff Email</label>
                            <input
                                type="email"
                                placeholder="doctor@hospital.org"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                style={{
                                    width: '100%', padding: '0.75rem 1rem', borderRadius: '8px',
                                    background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)',
                                    color: 'white', outline: 'none'
                                }}
                            />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.4rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Password</label>
                            <input
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                style={{
                                    width: '100%', padding: '0.75rem 1rem', borderRadius: '8px',
                                    background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)',
                                    color: 'white', outline: 'none'
                                }}
                            />
                        </div>
                    </div>

                    {/* Patient Auto-Login Note */}
                    {selectedRole === 'patient' && (
                        <div className="animate-fade-in" style={{
                            padding: '1rem', background: 'rgba(14, 165, 233, 0.1)',
                            border: '1px solid rgba(14, 165, 233, 0.2)', borderRadius: '8px',
                            color: 'var(--primary-accent)', fontSize: '0.9rem', textAlign: 'center'
                        }}>
                            Patient access uses your secure Quick-Link token.
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={!selectedRole || ((selectedRole === 'staff' || selectedRole === 'insurance') && (!email || !password))}
                        className="btn-primary"
                        style={{
                            width: '100%',
                            justifyContent: 'center',
                            padding: '1rem',
                            fontSize: '1.05rem',
                            marginTop: '0.5rem',
                            opacity: (!selectedRole || ((selectedRole === 'staff' || selectedRole === 'insurance') && (!email || !password))) ? 0.5 : 1,
                            cursor: (!selectedRole || ((selectedRole === 'staff' || selectedRole === 'insurance') && (!email || !password))) ? 'not-allowed' : 'pointer',
                            background: selectedRole === 'staff' ? 'var(--success)' : selectedRole === 'insurance' ? 'var(--warning)' : 'var(--gradient-primary)'
                        }}
                    >
                        Sign In to Dashboard <ArrowRight size={18} />
                    </button>
                </form>
            </div>
        </div>
    );

    return (
        <div style={{ background: 'var(--bg-dark)', minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
            {/* Background elements */}
            <div style={{
                position: 'fixed', top: '20%', left: '10%',
                width: '400px', height: '400px', background: 'var(--primary-accent)',
                filter: 'blur(150px)', opacity: 0.1, zIndex: 0
            }} />
            <div style={{
                position: 'fixed', bottom: '10%', right: '10%',
                width: '300px', height: '300px', background: 'var(--success)',
                filter: 'blur(150px)', opacity: 0.1, zIndex: 0
            }} />

            <div style={{ position: 'relative', zIndex: 1, width: '100%', height: '100%' }}>
                {activePage === 'home' && renderHome()}
                {activePage === 'features' && renderFeatures()}
                {activePage === 'architecture' && renderArchitecture()}
                {activePage === 'login' && renderLogin()}
            </div>
        </div>
    );
};

export default LoginPage;
