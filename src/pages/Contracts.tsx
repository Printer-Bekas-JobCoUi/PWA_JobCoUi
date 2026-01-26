import { useEffect, useState } from 'react';
import Header from '../components/Header';
import { contracts as contractApi } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, FileCheck, Calendar, User, Clock, CheckCircle, Activity } from 'lucide-react';
import RpIcon from '../components/RpIcon';
import { formatRupiah } from '../utils/format';

interface Contract {
    id: number;
    status: 'draft' | 'active' | 'funded' | 'in_progress' | 'completed' | 'cancelled' | 'disputed' | 'approved';
    agreedWage: number;
    createdAt: string;
    job: {
        title: string;
    };
    worker: {
        id: number;
        name: string;
    };
    employer: {
        id: number;
        name: string;
    };
    ratings?: Array<{
        fromUserId: number;
        score: number;
        comment: string;
    }>;
}

export default function Contracts() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [contracts, setContracts] = useState<Contract[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

    const styles = {
        container: {
            minHeight: '100vh',
            backgroundColor: 'var(--gray-50)',
            paddingBottom: '6rem',
        },
        content: {
            padding: '1.5rem 1.5rem 1.5rem',
        },
        backButton: {
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: '#6B7280',
            marginBottom: '1.5rem',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            fontSize: '1rem',
        },
        title: {
            fontSize: '1.5rem',
            fontWeight: '700',
            color: '#111827',
            marginBottom: '1.5rem',
        },
        filterContainer: {
            display: 'flex',
            padding: '0.25rem',
            backgroundColor: '#ffffff',
            borderRadius: '0.75rem',
            border: '1px solid #F3F4F6',
            marginBottom: '1.5rem',
            maxWidth: '28rem',
        },
        filterButton: (isActive: boolean) => ({
            flex: 1,
            padding: '0.5rem',
            fontSize: '0.875rem',
            fontWeight: '600',
            borderRadius: '0.5rem',
            cursor: 'pointer',
            textTransform: 'capitalize' as const,
            backgroundColor: isActive ? 'var(--primary)' : 'transparent',
            color: isActive ? '#ffffff' : '#6B7280',
            border: 'none',
            transition: 'all 0.2s',
            boxShadow: isActive ? '0 4px 6px -1px rgba(0, 0, 0, 0.1)' : 'none',
        }),
        emptyState: {
            textAlign: 'center' as const,
            padding: '3rem 0',
            backgroundColor: '#ffffff',
            borderRadius: '1.5rem',
            border: '1px solid #F3F4F6',
            boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        },
        contractCard: {
            backgroundColor: '#ffffff',
            borderRadius: '1rem',
            padding: '1.25rem',
            boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
            border: '1px solid #F3F4F6',
            marginBottom: '1rem',
            cursor: 'pointer',
            transition: 'box-shadow 0.2s',
        },
        cardHeader: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: '1rem',
        },
        jobTitle: {
            fontWeight: '700',
            color: '#111827',
            fontSize: '1.125rem',
        },
        workerInfo: {
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            fontSize: '0.875rem',
            color: '#6B7280',
            marginTop: '0.25rem',
        },
        statusBadge: (status: string) => {
            let bg = '#F3F4F6', text = '#374151';
            if (status === 'draft') { bg = '#F3F4F6'; text = '#374151'; }
            if (status === 'active') { bg = '#FEF3C7'; text = '#92400E'; }
            if (status === 'funded') { bg = '#DBEAFE'; text = '#1E40AF'; }
            if (status === 'in_progress') { bg = '#E0E7FF'; text = '#4338CA'; }
            if (status === 'completed') { bg = '#F3E8FF'; text = '#7E22CE'; }
            if (status === 'approved') { bg = '#DCFCE7'; text = '#166534'; }
            if (status === 'cancelled') { bg = '#FEE2E2'; text = '#B91C1C'; }
            return {
                padding: '0.25rem 0.75rem',
                borderRadius: '0.5rem',
                fontSize: '0.75rem',
                fontWeight: '700',
                backgroundColor: bg,
                color: text,
                textTransform: 'uppercase' as const,
            };
        },
        infoGrid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '1rem',
            marginBottom: '1rem',
        },
        infoBox: {
            backgroundColor: '#F9FAFB',
            padding: '0.75rem',
            borderRadius: '0.75rem',
        },
        infoLabel: {
            fontSize: '0.75rem',
            color: '#9CA3AF',
            marginBottom: '0.25rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem',
        },
        infoValue: {
            fontWeight: '700',
            color: '#111827',
        },
        actionSection: {
            borderTop: '1px solid #F3F4F6',
            paddingTop: '1rem',
        },
        actionButton: (variant: 'primary' | 'blue' | 'green' | 'indigo') => {
            let bg = 'var(--primary)', shadow = 'rgba(249, 115, 22, 0.3)';
            if (variant === 'blue') { bg = '#2563EB'; shadow = 'rgba(37, 99, 235, 0.3)'; }
            if (variant === 'green') { bg = '#16A34A'; shadow = 'rgba(22, 163, 74, 0.3)'; }
            if (variant === 'indigo') { bg = '#4F46E5'; shadow = 'rgba(79, 70, 229, 0.3)'; }
            return {
                width: '100%',
                padding: '0.75rem',
                backgroundColor: bg,
                color: '#ffffff',
                borderRadius: '0.75rem',
                fontWeight: '700',
                fontSize: '0.875rem',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                boxShadow: `0 4px 6px -1px ${shadow}`,
                transition: 'transform 0.1s',
            };
        },
        statusBox: (_bg: string, text: string) => ({
            color: text,
            padding: '0.25rem 0',
            textAlign: 'center' as const,
            fontSize: '0.8125rem',
            fontWeight: '700',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
        }),
        skeletonCard: {
            height: '8rem',
            backgroundColor: '#E5E7EB',
            borderRadius: '1rem',
            marginBottom: '1rem',
        },
    };

    useEffect(() => {
        fetchContracts();
    }, []);

    const fetchContracts = async () => {
        try {
            const res = await contractApi.getAll();
            if (res.data.success) {
                setContracts(res.data.data);
            }
        } catch (e) {
            console.error("Failed to load contracts", e);
        } finally {
            setLoading(false);
        }
    };

    const handleAction = async (e: React.MouseEvent, id: number, action: 'fund' | 'pay' | 'approve' | 'start' | 'complete') => {
        e.stopPropagation();
        if (action === 'complete' && !confirm("Tandai pekerjaan sudah selesai?")) return;
        if (action === 'pay' && !confirm("Setujui pekerjaan dan bayar sekarang?")) return;

        try {
            if (action === 'fund') await contractApi.fund(id);
            if (action === 'pay') await contractApi.approvePay(id);
            if (action === 'approve') await contractApi.approve(id);
            if (action === 'start') await contractApi.start(id);
            if (action === 'complete') await contractApi.complete(id);
            alert("Berhasil!");
            fetchContracts();
        } catch (e: any) {
            console.error("Action failed", e);
            const msg = e.response?.data?.message || "Gagal melakukan aksi";
            alert(`Gagal: ${msg}`);
        }
    };

    const filteredContracts = contracts.filter(c => {
        if (filter === 'active') return ['draft', 'active', 'funded', 'in_progress'].includes(c.status);
        if (filter === 'completed') return ['completed', 'approved', 'cancelled', 'disputed'].includes(c.status);
        return true;
    });

    return (
        <div style={styles.container}>
            <Header />

            <div style={styles.content}>
                <button onClick={() => navigate('/home')} style={styles.backButton}>
                    <ArrowLeft size={20} />
                    Kembali ke Dashboard
                </button>

                <h1 style={styles.title}>Daftar Kontrak Kerja</h1>

                {/* Filter Tabs */}
                <div style={styles.filterContainer}>
                    {(['all', 'active', 'completed'] as const).map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setFilter(tab)}
                            style={styles.filterButton(filter === tab)}
                        >
                            {tab === 'all' ? 'Semua' : tab === 'active' ? 'Aktif' : 'Selesai'}
                        </button>
                    ))}
                </div>

                {loading ? (
                    <div>
                        <div style={styles.skeletonCard} />
                        <div style={styles.skeletonCard} />
                    </div>
                ) : filteredContracts.length === 0 ? (
                    <div style={styles.emptyState}>
                        <div style={{ width: '4rem', height: '4rem', backgroundColor: '#EFF6FF', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
                            <FileCheck style={{ width: '2rem', height: '2rem', color: '#60A5FA' }} />
                        </div>
                        <h3 style={{ fontSize: '1.125rem', fontWeight: '700', color: '#111827', marginBottom: '0.5rem' }}>Belum Ada Kontrak</h3>
                        <p style={{ color: '#6B7280' }}>Kontrak akan muncul setelah Anda melamar dan diterima.</p>
                    </div>
                ) : (
                    <div>
                        {filteredContracts.map((contract) => (
                            <div
                                key={contract.id}
                                style={styles.contractCard}
                                onClick={() => navigate(`/contracts/${contract.id}`)}
                            >
                                <div style={styles.cardHeader}>
                                    <div>
                                        <h3 style={styles.jobTitle}>{contract.job?.title || "Pekerjaan Dihapus"}</h3>
                                        <div style={styles.workerInfo}>
                                            <User size={14} />
                                            {user?.role === 'worker' ? 'Employer' : 'Buruh'}: <span style={{ fontWeight: '600', color: '#374151' }}>
                                                {user?.role === 'worker' ? contract.employer?.name : contract.worker?.name}
                                            </span>
                                        </div>
                                    </div>
                                    <span style={styles.statusBadge(contract.status)}>{contract.status}</span>
                                </div>

                                <div style={styles.infoGrid}>
                                    <div style={styles.infoBox}>
                                        <div style={styles.infoLabel}><RpIcon size={12} color="#9CA3AF" /> Upah</div>
                                        <div style={styles.infoValue}>{formatRupiah(contract.agreedWage)}</div>
                                    </div>
                                    <div style={styles.infoBox}>
                                        <div style={styles.infoLabel}><Calendar size={12} /> Tanggal</div>
                                        <div style={styles.infoValue}>{new Date(contract.createdAt).toLocaleDateString()}</div>
                                    </div>
                                </div>

                                {/* Employer Actions */}
                                {user?.role === 'employer' && (
                                    <div style={styles.actionSection}>
                                        {contract.status === 'draft' && (
                                            <div style={styles.statusBox('#FEF3C7', '#92400E')}>
                                                <Clock size={16} /> Menunggu Persetujuan Pekerja
                                            </div>
                                        )}
                                        {contract.status === 'active' && (
                                            <button onClick={(e) => handleAction(e, contract.id, 'fund')} style={styles.actionButton('blue')}>
                                                <RpIcon size={16} color="white" /> Deposit Dana (Fund)
                                            </button>
                                        )}
                                        {contract.status === 'funded' && (
                                            <div style={styles.statusBox('#DBEAFE', '#1D4ED8')}>
                                                <Clock size={16} /> Menunggu Pekerjaan Selesai
                                            </div>
                                        )}
                                        {contract.status === 'completed' && (
                                            <button onClick={(e) => handleAction(e, contract.id, 'pay')} style={styles.actionButton('green')}>
                                                <CheckCircle size={16} /> Setujui & Bayar
                                            </button>
                                        )}
                                        {contract.status === 'approved' && !contract.ratings?.some(r => r.fromUserId === user?.id) && (
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    navigate(`/contracts/${contract.id}`);
                                                }}
                                                style={styles.actionButton('primary')}
                                            >
                                                ★ Beri Rating Worker
                                            </button>
                                        )}
                                        {contract.status === 'approved' && contract.ratings?.some(r => r.fromUserId === user?.id) && (
                                            <div style={styles.statusBox('#DCFCE7', '#166534')}>
                                                <CheckCircle size={16} /> Rating Terkirim
                                            </div>
                                        )}
                                    </div>
                                )}

                                {/* Worker Actions */}
                                {user?.role === 'worker' && (
                                    <div style={styles.actionSection}>
                                        {contract.status === 'draft' && (
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    navigate(`/contracts/${contract.id}`);
                                                }}
                                                style={styles.actionButton('primary')}
                                            >
                                                <CheckCircle size={16} /> Review & Setujui
                                            </button>
                                        )}
                                        {contract.status === 'active' && (
                                            <div style={styles.statusBox('#FEF3C7', '#92400E')}>
                                                <Clock size={16} /> Menunggu Deposit Employer
                                            </div>
                                        )}
                                        {contract.status === 'funded' && (
                                            <button onClick={(e) => handleAction(e, contract.id, 'start')} style={styles.actionButton('indigo')}>
                                                <Activity size={16} /> Mulai Pekerjaan
                                            </button>
                                        )}
                                        {contract.status === 'in_progress' && (
                                            <button onClick={(e) => handleAction(e, contract.id, 'complete')} style={styles.actionButton('green')}>
                                                <CheckCircle size={16} /> Tandai Selesai
                                            </button>
                                        )}
                                        {contract.status === 'completed' && (
                                            <div style={styles.statusBox('#F3E8FF', '#7E22CE')}>
                                                <Clock size={16} /> Menunggu Persetujuan Employer
                                            </div>
                                        )}
                                        {contract.status === 'approved' && !contract.ratings?.some(r => r.fromUserId === user?.id) && (
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    navigate(`/contracts/${contract.id}`);
                                                }}
                                                style={styles.actionButton('primary')}
                                            >
                                                ★ Beri Rating Employer
                                            </button>
                                        )}
                                        {contract.status === 'approved' && contract.ratings?.some(r => r.fromUserId === user?.id) && (
                                            <div style={styles.statusBox('#DCFCE7', '#166534')}>
                                                <CheckCircle size={16} /> Rating Terkirim
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
