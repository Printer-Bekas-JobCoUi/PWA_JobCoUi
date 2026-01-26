import { useEffect, useState } from 'react';
import Header from '../components/Header';
import { contracts as contractApi } from '../services/api';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { ArrowLeft, MapPin, Calendar, FileCheck, CheckCircle, Clock, Activity, Copy } from 'lucide-react';
import { formatRupiah } from '../utils/format';

interface ContractDetail {
    id: number;
    status: string;
    agreedWage: number;
    createdAt: string;
    job: {
        id: number;
        title: string;
        description: string;
        location: string;
        requirements: string[] | string;
    };
    employer: {
        id: number;
        name: string;
        email: string;
    };
    worker: {
        id: number;
        name: string;
    };
    ratings?: Array<{
        fromUserId: number;
        score: number;
        comment: string;
    }>;
    chainTxHash?: string;
}

const RpIcon = ({ size = 20, color = 'currentColor' }) => (
    <div style={{
        width: size,
        height: size,
        borderRadius: '50%',
        backgroundColor: color,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: size * 0.5,
        fontWeight: 'bold',
        color: 'white',
        flexShrink: 0
    }}>
        Rp
    </div>
);

export default function ContractDetailWorker() {
    const { id } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [contract, setContract] = useState<ContractDetail | null>(null);
    const [loading, setLoading] = useState(true);
    const [ratingScore, setRatingScore] = useState(5);
    const [ratingComment, setRatingComment] = useState("");
    const [submittingRating, setSubmittingRating] = useState(false);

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
            padding: '1.5rem',
            borderRadius: '1.5rem',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
            marginBottom: '1.5rem',
        },
        title: {
            fontSize: '1.5rem',
            fontWeight: '800' as const,
            color: '#111827',
            marginBottom: '0.5rem',
            margin: '0 0 0.5rem 0'
        },
        subtitle: {
            fontSize: '0.875rem',
            color: '#6B7280',
            marginBottom: '1.5rem',
            margin: '0 0 1.5rem 0'
        },
        sectionTitle: {
            fontSize: '1.125rem',
            fontWeight: '700' as const,
            color: '#374151',
            marginBottom: '1rem',
            marginTop: '1.5rem',
            margin: '1.5rem 0 1rem 0'
        },
        text: {
            color: '#4B5563',
            fontSize: '1rem',
            lineHeight: '1.625',
            margin: 0
        },
        infoGrid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '1rem',
            marginBottom: '1.5rem',
        },
        infoBox: {
            backgroundColor: '#F9FAFB',
            padding: '1rem',
            borderRadius: '1rem',
        },
        infoLabel: {
            fontSize: '0.75rem',
            color: '#6B7280',
            marginBottom: '0.25rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
        },
        infoValue: {
            fontSize: '1.125rem',
            fontWeight: '700' as const,
            color: '#111827',
        },
        statusBadge: (status: string) => {
            let bg = '#F3F4F6', text = '#374151';
            if (status === 'draft') { bg = '#FEF3C7'; text = '#92400E'; }
            if (status === 'active') { bg = '#DBEAFE'; text = '#1E40AF'; }
            if (status === 'funded') { bg = '#E0F2FE'; text = '#0369A1'; }
            if (status === 'completed') { bg = '#F3E8FF'; text = '#7E22CE'; }
            if (status === 'approved') { bg = '#DCFCE7'; text = '#166534'; }
            if (status === 'cancelled') { bg = '#FEE2E2'; text = '#B91C1C'; }

            return {
                padding: '0.5rem 1rem',
                borderRadius: '0.75rem',
                fontSize: '0.875rem',
                fontWeight: '700' as const,
                backgroundColor: bg,
                color: text,
                textTransform: 'uppercase' as const,
                display: 'inline-block',
                marginBottom: '1rem',
            };
        },
        actionButton: {
            width: '100%',
            padding: '1rem',
            backgroundColor: 'var(--primary)',
            color: '#ffffff',
            borderRadius: '1rem',
            fontWeight: '700' as const,
            fontSize: '1rem',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            boxShadow: '0 4px 6px -1px rgba(249, 115, 22, 0.3)',
            transition: 'transform 0.1s',
        }
    };

    useEffect(() => {
        if (id) fetchContract();
    }, [id]);

    const fetchContract = async () => {
        try {
            const res = await contractApi.getById(id!);
            if (res.data.success) {
                setContract(res.data.data);
            } else {
                alert("Kontrak tidak ditemukan");
                navigate('/contracts');
            }
        } catch (e) {
            console.error(e);
            alert("Gagal memuat kontrak");
        } finally {
            setLoading(false);
        }
    };

    const handleApprove = async () => {
        if (!confirm("Apakah Anda yakin menyetujui kontrak ini? Anda berkomitmen untuk menyelesaikan pekerjaan sesuai deskripsi.")) return;
        try {
            await contractApi.approve(id!);
            alert("Kontrak berhasil disetujui! Status sekarang AKTIF.");
            fetchContract();
        } catch (e: any) {
            console.error(e);
            const msg = e.response?.data?.message || "Gagal menyetujui kontrak";
            alert(`Gagal: ${msg}`);
        }
    };

    const handleStart = async () => {
        try {
            await contractApi.start(id!);
            alert("Pekerjaan dimulai! Selamat bekerja.");
            fetchContract();
        } catch (e: any) {
            console.error(e);
            alert("Gagal memulai pekerjaan");
        }
    };

    const handleComplete = async () => {
        if (!confirm("Konfirmasi bahwa Anda telah menyelesaikan semua tugas sesuai kontrak?")) return;
        try {
            await contractApi.complete(id!);
            alert("Pekerjaan berhasil diselesaikan! Menunggu pembayaran dari Employer.");
            fetchContract();
        } catch (e: any) {
            console.error(e);
            alert("Gagal menyelesaikan pekerjaan");
        }
    };

    const handleApprovePay = async () => {
        if (!confirm("Apakah Anda yakin menyetujui hasil kerja dan mencairkan dana ke Worker?")) return;
        try {
            await contractApi.approvePay(id!);
            alert("Pembayaran berhasil dicairkan! Kontrak selesai.");
            fetchContract();
        } catch (e: any) {
            console.error(e);
            alert("Gagal mencairkan pembayaran");
        }
    };

    const handleSubmitRating = async () => {
        if (!id) return;
        setSubmittingRating(true);
        try {
            await contractApi.rate(id, ratingScore, ratingComment);
            alert("Rating berhasil dikirim!");
            fetchContract();
        } catch (e: any) {
            console.error(e);
            alert("Gagal mengirim rating");
        } finally {
            setSubmittingRating(false);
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

    if (!contract) return <div>Data tidak tersedia</div>;

    const requirements = Array.isArray(contract.job.requirements)
        ? contract.job.requirements
        : (typeof contract.job.requirements === 'string' ? JSON.parse(contract.job.requirements || '[]') : []);

    return (
        <div style={styles.container}>
            <Header />

            <div style={styles.content}>
                <button onClick={() => navigate('/contracts')} style={styles.backButton}>
                    <ArrowLeft size={20} /> Kembali ke Daftar
                </button>

                <div style={styles.card}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                            <span style={styles.statusBadge(contract.status)}>{contract.status}</span>
                            <h1 style={styles.title}>{contract.job.title}</h1>
                            <div style={styles.subtitle}>
                                Pemberi Kerja: <span style={{ fontWeight: '700', color: '#374151' }}>{contract.employer.name}</span>
                            </div>
                        </div>
                    </div>

                    <div style={styles.infoGrid}>
                        <div style={styles.infoBox}>
                            <div style={styles.infoLabel}><RpIcon size={16} color="#9CA3AF" /> Upah Disepakati</div>
                            <div style={styles.infoValue}>{formatRupiah(contract.agreedWage)}</div>
                        </div>
                        <div style={styles.infoBox}>
                            <div style={styles.infoLabel}><MapPin size={14} /> Lokasi</div>
                            <div style={{ ...styles.infoValue, fontSize: '1rem' }}>{contract.job.location}</div>
                        </div>
                        <div style={styles.infoBox}>
                            <div style={styles.infoLabel}><Calendar size={14} /> Dibuat Tanggal</div>
                            <div style={{ ...styles.infoValue, fontSize: '1rem' }}>{new Date(contract.createdAt).toLocaleDateString('id-ID')}</div>
                        </div>
                        <div style={styles.infoBox}>
                            <div style={styles.infoLabel}><FileCheck size={14} /> Nomor Kontrak</div>
                            <div style={{ ...styles.infoValue, fontSize: '0.875rem' }}>#{contract.id}</div>
                        </div>
                    </div>

                    {contract.chainTxHash && (
                        <div style={{
                            marginBottom: '1.5rem',
                            padding: '1rem',
                            backgroundColor: '#EFF6FF',
                            borderRadius: '1rem',
                            border: '1px solid #DBEAFE'
                        }}>
                            <div style={styles.infoLabel}>
                                <FileCheck size={14} color="#3B82F6" />
                                <span style={{ color: '#1E40AF', fontWeight: 'bold' }}>Blockchain Proof</span>
                            </div>
                            <div style={{
                                marginTop: '0.5rem',
                                fontFamily: 'monospace',
                                fontSize: '0.75rem',
                                color: '#1E40AF',
                                wordBreak: 'break-all',
                                backgroundColor: 'rgba(255,255,255,0.5)',
                                padding: '0.5rem',
                                borderRadius: '0.5rem'
                            }}>
                                {contract.chainTxHash}
                            </div>
                            <div style={{ marginTop: '0.75rem', display: 'flex', gap: '0.75rem' }}>
                                <button
                                    onClick={() => navigator.clipboard.writeText(contract.chainTxHash!)}
                                    style={{
                                        padding: '0.5rem 1rem',
                                        backgroundColor: 'white',
                                        border: '1px solid #BFDBFE',
                                        borderRadius: '0.5rem',
                                        fontSize: '0.75rem',
                                        fontWeight: 'bold',
                                        color: '#2563EB',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem'
                                    }}
                                >
                                    <Copy size={14} /> Salin Hash
                                </button>
                                <a
                                    href={`https://sepolia.basescan.org/tx/${contract.chainTxHash}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        padding: '0.5rem 1rem',
                                        backgroundColor: '#2563EB',
                                        borderRadius: '0.5rem',
                                        fontSize: '0.75rem',
                                        fontWeight: 'bold',
                                        color: 'white',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        textDecoration: 'none'
                                    }}
                                >
                                    <Activity size={14} /> Lihat di Explorer
                                </a>
                            </div>
                        </div>
                    )}

                    <h3 style={styles.sectionTitle}>Deskripsi Pekerjaan</h3>
                    <p style={styles.text}>{contract.job.description}</p>

                    <h3 style={styles.sectionTitle}>Persyaratan</h3>
                    <ul style={{ ...styles.text, paddingLeft: '1.25rem', margin: 0, listStyleType: 'disc' }}>
                        {requirements.map((req: string, i: number) => (
                            <li key={i}>{req}</li>
                        ))}
                    </ul>

                    {contract.status === 'draft' && (
                        <div style={{ marginTop: '2rem' }}>
                            <button onClick={handleApprove} style={styles.actionButton}>
                                <CheckCircle size={20} />
                                Setujui Kontrak & Mulai
                            </button>
                        </div>
                    )}

                    {contract.status === 'active' && (
                        <div style={{ marginTop: '2rem' }}>
                            {user?.role === 'employer' && (
                                <button
                                    onClick={async () => {
                                        try {
                                            await contractApi.fund(id!);
                                            alert("Dana berhasil didepositkan ke Escrow!");
                                            fetchContract();
                                        } catch (e: any) {
                                            alert("Gagal deposit: " + (e.response?.data?.message || e.message));
                                        }
                                    }}
                                    style={{ ...styles.actionButton, backgroundColor: '#D97706' }}
                                >
                                    <RpIcon size={20} color="white" />
                                    Deposit Dana Sekarang
                                </button>
                            )}
                            {user?.role === 'worker' && (
                                <div style={{ textAlign: 'center', color: '#92400E', fontWeight: 'bold' }}>
                                    <Clock size={16} /> Menunggu Deposit Employer
                                </div>
                            )}
                        </div>
                    )}

                    {contract.status === 'funded' && (
                        <div style={{ marginTop: '2rem' }}>
                            {user?.role === 'worker' ? (
                                <button onClick={handleStart} style={{ ...styles.actionButton, backgroundColor: '#2563EB', boxShadow: '0 4px 6px -1px rgba(37, 99, 235, 0.3)' }}>
                                    <Activity size={20} />
                                    Mulai Pekerjaan
                                </button>
                            ) : (
                                <div style={{ textAlign: 'center', color: '#1E40AF', fontWeight: 'bold' }}>
                                    <CheckCircle size={16} /> Dana Tersedia. Menunggu Worker Mulai.
                                </div>
                            )}
                        </div>
                    )}

                    {contract.status === 'in_progress' && (
                        <div style={{ marginTop: '2rem' }}>
                            {user?.role === 'worker' ? (
                                <button onClick={handleComplete} style={{ ...styles.actionButton, backgroundColor: '#16A34A', boxShadow: '0 4px 6px -1px rgba(22, 163, 74, 0.3)' }}>
                                    <CheckCircle size={20} />
                                    Tandai Selesai
                                </button>
                            ) : (
                                <div style={{ textAlign: 'center', color: '#0369A1', fontWeight: 'bold' }}>
                                    <Activity size={16} /> Worker Sedang Bekerja...
                                </div>
                            )}
                        </div>
                    )}

                    {contract.status === 'completed' && (
                        <div style={{ marginTop: '2rem' }}>
                            {user?.role === 'employer' ? (
                                <button onClick={handleApprovePay} style={{ ...styles.actionButton, backgroundColor: '#7E22CE', boxShadow: '0 4px 6px -1px rgba(126, 34, 206, 0.3)' }}>
                                    <CheckCircle size={20} />
                                    Setujui & Bayar Sekarang
                                </button>
                            ) : (
                                <div style={{ textAlign: 'center', color: '#7E22CE', fontWeight: 'bold' }}>
                                    <Clock size={16} /> Menunggu Persetujuan Employer
                                </div>
                            )}
                        </div>
                    )}

                    {contract.status === 'approved' && (
                        <div style={{ marginTop: '2rem' }}>
                            {contract.ratings?.some(r => r.fromUserId === user?.id) ? (
                                <div style={{ padding: '1.5rem', backgroundColor: '#F3F4F6', borderRadius: '1rem', textAlign: 'center' }}>
                                    <h4 style={{ color: '#374151', fontWeight: 'bold', marginBottom: '0.5rem', margin: '0 0 0.5rem 0' }}>Rating Anda telah Terkirim</h4>
                                    <div style={{ display: 'flex', justifyContent: 'center', gap: '0.25rem', marginBottom: '0.5rem' }}>
                                        {[1, 2, 3, 4, 5].map(s => (
                                            <span key={s} style={{ color: s <= (contract.ratings?.find(r => r.fromUserId === user?.id)?.score || 0) ? '#FBBF24' : '#D1D5DB', fontSize: '1.5rem' }}>★</span>
                                        ))}
                                    </div>
                                    <p style={{ fontSize: '0.875rem', color: '#6B7280', fontStyle: 'italic', margin: 0 }}>
                                        "{contract.ratings?.find(r => r.fromUserId === user?.id)?.comment}"
                                    </p>
                                </div>
                            ) : (
                                <div style={{ padding: '1.5rem', backgroundColor: '#F3E8FF', borderRadius: '1rem', border: '1px solid #D8B4FE' }}>
                                    <h4 style={{ color: '#7E22CE', fontWeight: 'bold', marginBottom: '1rem', textAlign: 'center', margin: '0 0 1rem 0' }}>
                                        {user?.role === 'employer' ? 'Rate Worker' : 'Rate Employer'}
                                    </h4>

                                    <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                                        {[1, 2, 3, 4, 5].map(s => (
                                            <button
                                                key={s}
                                                onClick={() => setRatingScore(s)}
                                                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: s <= ratingScore ? '#FBBF24' : '#D1D5DB', fontSize: '2.5rem' }}
                                            >
                                                ★
                                            </button>
                                        ))}
                                    </div>

                                    <textarea
                                        value={ratingComment}
                                        onChange={(e) => setRatingComment(e.target.value)}
                                        placeholder="Berikan ulasan Anda..."
                                        style={{ width: '100%', padding: '0.75rem', borderRadius: '0.75rem', border: '1px solid #E5E7EB', fontSize: '0.875rem', marginBottom: '1rem', minHeight: '80px', fontFamily: 'inherit', boxSizing: 'border-box' }}
                                    />

                                    <button
                                        onClick={handleSubmitRating}
                                        disabled={submittingRating}
                                        style={{ ...styles.actionButton, backgroundColor: '#7E22CE', boxShadow: '0 4px 6px -1px rgba(126, 34, 206, 0.3)' }}
                                    >
                                        {submittingRating ? 'Mengirim...' : 'Kirim Rating'}
                                    </button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
