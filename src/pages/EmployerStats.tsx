import { useEffect, useState } from 'react';
import Header from '../components/Header';
import { useAuth } from '../contexts/AuthContext';
import { Briefcase, Users, FileCheck, TrendingUp } from 'lucide-react';
import { users as userApi } from '../services/api';

export default function EmployerStats() {
    const { user } = useAuth();
    const [stats, setStats] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();

        // Refresh when window gets focus (re-activating the app)
        const handleFocus = () => fetchStats();
        window.addEventListener('focus', handleFocus);
        return () => window.removeEventListener('focus', handleFocus);
    }, []);

    const fetchStats = async () => {
        try {
            const res = await userApi.getStats();
            if (res.data.success) {
                setStats(res.data.data);
            }
        } catch (e) {
            console.error("Failed to fetch stats", e);
        } finally {
            setLoading(false);
        }
    };

    const formatTime = (dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

        if (diffInSeconds < 60) return 'Baru saja';
        if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} menit yang lalu`;
        if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} jam yang lalu`;
        return date.toLocaleDateString('id-ID');
    };

    const styles = {
        // ... (keep styles)
        container: {
            minHeight: '100vh',
            backgroundColor: 'var(--gray-50)',
            paddingBottom: '6rem',
        },
        content: {
            padding: '1.5rem 1.5rem 1.5rem',
        },
        header: {
            marginBottom: '2rem',
        },
        greeting: {
            fontSize: '1.5rem',
            fontWeight: '700',
            color: '#111827',
            marginBottom: '0.25rem',
        },
        subGreeting: {
            fontSize: '0.875rem',
            color: '#6B7280',
        },
        grid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '1rem',
            marginBottom: '2rem',
        },
        card: {
            backgroundColor: '#ffffff',
            padding: '1.25rem',
            borderRadius: '1rem',
            boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
            border: '1px solid #F3F4F6',
        },
        iconWrapper: (bgColor: string) => ({
            width: '2.5rem',
            height: '2.5rem',
            backgroundColor: bgColor,
            borderRadius: '9999px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '0.75rem',
        }),
        statNumber: {
            fontSize: '1.5rem',
            fontWeight: '700',
            color: '#111827',
            lineHeight: '1',
            marginBottom: '0.25rem',
        },
        statLabel: {
            fontSize: '0.75rem',
            fontWeight: '500',
            color: '#6B7280',
        },
        activityCard: {
            backgroundColor: '#ffffff',
            borderRadius: '1rem',
            padding: '1.5rem',
            boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
            border: '1px solid #F3F4F6',
        },
        activityTitle: {
            fontWeight: '700',
            color: '#111827',
            marginBottom: '1rem',
        },
        activityList: {
            display: 'flex',
            flexDirection: 'column' as const,
            gap: '1rem',
        },
        activityItem: {
            display: 'flex',
            gap: '0.75rem',
        },
        dot: (color: string) => ({
            width: '0.5rem',
            height: '0.5rem',
            borderRadius: '9999px',
            backgroundColor: color,
            marginTop: '0.5rem',
            flexShrink: 0,
        }),
        activityText: {
            fontSize: '0.875rem',
            fontWeight: '500',
            color: '#111827',
        },
        activityTime: {
            fontSize: '0.75rem',
            color: '#9CA3AF',
            marginTop: '0.25rem',
        },
        emptyState: {
            textAlign: 'center' as const,
            padding: '1rem',
        },
    };

    if (loading) {
        return (
            <div style={styles.container}>
                <Header />
                <div style={{ display: 'flex', justifyContent: 'center', padding: '100px 0' }}>
                    <div className="skeleton" style={{ width: '40px', height: '40px', borderRadius: '50%' }}></div>
                </div>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            <Header />

            <div style={styles.content}>
                <div style={styles.header}>
                    <h1 style={styles.greeting}>Halo, {user?.name} 👋</h1>
                    <p style={styles.subGreeting}>Selamat datang kembali di Dashboard Penyedia.</p>
                </div>

                {/* Stat Cards */}
                <div style={styles.grid}>
                    <div style={styles.card}>
                        <div style={styles.iconWrapper('#FFEDD5')}>
                            <Briefcase size={20} style={{ color: 'var(--primary)' }} />
                        </div>
                        <div style={styles.statNumber}>{stats?.activeJobsCount || 0}</div>
                        <div style={styles.statLabel}>Lowongan Aktif</div>
                    </div>
                    <div style={styles.card}>
                        <div style={styles.iconWrapper('#DBEAFE')}>
                            <Users size={20} style={{ color: '#2563EB' }} />
                        </div>
                        <div style={styles.statNumber}>{stats?.totalApplicantsCount || 0}</div>
                        <div style={styles.statLabel}>Total Pelamar</div>
                    </div>
                    <div style={styles.card}>
                        <div style={styles.iconWrapper('#DCFCE7')}>
                            <FileCheck size={20} style={{ color: '#16A34A' }} />
                        </div>
                        <div style={styles.statNumber}>{stats?.runningContractsCount || 0}</div>
                        <div style={styles.statLabel}>Kontrak Berjalan</div>
                    </div>
                    <div style={styles.card}>
                        <div style={styles.iconWrapper('#F3E8FF')}>
                            <TrendingUp size={20} style={{ color: '#9333EA' }} />
                        </div>
                        <div style={styles.statNumber}>{stats?.recruitmentRate || 98}%</div>
                        <div style={styles.statLabel}>Tingkat Rekrutmen</div>
                    </div>
                </div>

                {/* Recent Activity Section */}
                <div style={styles.activityCard}>
                    <h3 style={styles.activityTitle}>Aktivitas Terbaru</h3>
                    <div style={styles.activityList}>
                        {stats?.recentActivity?.length > 0 ? (
                            stats.recentActivity.map((act: any) => (
                                <div key={act.id} style={styles.activityItem}>
                                    <div style={styles.dot('#22C55E')} />
                                    <div>
                                        <p style={styles.activityText}>{act.message}</p>
                                        <p style={styles.activityTime}>{formatTime(act.createdAt)}</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div style={styles.emptyState}>
                                <p style={{ color: '#9CA3AF', fontSize: '0.875rem' }}>Belum ada aktivitas terbaru.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
