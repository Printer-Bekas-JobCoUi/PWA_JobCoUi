import { useEffect, useState } from 'react';
import Header from '../components/Header';
import { jobs as jobApi, applications as appApi, contracts as contractApi } from '../services/api';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Users, FileCheck, CheckCircle, User, Briefcase, Clock } from 'lucide-react';
import RpIcon from '../components/RpIcon';
import { formatRupiah } from '../utils/format';

interface Job {
    id: number;
    employerId: number;
    title: string;
    description: string;
    wage: number;
    location: string;
    requirements: string[] | string;
    status: string;
    createdAt: string;
}

interface Applicant {
    id: number;
    coverLetter: string;
    status: 'submitted' | 'accepted' | 'rejected';
    createdAt: string;
    worker: {
        id: number;
        name: string;
        kycStatus: string;
    };
}

interface Contract {
    id: number;
    status: string;
    wage: number;
    worker: {
        id: number;
        name: string;
    };
    ratings?: Array<{
        fromUserId: number;
        score: number;
        comment: string;
    }>;
}

export default function JobDetailEmployer() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState<'detail' | 'applicants' | 'contract'>('detail');
    const [job, setJob] = useState<Job | null>(null);
    const [applicants, setApplicants] = useState<Applicant[]>([]);
    const [contracts, setContracts] = useState<Contract[]>([]);
    const [loading, setLoading] = useState(true);

    const styles = {
        container: {
            minHeight: '100vh',
            backgroundColor: '#F9FAFB',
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
        card: {
            backgroundColor: '#ffffff',
            padding: '1.25rem',
            borderRadius: '1.5rem',
            boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
            border: '1px solid #F3F4F6',
            marginBottom: '1.5rem',
        },
        headerRow: {
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: '0.5rem',
        },
        title: {
            fontSize: '1.25rem',
            fontWeight: '700',
            color: '#111827',
            margin: 0
        },
        statusBadge: (status: string) => {
            let bg = '#F3F4F6', text = '#4B5563';
            if (status === 'open') { bg = '#DCFCE7'; text = '#15803D'; }
            else if (status === 'in_contract') { bg = '#DBEAFE'; text = '#1E40AF'; }
            else if (status === 'completed') { bg = '#F3E8FF'; text = '#7E22CE'; }
            else if (status === 'closed') { bg = '#F3F4F6'; text = '#374151'; }

            return {
                padding: '0.25rem 0.75rem',
                borderRadius: '0.5rem',
                fontSize: '0.75rem',
                fontWeight: '700' as const,
                backgroundColor: bg,
                color: text,
                textTransform: 'uppercase' as const,
                letterSpacing: '0.05em',
            };
        },
        metaRow: {
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            fontSize: '0.875rem',
            color: '#6B7280',
        },
        metaItem: {
            display: 'flex',
            alignItems: 'center',
            gap: '0.375rem',
        },
        tabContainer: {
            display: 'flex',
            padding: '0.25rem',
            backgroundColor: '#ffffff',
            borderRadius: '0.75rem',
            border: '1px solid #F3F4F6',
            marginBottom: '1.5rem',
        },
        tabButton: (isActive: boolean) => ({
            flex: 1,
            padding: '0.625rem',
            fontSize: '0.875rem',
            fontWeight: '600' as const,
            borderRadius: '0.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            cursor: 'pointer',
            textTransform: 'capitalize' as const,
            backgroundColor: isActive ? 'var(--primary)' : 'transparent',
            color: isActive ? '#ffffff' : '#6B7280',
            border: 'none',
            transition: 'all 0.2s',
            boxShadow: isActive ? '0 4px 6px -1px rgba(0, 0, 0, 0.1)' : 'none',
        }),
        sectionTitle: {
            fontWeight: '700' as const,
            color: '#111827',
            marginBottom: '0.5rem',
            margin: '0 0 0.5rem 0'
        },
        text: {
            color: '#4B5563',
            fontSize: '0.875rem',
            lineHeight: '1.625',
            margin: 0
        },
        list: {
            paddingLeft: '1.25rem',
            margin: 0,
            listStyleType: 'disc' as const,
            color: '#4B5563',
            fontSize: '0.875rem',
        },
        emptyState: {
            textAlign: 'center' as const,
            padding: '3rem 0',
            backgroundColor: '#ffffff',
            borderRadius: '1.5rem',
            border: '1px solid #F3F4F6',
        },
        applicantCard: {
            backgroundColor: '#ffffff',
            borderRadius: '1rem',
            padding: '1.25rem',
            boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
            border: '1px solid #F3F4F6',
            marginBottom: '1rem',
        },
        avatar: {
            width: '2.5rem',
            height: '2.5rem',
            backgroundColor: '#EEF2FF',
            borderRadius: '9999px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#4F46E5',
            fontWeight: '700' as const,
        },
        coverLetter: {
            backgroundColor: '#F9FAFB',
            padding: '0.75rem',
            borderRadius: '0.75rem',
            fontSize: '0.875rem',
            color: '#4B5563',
            marginBottom: '1rem',
            fontStyle: 'italic' as const,
        },
        actionRow: {
            display: 'flex',
            gap: '0.5rem',
        },
        actionButton: (variant: 'accept' | 'reject') => ({
            flex: 1,
            padding: '0.5rem',
            borderRadius: '0.5rem',
            fontSize: '0.75rem',
            fontWeight: '700' as const,
            border: variant === 'reject' ? '1px solid #FECACA' : 'none',
            backgroundColor: variant === 'accept' ? 'var(--primary)' : 'transparent',
            color: variant === 'accept' ? '#ffffff' : '#DC2626',
            cursor: 'pointer',
        }),
        contractStatus: (status: string) => {
            let bg = '#F3F4F6', text = '#374151';

            if (status === 'draft') { bg = '#FEF3C7'; text = '#92400E'; } // Yellow
            if (status === 'active') { bg = '#DBEAFE'; text = '#1E40AF'; } // Blue (Waiting Work)
            if (status === 'funded') { bg = '#E0F2FE'; text = '#0369A1'; } // Light Blue (Work in Progress)
            if (status === 'in_progress') { bg = '#E0E7FF'; text = '#4338CA'; } // Indigo
            if (status === 'completed') { bg = '#F3E8FF'; text = '#7E22CE'; } // Purple (Waiting Payment)
            if (status === 'approved') { bg = '#DCFCE7'; text = '#166534'; } // Green (Paid)
            if (status === 'cancelled') { bg = '#FEE2E2'; text = '#B91C1C'; } // Red

            return {
                padding: '0.125rem 0.5rem',
                backgroundColor: bg,
                color: text,
                borderRadius: '0.25rem',
                fontSize: '0.75rem',
                fontWeight: '700' as const,
                textTransform: 'uppercase' as const,
            }
        }
    };

    useEffect(() => {
        if (id) fetchData();
    }, [id]);

    const fetchData = async () => {
        try {
            const [jobRes, appRes, contractRes] = await Promise.all([
                jobApi.getById(id!),
                appApi.getByJob(id!),
                contractApi.getAll()
            ]);

            if (jobRes.data.success) setJob(jobRes.data.data);
            if (appRes.data.success) setApplicants(appRes.data.data);
            if (contractRes.data.success) {
                const jobContracts = contractRes.data.data.filter((c: any) => c.job?.id === Number(id));
                setContracts(jobContracts);
            }
        } catch (e) {
            console.error("Failed to load details", e);
        } finally {
            setLoading(false);
        }
    };

    const handleApplicantAction = async (appId: number, action: 'accept' | 'reject') => {
        if (!confirm(`Yakin ingin ${action === 'accept' ? 'menerima' : 'menolak'}?`)) return;
        try {
            if (action === 'accept') {
                await appApi.accept(appId);
                alert("Pelamar diterima. Kontrak dibuat, menunggu persetujuan pekerja.");
                fetchData();
                setActiveTab('contract');
            } else {
                await appApi.reject(appId);
                fetchData();
            }
        } catch (e: any) {
            console.error("Action failed", e);
            const msg = e.response?.data?.message || e.message;
            alert(`Gagal: ${msg}`);
        }
    };

    const handleContractAction = async (contractId: number, action: 'fund' | 'pay') => {
        if (!confirm(`Konfirmasi tindakan?`)) return;
        try {
            if (action === 'fund') await contractApi.fund(contractId);
            if (action === 'pay') await contractApi.approvePay(contractId);
            alert("Berhasil!");
            fetchData();
        } catch (e: any) {
            console.error("Action failed", e);
            const msg = e.response?.data?.message || e.message;
            alert(`Gagal: ${msg}`);
        }
    };

    if (loading) return (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '6rem 0' }}>
            <div style={{
                width: '2rem',
                height: '2rem',
                border: '4px solid var(--primary)',
                borderTopColor: 'transparent',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite'
            }} />
            <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
        </div>
    );

    if (!job) return <div style={{ paddingTop: '6rem', textAlign: 'center' }}>Data tidak ditemukan</div>;

    const requirements = Array.isArray(job.requirements)
        ? job.requirements
        : (typeof job.requirements === 'string' ? JSON.parse(job.requirements || '[]') : []);

    return (
        <div style={styles.container}>
            <Header />

            <div style={styles.content}>
                <button
                    onClick={() => navigate('/my-jobs')}
                    style={styles.backButton}
                >
                    <ArrowLeft size={20} />
                    Kembali
                </button>

                {/* Job Header */}
                <div style={styles.card}>
                    <div style={styles.headerRow}>
                        <h1 style={styles.title}>{job.title}</h1>
                        <span style={styles.statusBadge(job.status)}>
                            {job.status}
                        </span>
                    </div>
                    <div style={styles.metaRow}>
                        <div style={styles.metaItem}><MapPin size={16} /> {job.location}</div>
                        <div style={styles.metaItem}><RpIcon size={16} color="#6B7280" /> {formatRupiah(job.wage)}</div>
                    </div>
                </div>

                {/* Tabs */}
                <div style={styles.tabContainer}>
                    {(['detail', 'applicants', 'contract'] as const).map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            style={styles.tabButton(activeTab === tab)}
                        >
                            {tab === 'detail' && <Briefcase size={16} />}
                            {tab === 'applicants' && <Users size={16} />}
                            {tab === 'contract' && <FileCheck size={16} />}
                            <span style={{
                                display: 'inline',
                                marginLeft: '0.25rem'
                            }}>
                                {tab === 'detail' ? 'Opsi' : tab === 'applicants' ? `Pelamar (${applicants.length})` : 'Kontrak'}
                            </span>
                        </button>
                    ))}
                </div>

                {/* Tab Content */}
                <div>
                    {activeTab === 'detail' && (
                        <div style={styles.card}>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <h3 style={styles.sectionTitle}>Deskripsi</h3>
                                <p style={styles.text}>{job.description}</p>
                            </div>
                            <div>
                                <h3 style={styles.sectionTitle}>Persyaratan</h3>
                                <ul style={styles.list}>
                                    {requirements.map((req: string, i: number) => (
                                        <li key={i}>{req}</li>
                                    ))}
                                </ul>
                            </div>
                            <div style={{ fontSize: '0.75rem', color: '#9CA3AF', paddingTop: '1rem', marginTop: '1rem', borderTop: '1px solid #F3F4F6' }}>
                                Diposting pada {new Date(job.createdAt).toLocaleDateString()}
                            </div>
                        </div>
                    )}

                    {activeTab === 'applicants' && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {applicants.length === 0 ? (
                                <div style={styles.emptyState}>
                                    <div style={{ width: '3rem', height: '3rem', backgroundColor: '#F9FAFB', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.75rem' }}>
                                        <Users style={{ color: '#D1D5DB' }} />
                                    </div>
                                    <p style={{ color: '#6B7280', fontSize: '0.875rem', margin: 0 }}>Belum ada pelamar</p>
                                </div>
                            ) : (
                                applicants.map(app => (
                                    <div key={app.id} style={styles.applicantCard}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                                <div style={styles.avatar}>
                                                    {app.worker.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <h3 style={{ fontWeight: '700', color: '#111827', margin: 0 }}>{app.worker.name}</h3>
                                                    <div style={{ fontSize: '0.75rem', color: '#9CA3AF', marginTop: '2px' }}>{new Date(app.createdAt).toLocaleDateString()}</div>
                                                </div>
                                            </div>
                                            <span style={{ fontSize: '0.625rem', padding: '0.125rem 0.5rem', borderRadius: '0.25rem', border: '1px solid #E5E7EB', textTransform: 'uppercase', fontWeight: 'bold' }}>
                                                {app.status}
                                            </span>
                                        </div>
                                        <div style={styles.coverLetter}>
                                            "{app.coverLetter}"
                                        </div>
                                        {app.status === 'submitted' && (
                                            <div style={styles.actionRow}>
                                                <button onClick={() => handleApplicantAction(app.id, 'reject')} style={styles.actionButton('reject')}>Tolak</button>
                                                <button onClick={() => handleApplicantAction(app.id, 'accept')} style={styles.actionButton('accept')}>Terima</button>
                                            </div>
                                        )}
                                    </div>
                                ))
                            )}
                        </div>
                    )}

                    {activeTab === 'contract' && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {contracts.length === 0 ? (
                                <div style={styles.emptyState}>
                                    <div style={{ width: '3rem', height: '3rem', backgroundColor: '#F9FAFB', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.75rem' }}>
                                        <FileCheck style={{ color: '#D1D5DB' }} />
                                    </div>
                                    <p style={{ color: '#6B7280', fontSize: '0.875rem' }}>Belum ada kontrak aktif</p>
                                    <button onClick={() => setActiveTab('applicants')} style={{ color: 'var(--primary)', fontSize: '0.75rem', fontWeight: '700' as const, marginTop: '0.5rem', border: 'none', background: 'none', cursor: 'pointer' }}>Cek Pelamar</button>
                                </div>
                            ) : (
                                contracts.map(c => (
                                    <div key={c.id} style={styles.applicantCard}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                                            <h3 style={{ fontWeight: '700', color: '#111827', margin: 0 }}>Kontrak #{c.id}</h3>
                                            <span style={styles.contractStatus(c.status)}>{c.status}</span>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: '#4B5563', marginBottom: '1rem' }}>
                                            <User size={14} />
                                            Mitra: <span style={{ fontWeight: '600' }}>{c.worker.name}</span>
                                        </div>
                                        <div style={{ paddingTop: '1rem', borderTop: '1px solid #F3F4F6' }}>
                                            {c.status === 'draft' && (
                                                <div style={{ color: '#92400E', textAlign: 'center', fontSize: '0.8125rem', fontWeight: 'bold' }}>
                                                    <Clock size={16} /> Menunggu Persetujuan Pekerja
                                                </div>
                                            )}
                                            {c.status === 'active' && (
                                                <button onClick={() => handleContractAction(c.id, 'fund')} style={{ width: '100%', padding: '0.75rem', backgroundColor: '#D97706', color: '#ffffff', borderRadius: '0.75rem', fontWeight: '700', fontSize: '0.875rem', border: 'none', cursor: 'pointer', boxShadow: '0 4px 6px -1px rgba(217, 119, 6, 0.3)' }}>Deposit Dana</button>
                                            )}
                                            {c.status === 'funded' && (
                                                <div style={{ color: '#1D4ED8', textAlign: 'center', fontSize: '0.8125rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                                                    <Clock size={16} /> Menunggu Pekerjaan Dimulai/Selesai
                                                </div>
                                            )}
                                            {c.status === 'completed' && (
                                                <button onClick={() => handleContractAction(c.id, 'pay')} style={{ width: '100%', padding: '0.75rem', backgroundColor: '#7E22CE', color: '#ffffff', borderRadius: '0.75rem', fontWeight: '700', fontSize: '0.875rem', border: 'none', cursor: 'pointer', boxShadow: '0 4px 6px -1px rgba(126, 34, 206, 0.3)' }}>Setujui & Bayar Sekarang</button>
                                            )}
                                            {c.status === 'approved' && (
                                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                                    <div style={{ color: '#166534', textAlign: 'center', fontSize: '0.8125rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                                                        <CheckCircle size={16} /> Pembayaran Selesai
                                                    </div>
                                                    {!c.ratings?.some(r => r.fromUserId === job?.employerId) && (
                                                        <button
                                                            onClick={() => navigate(`/contracts/${c.id}`)}
                                                            style={{ width: '100%', padding: '0.75rem', backgroundColor: 'var(--primary)', color: '#ffffff', borderRadius: '0.75rem', fontWeight: '700', fontSize: '0.875rem', border: 'none', cursor: 'pointer', boxShadow: '0 4px 6px -1px rgba(249, 115, 22, 0.3)' }}
                                                        >
                                                            ★ Beri Rating Worker
                                                        </button>
                                                    )}
                                                    {c.ratings?.some(r => r.fromUserId === job?.employerId) && (
                                                        <div style={{ color: '#166534', textAlign: 'center', fontSize: '0.75rem' }}>
                                                            Rating Anda telah Terkirim
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
