import React, { useState, useEffect } from 'react';
import { ShieldAlert, CheckCircle, Clock, FileText, Activity } from 'lucide-react';

const InsuranceDashboard = () => {
    const [loading, setLoading] = useState(true);
    const [claims, setClaims] = useState([
        { id: 'CLM-001', patient: 'John Doe', amount: '$4,250.00', status: 'Pending Auth', urgency: 'High' },
        { id: 'CLM-002', patient: 'Sarah Smith', amount: '$1,120.00', status: 'Approved', urgency: 'Low' },
        { id: 'CLM-003', patient: 'Michael Johnson', amount: '$8,900.50', status: 'Requires Info', urgency: 'High' },
        { id: 'CLM-004', patient: 'Emily Davis', amount: '$3,400.00', status: 'Pending Auth', urgency: 'Medium' }
    ]);

    useEffect(() => {
        // Simulate AI loading / API Fetch
        const timer = setTimeout(() => {
            setLoading(false);
        }, 1200);
        return () => clearTimeout(timer);
    }, []);

    if (loading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                    <div style={{
                        width: '60px', height: '60px', borderRadius: '16px', background: 'var(--gradient-primary)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        animation: 'pulse-subtle 2s infinite'
                    }}>
                        <Activity size={32} color="white" />
                    </div>
                    <p style={{ color: 'var(--text-muted)', animation: 'pulse 2s infinite' }}>Verifying Provider Credentials...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="animate-blur-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem' }} className="animate-slide-up stagger-1">
                <div>
                    <h1 style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>Payer Portal</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Real-time claim tracking and pre-authorization approvals</p>
                </div>
                <div className="glass-panel" style={{ padding: '0.75rem 1.5rem', display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--warning)' }}>2</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Pending</div>
                    </div>
                    <div style={{ width: '1px', height: '30px', background: 'rgba(255,255,255,0.1)' }} />
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--success)' }}>1</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Approved</div>
                    </div>
                </div>
            </div>

            <div className="glass-panel animate-slide-up stagger-2" style={{ padding: '0', overflow: 'hidden' }}>
                <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--surface-border)', background: 'rgba(0,0,0,0.2)' }}>
                    <h2 style={{ fontSize: '1.25rem', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <FileText size={20} color="var(--primary-accent)" />
                        Active Claims Queue
                    </h2>
                </div>

                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid var(--surface-border)' }}>
                                <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontWeight: 500, fontSize: '0.9rem' }}>Claim ID</th>
                                <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontWeight: 500, fontSize: '0.9rem' }}>Patient Name</th>
                                <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontWeight: 500, fontSize: '0.9rem' }}>Amount</th>
                                <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontWeight: 500, fontSize: '0.9rem' }}>Urgency</th>
                                <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontWeight: 500, fontSize: '0.9rem' }}>Status</th>
                                <th style={{ padding: '1rem 1.5rem', color: 'var(--text-muted)', fontWeight: 500, fontSize: '0.9rem', textAlign: 'right' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {claims.map((claim, index) => (
                                <tr key={claim.id} style={{
                                    borderBottom: '1px solid rgba(255,255,255,0.05)',
                                    transition: 'background 0.2s',
                                    cursor: 'pointer'
                                }} className="hover-highlight">
                                    <td style={{ padding: '1.25rem 1.5rem', fontWeight: 600 }}>{claim.id}</td>
                                    <td style={{ padding: '1.25rem 1.5rem' }}>{claim.patient}</td>
                                    <td style={{ padding: '1.25rem 1.5rem', fontFamily: 'monospace', fontSize: '1.1rem' }}>{claim.amount}</td>
                                    <td style={{ padding: '1.25rem 1.5rem' }}>
                                        <span style={{
                                            color: claim.urgency === 'High' ? 'var(--danger)' : claim.urgency === 'Medium' ? 'var(--warning)' : 'var(--success)',
                                            fontWeight: 600, fontSize: '0.85rem'
                                        }}>
                                            {claim.urgency}
                                        </span>
                                    </td>
                                    <td style={{ padding: '1.25rem 1.5rem' }}>
                                        <div className={`badge ${claim.status === 'Approved' ? 'badge-success' : claim.status === 'Requires Info' ? 'badge-danger' : 'badge-warning'}`}>
                                            {claim.status === 'Approved' ? <CheckCircle size={12} /> : claim.status === 'Requires Info' ? <ShieldAlert size={12} /> : <Clock size={12} />}
                                            {claim.status}
                                        </div>
                                    </td>
                                    <td style={{ padding: '1.25rem 1.5rem', textAlign: 'right' }}>
                                        <button className="btn-primary" style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}>
                                            Review
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default InsuranceDashboard;
