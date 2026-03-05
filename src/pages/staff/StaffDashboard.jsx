import React, { useState, useEffect } from 'react';
import { AlertCircle, Clock, ArrowRight, Bed, ShieldAlert, CheckCircle2, User, Loader2 } from 'lucide-react';

const StaffDashboard = () => {
    const [kanbanData, setKanbanData] = useState({ pending: [], billing: [], pharmacy: [], ready: [] });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:5000/api/ui/staff/kanban')
            .then(res => res.json())
            .then(data => {
                setKanbanData(data);
                setLoading(false);
            })
            .catch(err => {
                console.error('Error fetching kanban data:', err);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
                <Loader2 size={48} color="var(--primary-accent)" style={{ animation: 'spin 1s linear infinite' }} />
                <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
            </div>
        );
    }

    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'high': return 'var(--danger)';
            case 'medium': return 'var(--warning)';
            case 'low': return 'var(--primary-accent)';
            case 'success': return 'var(--success)';
            default: return 'var(--text-muted)';
        }
    };

    const PatientCard = ({ patient }) => (
        <div className="glass-panel" style={{
            padding: '1rem',
            marginBottom: '1rem',
            borderLeft: `3px solid ${getPriorityColor(patient.priority)}`,
            background: 'rgba(30, 41, 59, 0.4)',
            cursor: 'grab'
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                <h4 style={{ margin: 0, fontSize: '1.05rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <User size={16} color="var(--text-muted)" /> {patient.name}
                </h4>
                <div className={`badge ${patient.priority === 'high' ? 'badge-danger' : patient.priority === 'success' ? 'badge-success' : 'badge-warning'}`} style={{ padding: '0.2rem 0.5rem', fontSize: '0.7rem' }}>
                    {patient.wait}
                </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Bed size={14} /> Room {patient.room}
                </span>
                <span>{patient.type}</span>
            </div>
        </div>
    );

    return (
        <div className="animate-blur-in delay-100" style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '2rem' }}>

            {/* Main Kanban Board */}
            <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h2 style={{ margin: 0 }}>Discharge Orchestration Board</h2>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <span className="badge badge-danger">2 Critical Delays</span>
                        <span className="badge badge-success">5 Beds Available Soon</span>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', minHeight: '600px' }}>

                    {/* Column 1 */}
                    <div style={{ background: 'rgba(0,0,0,0.2)', borderRadius: '16px', padding: '1rem', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <h3 style={{ fontSize: '1rem', marginBottom: '1rem', paddingBottom: '0.5rem', borderBottom: '2px solid var(--warning)', display: 'flex', justifyContent: 'space-between' }}>
                            Pending Auth <span>{kanbanData.pending.length}</span>
                        </h3>
                        {kanbanData.pending.map(p => <PatientCard key={p.id} patient={p} />)}
                    </div>

                    {/* Column 2 */}
                    <div style={{ background: 'rgba(0,0,0,0.2)', borderRadius: '16px', padding: '1rem', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <h3 style={{ fontSize: '1rem', marginBottom: '1rem', paddingBottom: '0.5rem', borderBottom: '2px solid var(--primary-accent)', display: 'flex', justifyContent: 'space-between' }}>
                            Billing / Ins <span>{kanbanData.billing.length}</span>
                        </h3>
                        {kanbanData.billing.map(p => <PatientCard key={p.id} patient={p} />)}
                    </div>

                    {/* Column 3 */}
                    <div style={{ background: 'rgba(0,0,0,0.2)', borderRadius: '16px', padding: '1rem', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <h3 style={{ fontSize: '1rem', marginBottom: '1rem', paddingBottom: '0.5rem', borderBottom: '2px solid #8b5cf6', display: 'flex', justifyContent: 'space-between' }}>
                            Pharmacy <span>{kanbanData.pharmacy.length}</span>
                        </h3>
                        {kanbanData.pharmacy.map(p => <PatientCard key={p.id} patient={p} />)}
                    </div>

                    {/* Column 4 */}
                    <div style={{ background: 'rgba(0,0,0,0.2)', borderRadius: '16px', padding: '1rem', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <h3 style={{ fontSize: '1rem', marginBottom: '1rem', paddingBottom: '0.5rem', borderBottom: '2px solid var(--success)', display: 'flex', justifyContent: 'space-between' }}>
                            Ready to Go <span>{kanbanData.ready.length}</span>
                        </h3>
                        {kanbanData.ready.map(p => <PatientCard key={p.id} patient={p} />)}
                    </div>

                </div>
            </div>

            {/* Right Sidebar - Alerts & Intelligence */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

                {/* Core Engine Alerts */}
                <div className="glass-panel animate-slide-right stagger-2" style={{ border: '1px solid rgba(239, 68, 68, 0.3)', background: 'rgba(239, 68, 68, 0.05)' }}>
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--danger)', marginBottom: '1rem', fontSize: '1.1rem' }}>
                        <ShieldAlert size={20} /> AI Bottleneck Alerts
                    </h3>

                    <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: '12px', marginBottom: '0.75rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                            <strong style={{ color: 'white' }}>Insurance Pre-Check</strong>
                            <span className="badge badge-danger">Critical</span>
                        </div>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
                            John Doe (Rm 204) missing authorization code C-492. LLM scanner detected probability of claim rejection at 94%.
                        </p>
                        <button className="btn-primary" style={{ marginTop: '0.75rem', fontSize: '0.8rem', padding: '0.4rem 0.75rem', background: 'rgba(255,255,255,0.1)' }}>
                            Auto-Fix Document
                        </button>
                    </div>

                    <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1rem', borderRadius: '12px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                            <strong style={{ color: 'white' }}>Pharmacy Backup</strong>
                            <span className="badge badge-warning">Warning</span>
                        </div>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
                            3 patients waiting &gt; 20 mins for discharge meds. Suggest re-prioritizing Queue B.
                        </p>
                    </div>
                </div>

                {/* Bed Turnover Prediction */}
                <div className="glass-panel animate-slide-right stagger-3">
                    <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', fontSize: '1.1rem' }}>
                        <CheckCircle2 size={20} color="var(--success)" /> Bed Yield Predictor
                    </h3>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '0.25rem' }}>
                                <span>Next 1 Hour</span>
                                <strong style={{ color: 'var(--success)' }}>+4 Beds</strong>
                            </div>
                            <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '99px', overflow: 'hidden' }}>
                                <div style={{ width: '80%', height: '100%', background: 'var(--success)' }} />
                            </div>
                        </div>

                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: '0.25rem' }}>
                                <span>Next 3 Hours</span>
                                <strong style={{ color: 'var(--primary-accent)' }}>+12 Beds</strong>
                            </div>
                            <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '99px', overflow: 'hidden' }}>
                                <div style={{ width: '45%', height: '100%', background: 'var(--primary-accent)' }} />
                            </div>
                        </div>
                    </div>

                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '1.5rem', textAlign: 'center' }}>
                        Based on historical data & live tracking.
                    </p>
                </div>

            </div>
        </div>
    );
};

export default StaffDashboard;
