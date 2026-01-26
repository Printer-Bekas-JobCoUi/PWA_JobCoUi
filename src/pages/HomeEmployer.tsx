import { useEffect, useState } from 'react';
import Header from '../components/Header';
import { jobs as jobApi } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { Plus, Edit2, Trash2, XCircle, CheckCircle, Power, MapPin, Briefcase } from 'lucide-react';
import RpIcon from '../components/RpIcon';
import { useNavigate } from 'react-router-dom';
import { formatRupiah } from '../utils/format';

interface Job {
    id: number;
    title: string;
    description: string;
    wage: number;
    location: string;
    requirements: string[];
    status: 'open' | 'closed' | 'cancelled' | 'draft' | 'in_contract' | 'completed';
    createdAt: string;
}

export default function HomeEmployer() {
    const { } = useAuth();
    const navigate = useNavigate();
    const [jobs, setJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingJob, setEditingJob] = useState<Job | null>(null);

    // Form State
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        wage: '',
        location: '',
        requirements: ''
    });

    const styles = {
        container: {
            minHeight: '100vh',
            backgroundColor: 'var(--gray-50)',
            paddingBottom: '6rem',
        },
        content: {
            padding: '1.5rem 1.5rem 1.5rem',
        },
        header: {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '2rem',
        },
        title: {
            fontSize: '1.5rem',
            fontWeight: '700',
            color: '#111827',
            marginBottom: '0.25rem',
        },
        subtitle: {
            fontSize: '0.875rem',
            color: '#6B7280',
        },
        createButton: {
            backgroundColor: 'var(--primary)',
            color: '#ffffff',
            padding: '0.75rem 1rem',
            borderRadius: '0.75rem',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            boxShadow: '0 10px 15px -3px rgba(251, 146, 60, 0.2)',
            border: 'none',
            cursor: 'pointer',
            transition: 'all 0.2s',
        },
        emptyState: {
            textAlign: 'center' as const,
            padding: '3rem 1rem',
            backgroundColor: '#ffffff',
            borderRadius: '1.5rem',
            border: '1px solid #F3F4F6',
            boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        },
        emptyIconWrapper: {
            width: '4rem',
            height: '4rem',
            backgroundColor: '#FFF7ED',
            borderRadius: '9999px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1rem',
        },
        emptyTitle: {
            fontSize: '1.125rem',
            fontWeight: '700',
            color: '#111827',
            marginBottom: '0.5rem',
        },
        emptyText: {
            color: '#6B7280',
            marginBottom: '1.5rem',
            maxWidth: '20rem',
            marginLeft: 'auto',
            marginRight: 'auto',
        },
        jobCard: {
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
            marginBottom: '0.75rem',
        },
        statusBadge: (status: string) => {
            let bg = '#F3F4F6', text = '#4B5563', border = '#E5E7EB';
            if (status === 'open') { bg = '#DCFCE7'; text = '#15803D'; border = '#BBF7D0'; }
            else if (status === 'closed') { bg = '#F3F4F6'; text = '#374151'; border = '#E5E7EB'; }
            else if (status === 'cancelled') { bg = '#FEE2E2'; text = '#B91C1C'; border = '#FECACA'; }
            else if (status === 'in_contract') { bg = '#DBEAFE'; text = '#1D4ED8'; border = '#BFDBFE'; }

            return {
                padding: '0.25rem 0.75rem',
                borderRadius: '0.5rem',
                fontSize: '0.75rem',
                fontWeight: '700',
                border: `1px solid ${border}`,
                backgroundColor: bg,
                color: text,
                textTransform: 'uppercase' as const,
                letterSpacing: '0.05em',
            };
        },
        actionButton: {
            padding: '0.5rem',
            borderRadius: '0.5rem',
            color: '#6B7280',
            backgroundColor: 'transparent',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
        },
        jobTitle: {
            fontSize: '1.125rem',
            fontWeight: '700',
            color: '#111827',
            marginBottom: '0.5rem',
        },
        jobMeta: {
            display: 'flex',
            flexWrap: 'wrap' as const,
            gap: '1rem',
            fontSize: '0.875rem',
            color: '#4B5563',
            marginBottom: '1rem',
        },
        metaItem: {
            display: 'flex',
            alignItems: 'center',
            gap: '0.375rem',
        },
        buttonGroup: {
            display: 'flex',
            gap: '0.5rem',
            borderTop: '1px solid #F3F4F6',
            paddingTop: '1rem',
        },
        secondaryButton: (colorTheme: 'gray' | 'green' | 'red') => {
            let bg = '#F9FAFB', text = '#374151';
            if (colorTheme === 'green') { bg = '#F0FDF4'; text = '#15803D'; }
            if (colorTheme === 'red') { bg = '#FEF2F2'; text = '#B91C1C'; }

            return {
                flex: 1,
                padding: '0.625rem',
                backgroundColor: bg,
                color: text,
                borderRadius: '0.75rem',
                fontWeight: '600',
                fontSize: '0.875rem',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
            };
        },
        modalOverlay: {
            position: 'fixed' as const,
            inset: 0,
            zIndex: 2000,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
        },
        modalContent: {
            backgroundColor: '#ffffff',
            borderRadius: '2rem 2rem 0 0',
            width: '100%',
            maxWidth: 'var(--container-max)',
            maxHeight: '90vh',
            overflowY: 'auto' as const,
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
        },
        modalHeader: {
            position: 'sticky' as const,
            top: 0,
            backgroundColor: '#ffffff',
            padding: '1rem 1.5rem',
            borderBottom: '1px solid #F3F4F6',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            zIndex: 10,
        },
        modalTitle: {
            fontSize: '1.125rem',
            fontWeight: '700',
            color: '#111827',
        },
        closeButton: {
            padding: '0.5rem',
            backgroundColor: '#F3F4F6',
            borderRadius: '9999px',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
        },
        form: {
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column' as const,
            gap: '1rem',
        },
        label: {
            display: 'block',
            fontSize: '0.875rem',
            fontWeight: '700',
            color: '#374151',
            marginBottom: '0.5rem',
        },
        input: {
            width: '100%',
            padding: '0.75rem 1rem',
            borderRadius: '0.75rem',
            backgroundColor: '#F9FAFB',
            border: '1px solid #E5E7EB',
            outline: 'none',
            fontSize: '1rem',
        },
        textarea: {
            width: '100%',
            padding: '0.75rem 1rem',
            borderRadius: '0.75rem',
            backgroundColor: '#F9FAFB',
            border: '1px solid #E5E7EB',
            outline: 'none',
            fontSize: '1rem',
            minHeight: '6rem',
            resize: 'none' as const,
        },
        modalFooter: {
            padding: '1rem 1.5rem calc(1.5rem + env(safe-area-inset-bottom, 20px))',
            borderTop: '1px solid #F3F4F6',
            backgroundColor: '#ffffff',
            position: 'sticky' as const,
            bottom: 0,
            zIndex: 10,
        },
        submitButton: {
            width: '100%',
            backgroundColor: 'var(--primary)',
            color: '#ffffff',
            fontWeight: '700',
            padding: '1rem',
            borderRadius: '0.75rem',
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 10px 15px -3px rgba(251, 146, 60, 0.2)',
        }
    };

    useEffect(() => {
        fetchMyJobs();
    }, []);

    const fetchMyJobs = async () => {
        try {
            const res = await jobApi.getMyJobs();
            if (res.data.success) {
                setJobs(res.data.data);
            }
        } catch (e) {
            console.error("Failed to fetch jobs", e);
        } finally {
            setLoading(false);
        }
    };

    const handleOpenModal = (job?: Job) => {
        if (job) {
            setEditingJob(job);
            setFormData({
                title: job.title,
                description: job.description,
                wage: job.wage.toString(),
                location: job.location,
                requirements: Array.isArray(job.requirements) ? job.requirements.join('\n') : (typeof job.requirements === 'string' ? JSON.parse(job.requirements).join('\n') : '')
            });
        } else {
            setEditingJob(null);
            setFormData({
                title: '',
                description: '',
                wage: '',
                location: '',
                requirements: ''
            });
        }
        setShowModal(true);
    };

    const handleSubmit = async () => {
        try {
            const payload = {
                ...formData,
                wage: Number(formData.wage),
                requirements: formData.requirements.split('\n').filter(r => r.trim() !== '')
            };

            if (editingJob) {
                await jobApi.update(editingJob.id, payload);
            } else {
                await jobApi.create(payload);
            }
            setShowModal(false);
            fetchMyJobs();
        } catch (e: any) {
            console.error("Failed to save job", e);
            const errorMessage = e.response?.data?.message || e.message || "Gagal menyimpan lowongan";
            alert(`Error: ${errorMessage}`);
        }
    };

    const handleAction = async (action: 'publish' | 'close' | 'cancel' | 'delete', id: number) => {
        if (!confirm(`Apakah Anda yakin ingin melakukan aksi ini?`)) return;
        try {
            if (action === 'publish') await jobApi.publish(id);
            if (action === 'close') await jobApi.close(id);
            if (action === 'cancel') await jobApi.cancel(id);
            if (action === 'delete') await jobApi.delete(id);
            fetchMyJobs();
        } catch (e: any) {
            console.error("Failed to perform action", e);
            const errorMessage = e.response?.data?.message || e.message || "Gagal melakukan aksi";
            alert(`Error: ${errorMessage}`);
        }
    };

    return (
        <div style={styles.container}>
            <Header />

            <div style={styles.content}>
                <div style={styles.header}>
                    <div>
                        <h1 style={styles.title}>Lowongan Saya</h1>
                        <p style={styles.subtitle}>Kelola daftar pekerjaan yang Anda posting</p>
                    </div>
                    <button onClick={() => handleOpenModal()} style={styles.createButton}>
                        <Plus size={20} />
                        Buat Baru
                    </button>
                </div>

                {loading ? (
                    <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem 0' }}>
                        <div style={{
                            width: '2rem',
                            height: '2rem',
                            border: '4px solid var(--primary)',
                            borderTopColor: 'transparent',
                            borderRadius: '50%',
                            animation: 'spin 1s linear infinite'
                        }}></div>
                    </div>
                ) : jobs.length === 0 ? (
                    <div style={styles.emptyState}>
                        <div style={styles.emptyIconWrapper}>
                            <Briefcase size={32} style={{ color: 'var(--primary)', width: '32px', height: '32px' }} />
                        </div>
                        <h3 style={styles.emptyTitle}>Belum Ada Lowongan</h3>
                        <p style={styles.emptyText}>Mulai posting pekerjaan untuk menemukan talenta terbaik.</p>
                        <button onClick={() => handleOpenModal()} style={{ ...styles.createButton, margin: '0 auto', padding: '0.75rem 1.5rem' }}>
                            Buat Lowongan Sekarang
                        </button>
                    </div>
                ) : (
                    <div>
                        {jobs.map((job) => (
                            <div
                                key={job.id}
                                onClick={() => navigate(`/jobs/${job.id}/detail`)}
                                style={styles.jobCard}
                            >
                                <div style={styles.cardHeader}>
                                    <div style={styles.statusBadge(job.status)}>
                                        {job.status.replace('_', ' ')}
                                    </div>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleOpenModal(job);
                                            }}
                                            style={styles.actionButton}
                                        >
                                            <Edit2 size={18} />
                                        </button>
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleAction('delete', job.id);
                                            }}
                                            style={{ ...styles.actionButton, color: '#EF4444' }}
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>

                                <h3 style={styles.jobTitle}>{job.title}</h3>

                                <div style={styles.jobMeta}>
                                    <div style={styles.metaItem}>
                                        <MapPin size={16} style={{ color: '#9CA3AF' }} />
                                        {job.location}
                                    </div>
                                    <div style={styles.metaItem}>
                                        <RpIcon size={16} color="#9CA3AF" />
                                        {formatRupiah(job.wage)}
                                    </div>
                                </div>

                                <div style={styles.buttonGroup}>
                                    {job.status === 'open' && (
                                        <button onClick={(e) => { e.stopPropagation(); handleAction('close', job.id); }} style={styles.secondaryButton('gray')}>
                                            <XCircle size={16} />
                                            Tutup
                                        </button>
                                    )}
                                    {job.status === 'closed' && (
                                        <button onClick={(e) => { e.stopPropagation(); handleAction('publish', job.id); }} style={styles.secondaryButton('green')}>
                                            <CheckCircle size={16} />
                                            Publish
                                        </button>
                                    )}
                                    {['open', 'closed'].includes(job.status) && (
                                        <button onClick={(e) => { e.stopPropagation(); handleAction('cancel', job.id); }} style={styles.secondaryButton('red')}>
                                            <Power size={16} />
                                            Batalkan
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Modal */}
            {showModal && (
                <div style={styles.modalOverlay}>
                    <div style={styles.modalContent}>
                        <div style={styles.modalHeader}>
                            <h3 style={styles.modalTitle}>
                                {editingJob ? 'Edit Lowongan' : 'Buat Lowongan Baru'}
                            </h3>
                            <button onClick={() => setShowModal(false)} style={styles.closeButton}>
                                <XCircle size={20} style={{ color: '#6B7280' }} />
                            </button>
                        </div>

                        <div style={styles.form}>
                            <div>
                                <label style={styles.label}>Judul Pekerjaan</label>
                                <input
                                    type="text"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    style={styles.input}
                                    placeholder="Contoh: Tukang Cat"
                                />
                            </div>

                            <div>
                                <label style={styles.label}>Deskripsi</label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    style={styles.textarea}
                                    placeholder="Jelaskan detail pekerjaan..."
                                />
                            </div>

                            <div>
                                <label style={styles.label}>Gaji (Rp)</label>
                                <input
                                    type="number"
                                    value={formData.wage}
                                    onChange={(e) => setFormData({ ...formData, wage: e.target.value })}
                                    style={styles.input}
                                    placeholder="Contoh: 150000"
                                />
                            </div>

                            <div>
                                <label style={styles.label}>Lokasi</label>
                                <input
                                    type="text"
                                    value={formData.location}
                                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                    style={styles.input}
                                    placeholder="Contoh: Jakarta Selatan"
                                />
                            </div>

                            <div>
                                <label style={styles.label}>Persyaratan</label>
                                <textarea
                                    value={formData.requirements}
                                    onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                                    style={styles.textarea}
                                    placeholder="List persyaratan (pisahkan dengan enter)..."
                                />
                                <p style={{ fontSize: '0.75rem', color: '#6B7280', marginTop: '0.25rem' }}>Pisahkan setiap poin persyaratan dengan baris baru (Enter)</p>
                            </div>
                        </div>

                        <div style={styles.modalFooter}>
                            <button
                                onClick={handleSubmit}
                                style={styles.submitButton}
                            >
                                {editingJob ? 'Simpan Perubahan' : 'Posting Lowongan'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
