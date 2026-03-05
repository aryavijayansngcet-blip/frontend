import React, { useState, useEffect } from 'react';
import { CheckCircle2, Circle, Clock, FileText, CreditCard, MessageSquare, ChevronRight, Activity, Loader2 } from 'lucide-react';

const PatientTracker = () => {
    const [activeTab, setActiveTab] = useState('tracking');
    const [patientData, setPatientData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:5000/api/ui/patient/tracking/123')
            .then(res => res.json())
            .then(data => {
                setPatientData(data);
                setLoading(false);
            })
            .catch(err => {
                console.error('Error fetching patient tracking data:', err);
                setLoading(false);
            });
    }, []);

    if (loading || !patientData) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
                <Loader2 size={48} color="var(--primary-accent)" style={{ animation: 'spin 1s linear infinite' }} />
                <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
            </div>
        );
    }

    const { steps, name, room, ward, doctor, estimatedMinutesRemaining } = patientData;

    return (
        <div className="animate-blur-in" style={{ animationDelay: '100ms' }}>

            {/* Header Profile Section */}
            <div className="glass-panel" style={{
                marginBottom: '2rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: 'linear-gradient(90deg, var(--surface-color) 0%, rgba(14, 165, 233, 0.1) 100%)'
            }}>
                <div>
                    <h1 style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>Good morning, {name.split(' ')[0]}</h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
                        Room {room} • Ward {ward} • {doctor}
                    </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <div className="badge badge-warning" style={{ fontSize: '0.9rem', padding: '0.5rem 1rem' }}>
                        <Clock size={16} />
                        Est. Discharge: <strong style={{ marginLeft: '4px' }}>{estimatedMinutesRemaining} mins</strong>
                    </div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '2rem' }}>

                {/* Main Content Area */}
                <div>
                    {/* Tabs */}
                    <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                        <button
                            onClick={() => setActiveTab('tracking')}
                            className="btn-primary"
                            style={{
                                background: activeTab === 'tracking' ? 'var(--gradient-primary)' : 'rgba(255,255,255,0.05)',
                                color: activeTab === 'tracking' ? 'white' : 'var(--text-muted)'
                            }}
                        >
                            <Activity size={18} /> Live Tracking
                        </button>
                        <button
                            onClick={() => setActiveTab('billing')}
                            className="btn-primary"
                            style={{
                                background: activeTab === 'billing' ? 'var(--gradient-primary)' : 'rgba(255,255,255,0.05)',
                                color: activeTab === 'billing' ? 'white' : 'var(--text-muted)'
                            }}
                        >
                            <CreditCard size={18} /> Digital Bill
                        </button>
                        <button
                            onClick={() => setActiveTab('docs')}
                            className="btn-primary"
                            style={{
                                background: activeTab === 'docs' ? 'var(--gradient-primary)' : 'rgba(255,255,255,0.05)',
                                color: activeTab === 'docs' ? 'white' : 'var(--text-muted)'
                            }}
                        >
                            <FileText size={18} /> Documents
                        </button>
                    </div>

                    {activeTab === 'tracking' && (
                        <div className="glass-panel animate-slide-up stagger-1">
                            <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <Activity size={24} color="var(--primary-accent)" />
                                Discharge Progress
                            </h2>
                            <div style={{ position: 'relative', paddingLeft: '1rem' }}>
                                {steps.map((step, index) => (
                                    <div key={step.id} style={{ display: 'flex', gap: '1.5rem', marginBottom: index === steps.length - 1 ? '0' : '2.5rem', position: 'relative' }}>
                                        {/* Connection Line */}
                                        {index !== steps.length - 1 && (
                                            <div style={{
                                                position: 'absolute',
                                                left: '11px',
                                                top: '28px',
                                                bottom: '-32px',
                                                width: '2px',
                                                background: step.status === 'completed' ? 'var(--success)' : 'rgba(255,255,255,0.1)'
                                            }} />
                                        )}

                                        {/* Icon */}
                                        <div style={{
                                            zIndex: 2,
                                            background: 'var(--bg-dark)',
                                            borderRadius: '50%',
                                            padding: '2px'
                                        }}>
                                            {step.status === 'completed' ? (
                                                <CheckCircle2 size={24} color="var(--success)" fill="rgba(16, 185, 129, 0.2)" />
                                            ) : step.status === 'current' ? (
                                                <div style={{
                                                    width: '24px', height: '24px',
                                                    borderRadius: '50%',
                                                    background: 'var(--warning)',
                                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                    boxShadow: '0 0 0 4px rgba(245, 158, 11, 0.2)'
                                                }}>
                                                    <div style={{ width: '8px', height: '8px', background: 'white', borderRadius: '50%', animation: 'pulse-subtle 2s infinite' }} />
                                                </div>
                                            ) : (
                                                <Circle size={24} color="var(--text-muted)" />
                                            )}
                                        </div>

                                        {/* Content */}
                                        <div style={{ flex: 1, marginTop: '-2px' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                                                <h3 style={{
                                                    fontSize: '1.2rem',
                                                    color: step.status === 'pending' ? 'var(--text-muted)' : 'white'
                                                }}>{step.title}</h3>
                                                <span style={{
                                                    fontSize: '0.85rem',
                                                    color: step.status === 'current' ? 'var(--warning)' : 'var(--text-muted)'
                                                }}>{step.time}</span>
                                            </div>
                                            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{step.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'billing' && (
                        <div className="glass-panel animate-slide-up stagger-1" style={{ animationDelay: '100ms' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                                <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <CreditCard size={24} color="var(--success)" /> Live Invoice
                                </h2>
                                <div className="badge badge-success">Auto-Synced</div>
                            </div>

                            <div style={{ background: 'rgba(0,0,0,0.2)', borderRadius: '12px', padding: '1.5rem', marginBottom: '1.5rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                    <span style={{ color: 'var(--text-muted)' }}>Room & Board (4 Days)</span>
                                    <strong>$1,200.00</strong>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                    <span style={{ color: 'var(--text-muted)' }}>Pharmacy & Meds</span>
                                    <strong>$850.50</strong>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                    <span style={{ color: 'var(--text-muted)' }}>Lab Tests & Diagnostics</span>
                                    <strong>$430.00</strong>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem' }}>
                                    <span style={{ fontSize: '1.1rem' }}>Total Eligible</span>
                                    <h3 style={{ fontSize: '1.8rem', color: 'var(--success)', margin: 0 }}>$2,480.50</h3>
                                </div>
                            </div>

                            <div style={{ background: 'rgba(14, 165, 233, 0.1)', border: '1px solid rgba(14, 165, 233, 0.2)', borderRadius: '12px', padding: '1rem', marginBottom: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                                <Activity size={20} color="var(--primary-accent)" style={{ marginTop: '2px' }} />
                                <div>
                                    <h4 style={{ color: 'var(--primary-accent)', marginBottom: '0.25rem' }}>AI Billing Agent Note</h4>
                                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', margin: 0 }}>All charges are successfully linked to your current BlueCross plan. Waiting for final insurance pre-check before payment gateway opens.</p>
                                </div>
                            </div>

                            <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', opacity: 0.5, cursor: 'not-allowed' }}>
                                Proceed to Payment <ChevronRight size={18} />
                            </button>
                        </div>
                    )}

                    {activeTab === 'docs' && (
                        <div className="glass-panel animate-slide-up stagger-1" style={{ animationDelay: '100ms' }}>
                            <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <FileText size={24} color="var(--primary-accent)" /> Discharge Documents
                            </h2>
                            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                                Documents will be available for download once they are generated and approved by the doctor.
                            </p>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <div style={{ padding: '0.5rem', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '8px' }}>
                                            <FileText size={20} color="var(--success)" />
                                        </div>
                                        <div>
                                            <h4 style={{ margin: 0 }}>Discharge Summary</h4>
                                            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>PDF • 2.4 MB</span>
                                        </div>
                                    </div>
                                    <button className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>Download</button>
                                </div>

                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', opacity: 0.6 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <div style={{ padding: '0.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                                            <FileText size={20} color="var(--text-muted)" />
                                        </div>
                                        <div>
                                            <h4 style={{ margin: 0 }}>Prescription Info</h4>
                                            <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Generating...</span>
                                        </div>
                                    </div>
                                    <div className="badge badge-warning">Pending</div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Sidebar Chatbot */}
                <div className="glass-panel animate-slide-right stagger-2" style={{ animationDelay: '200ms', display: 'flex', flexDirection: 'column', height: '600px', position: 'sticky', top: '2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--surface-border)' }}>
                        <div style={{ position: 'relative' }}>
                            <MessageSquare size={24} color="var(--primary-accent)" />
                            <div style={{ position: 'absolute', top: -2, right: -2, width: 8, height: 8, background: 'var(--success)', borderRadius: '50%', border: '2px solid var(--surface-color)' }} />
                        </div>
                        <div>
                            <h3 style={{ margin: 0, fontSize: '1.1rem' }}>AI Support Guide</h3>
                            <span style={{ fontSize: '0.8rem', color: 'var(--success)' }}>Online</span>
                        </div>
                    </div>

                    <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1rem' }}>
                        <div style={{ background: 'rgba(14, 165, 233, 0.1)', padding: '1rem', borderRadius: '12px 12px 12px 2px', alignSelf: 'flex-start', maxWidth: '85%' }}>
                            <p style={{ margin: 0, fontSize: '0.9rem' }}>Hello Sarah! I'm your DischargeIQ assistant. Your discharge is currently in the <strong>Insurance Approval</strong> stage.</p>
                        </div>
                        <div style={{ background: 'rgba(14, 165, 233, 0.1)', padding: '1rem', borderRadius: '12px 12px 12px 2px', alignSelf: 'flex-start', maxWidth: '85%' }}>
                            <p style={{ margin: 0, fontSize: '0.9rem' }}>Do you have any questions about your medications or post-care instructions?</p>
                        </div>
                    </div>

                    <div style={{ background: 'rgba(0,0,0,0.2)', padding: '0.5rem', borderRadius: '99px', display: 'flex', border: '1px solid var(--surface-border)' }}>
                        <input
                            type="text"
                            placeholder="Ask a question..."
                            style={{
                                background: 'transparent', border: 'none', color: 'white',
                                padding: '0.5rem 1rem', flex: 1, outline: 'none', fontSize: '0.9rem'
                            }}
                        />
                        <button className="btn-primary" style={{ padding: '0.5rem', borderRadius: '50%' }}>
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PatientTracker;
