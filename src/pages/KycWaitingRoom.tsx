import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { ShieldCheck, Clock, RefreshCw, LogOut, XCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function KycWaitingRoom() {
    const { user, refreshUser, logout } = useAuth();
    const [isRefreshing, setIsRefreshing] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        if (user?.kycStatus === 'verified') {
            navigate('/home');
        }
    }, [user, navigate]);

    const handleRefresh = async () => {
        setIsRefreshing(true);
        await refreshUser();
        setIsRefreshing(false);
    };

    const getStatusIcon = () => {
        switch (user?.kycStatus) {
            case 'rejected': return <XCircle style={{ width: '48px', height: '48px', color: '#EF4444' }} />;
            case 'pending': return <Clock style={{ width: '48px', height: '48px', color: '#FF6B35' }} />;
            default: return <ShieldCheck style={{ width: '48px', height: '48px', color: '#6B7280' }} />;
        }
    };

    const getStatusTitle = () => {
        switch (user?.kycStatus) {
            case 'rejected': return 'Verifikasi Ditolak ❌';
            case 'pending': return 'Sedang Diverifikasi ⏳';
            default: return 'Antrian Verifikasi 📄';
        }
    };

    const getStatusDesc = () => {
        switch (user?.kycStatus) {
            case 'rejected': return 'Mohon maaf, dokumen KYC Anda ditolak. Silakan hubungi admin atau perbarui dokumen Anda.';
            case 'pending': return 'Admin kami sedang meninjau dokumen Anda. Proses ini biasanya memakan waktu 1-24 jam.';
            default: return 'Anda telah masuk dalam antrian verifikasi. Mohon tunggu admin untuk memproses data Anda.';
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            backgroundColor: '#F9FAFB',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            textAlign: 'center'
        }}>
            <div style={{
                backgroundColor: 'white',
                padding: '40px 24px',
                borderRadius: '24px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                width: '100%',
                maxWidth: '400px'
            }}>
                <div style={{
                    width: '80px',
                    height: '80px',
                    backgroundColor: '#F3F4F6',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 24px'
                }}>
                    {getStatusIcon()}
                </div>

                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#111827', marginBottom: '12px' }}>
                    {getStatusTitle()}
                </h2>

                <p style={{ color: '#6B7280', fontSize: '0.875rem', lineHeight: 1.6, marginBottom: '32px' }}>
                    {getStatusDesc()}
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <button
                        onClick={handleRefresh}
                        disabled={isRefreshing}
                        style={{
                            width: '100%',
                            padding: '14px',
                            backgroundColor: '#FF6B35',
                            color: 'white',
                            border: 'none',
                            borderRadius: '16px',
                            fontWeight: 'bold',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px',
                            cursor: 'pointer',
                            opacity: isRefreshing ? 0.7 : 1
                        }}
                    >
                        <RefreshCw className={isRefreshing ? 'animate-spin' : ''} size={20} />
                        {isRefreshing ? 'Mengecek...' : 'Refresh Status'}
                    </button>

                    <button
                        onClick={logout}
                        style={{
                            width: '100%',
                            padding: '14px',
                            backgroundColor: 'transparent',
                            color: '#6B7280',
                            border: '1px solid #E5E7EB',
                            borderRadius: '16px',
                            fontWeight: '600',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px',
                            cursor: 'pointer'
                        }}
                    >
                        <LogOut size={20} />
                        Keluar Akun
                    </button>
                </div>
            </div>

            <p style={{ marginTop: '24px', fontSize: '0.75rem', color: '#9CA3AF' }}>
                Butuh bantuan? <span style={{ color: '#FF6B35', fontWeight: 600 }}>Hubungi Support</span>
            </p>
        </div>
    );
}
