import { useEffect, useState } from 'react';
import Header from '../components/Header';
import { applications as appApi, jobs as jobApi } from '../services/api';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, User, CheckCircle, XCircle, FileText, Calendar, Briefcase } from 'lucide-react';

interface Applicant {
    id: number;
    coverLetter: string;
    status: 'pending' | 'accepted' | 'rejected';
    createdAt: string;
    worker: {
        id: number;
        name: string;
        email: string;
        kycStatus: string;
    };
}

export default function JobApplicants() {
    const { id } = useParams(); // Job ID
    const navigate = useNavigate();
    const [applicants, setApplicants] = useState<Applicant[]>([]);
    const [jobTitle, setJobTitle] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) {
            fetchData();
        }
    }, [id]);

    const fetchData = async () => {
        try {
            const [jobRes, appRes] = await Promise.all([
                jobApi.getById(id!),
                appApi.getByJob(id!)
            ]);

            if (jobRes.data.success) {
                setJobTitle(jobRes.data.data.title);
            }
            if (appRes.data.success) {
                setApplicants(appRes.data.data);
            }
        } catch (e) {
            console.error("Failed to load applicants", e);
        } finally {
            setLoading(false);
        }
    };

    const handleAction = async (appId: number, action: 'accept' | 'reject') => {
        if (!confirm(`Apakah Anda yakin ingin ${action === 'accept' ? 'menerima' : 'menolak'} pelamar ini?`)) return;

        try {
            if (action === 'accept') {
                await appApi.accept(appId);
                alert("Pelamar diterima! Kontrak telah dibuat.");
                navigate('/contracts');
            } else {
                await appApi.reject(appId);
                fetchData(); // Refresh list
            }
        } catch (e) {
            console.error(`Failed to ${action} applicant`, e);
            alert(`Gagal ${action === 'accept' ? 'menerima' : 'menolak'} pelamar.`);
        }
    };

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#F9FAFB', paddingBottom: '96px' }}>
            <Header />

            <div style={{ padding: '96px 24px 24px 24px' }}>
                <button
                    onClick={() => navigate(-1)}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        color: '#6B7280',
                        marginBottom: '24px',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        transition: 'color 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = 'var(--primary)'}
                    onMouseLeave={(e) => e.currentTarget.style.color = '#6B7280'}
                >
                    <ArrowLeft size={20} />
                    Kembali
                </button>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
                    <div style={{ padding: '12px', backgroundColor: '#FFEDD5', borderRadius: '16px' }}>
                        <Briefcase style={{ color: 'var(--primary)' }} size={24} />
                    </div>
                    <div>
                        <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#111827', margin: 0 }}>Pelamar Masuk</h1>
                        <p style={{ color: '#6B7280', fontSize: '0.875rem', margin: 0 }}>
                            Lowongan: <span style={{ fontWeight: 600, color: '#1F2937' }}>{jobTitle}</span>
                        </p>
                    </div>
                </div>

                {loading ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <div style={{ height: '160px', backgroundColor: '#E5E7EB', borderRadius: '16px' }} className="animate-pulse" />
                        <div style={{ height: '160px', backgroundColor: '#E5E7EB', borderRadius: '16px' }} className="animate-pulse" />
                    </div>
                ) : applicants.length === 0 ? (
                    <div style={{
                        textAlign: 'center',
                        padding: '48px 0',
                        backgroundColor: 'white',
                        borderRadius: '24px',
                        boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
                        border: '1px solid #F3F4F6'
                    }}>
                        <div style={{
                            width: '64px',
                            height: '64px',
                            backgroundColor: '#F9FAFB',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            margin: '0 auto 16px'
                        }}>
                            <User style={{ width: '32px', height: '32px', color: '#9CA3AF' }} />
                        </div>
                        <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold', color: '#111827', marginBottom: '8px', margin: '0 0 8px 0' }}>Belum Ada Pelamar</h3>
                        <p style={{ color: '#6B7280', margin: 0 }}>Tunggu beberapa saat lagi ya.</p>
                    </div>
                ) : (
                    <div style={{ display: 'grid', gap: '16px' }}>
                        {applicants.map((app) => (
                            <div key={app.id} style={{
                                backgroundColor: 'white',
                                borderRadius: '16px',
                                padding: '20px',
                                boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
                                border: '1px solid #F3F4F6'
                            }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <div style={{
                                            width: '48px',
                                            height: '48px',
                                            backgroundColor: '#E0E7FF',
                                            borderRadius: '50%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: '#4F46E5',
                                            fontWeight: 'bold',
                                            fontSize: '1.25rem'
                                        }}>
                                            {app.worker.name.charAt(0)}
                                        </div>
                                        <div>
                                            <h3 style={{ fontWeight: 'bold', color: '#111827', margin: 0 }}>{app.worker.name}</h3>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: '#6B7280', marginTop: '2px' }}>
                                                <Calendar size={12} />
                                                Melamar pada {new Date(app.createdAt).toLocaleDateString()}
                                            </div>
                                        </div>
                                    </div>
                                    <span style={{
                                        padding: '4px 12px',
                                        borderRadius: '9999px',
                                        fontSize: '0.75rem',
                                        fontWeight: 'bold',
                                        border: '1px solid',
                                        textTransform: 'capitalize',
                                        backgroundColor: app.status === 'accepted' ? '#DCFCE7' : app.status === 'rejected' ? '#FEE2E2' : '#FEF3C7',
                                        color: app.status === 'accepted' ? '#15803D' : app.status === 'rejected' ? '#B91C1C' : '#A16207',
                                        borderColor: app.status === 'accepted' ? '#BBF7D0' : app.status === 'rejected' ? '#FECACA' : '#FDE68A'
                                    }}>
                                        {app.status}
                                    </span>
                                </div>

                                <div style={{ backgroundColor: '#F9FAFB', padding: '16px', borderRadius: '12px', marginBottom: '16px' }}>
                                    <div style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        fontSize: '0.75rem',
                                        fontWeight: 'bold',
                                        color: '#6B7280',
                                        marginBottom: '8px',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.05em'
                                    }}>
                                        <FileText size={14} />
                                        Cover Letter
                                    </div>
                                    <p style={{ fontSize: '0.875rem', color: '#374151', lineHeight: 1.625, margin: 0 }}>{app.coverLetter}</p>
                                </div>

                                {app.status === 'pending' && (
                                    <div style={{ display: 'flex', gap: '12px' }}>
                                        <button
                                            onClick={() => handleAction(app.id, 'reject')}
                                            style={{
                                                flex: 1,
                                                padding: '12px 0',
                                                border: '1px solid #FECACA',
                                                color: '#DC2626',
                                                borderRadius: '12px',
                                                fontWeight: 'bold',
                                                fontSize: '0.875rem',
                                                backgroundColor: 'transparent',
                                                cursor: 'pointer',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                gap: '8px',
                                                transition: 'background-color 0.2s'
                                            }}
                                            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#FEE2E2'}
                                            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                                        >
                                            <XCircle size={18} />
                                            Tolak
                                        </button>
                                        <button
                                            onClick={() => handleAction(app.id, 'accept')}
                                            style={{
                                                flex: 1,
                                                padding: '12px 0',
                                                backgroundColor: 'var(--primary)',
                                                color: 'white',
                                                borderRadius: '12px',
                                                fontWeight: 'bold',
                                                fontSize: '0.875rem',
                                                border: 'none',
                                                cursor: 'pointer',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                gap: '8px',
                                                boxShadow: '0 4px 6px -1px rgba(249, 115, 22, 0.2)',
                                                transition: 'all 0.2s'
                                            }}
                                            onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.95)'}
                                            onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                        >
                                            <CheckCircle size={18} />
                                            Terima
                                        </button>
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
