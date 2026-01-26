import { useState, useEffect } from 'react';
import { jobs as jobApi, applications } from '../services/api';
import { CheckCircle, MapPin, ChevronRight, Send } from 'lucide-react';
import RpIcon from './RpIcon';
import { formatRupiah } from '../utils/format';

interface ApplyModalProps {
    isOpen: boolean;
    jobId: number | null;
    onClose: () => void;
}

export default function ApplyModal({ isOpen, jobId, onClose }: ApplyModalProps) {
    const [job, setJob] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [step, setStep] = useState(1);
    const [success, setSuccess] = useState(false);
    const [formData, setFormData] = useState({
        message: ''
    });

    useEffect(() => {
        if (isOpen && jobId) {
            setLoading(true);
            setStep(1);
            setSuccess(false);
            setFormData({ message: '' });

            jobApi.getAll().then(res => {
                if (res.data.success) {
                    const found = res.data.data.find((j: any) => j.id === jobId);
                    found.title_trunc = found.title.length > 30 ? found.title.substring(0, 30) + '...' : found.title;
                    setJob(found);
                }
            }).finally(() => setLoading(false));
        }
    }, [isOpen, jobId]);

    if (!isOpen) return null;

    const handleSubmit = async () => {
        if (!job) return;

        setSubmitting(true);
        try {
            await applications.create(job.id, formData.message);
            setSuccess(true);
            setTimeout(() => {
                onClose();
            }, 2000);
        } catch (e: any) {
            alert(e.response?.data?.message || 'Gagal mengirim lamaran');
        } finally {
            setSubmitting(false);
        }
    };

    const wageFormatted = formatRupiah(job?.wage || 0);

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxHeight: '85vh' }}>
                {/* Drag Handle */}
                <div className="modal-handle" />

                {success ? (
                    /* Success State */
                    <div style={{ textAlign: 'center', padding: '32px 0' }} className="animate-scale-up">
                        <div style={{
                            width: '80px',
                            height: '80px',
                            background: 'linear-gradient(to bottom right, #4ade80, #10b981)',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            margin: '0 auto 16px',
                            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
                        }}>
                            <CheckCircle style={{ width: '40px', height: '40px', color: 'white' }} strokeWidth={3} />
                        </div>
                        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--gray-900)', marginBottom: '8px', margin: '0 0 8px 0' }}>Lamaran Terkirim! 🎉</h2>
                        <p style={{ color: 'var(--gray-500)', margin: 0 }}>Semoga sukses mendapatkan pekerjaan ini!</p>
                    </div>
                ) : loading ? (
                    /* Loading State */
                    <div style={{ padding: '48px 0' }}>
                        <div style={{
                            width: '64px',
                            height: '64px',
                            border: '4px solid var(--gray-200)',
                            borderTopColor: 'var(--primary)',
                            borderRadius: '50%',
                            margin: '0 auto'
                        }} className="animate-spin" />
                        <p style={{ textAlign: 'center', color: 'var(--gray-500)', marginTop: '16px', margin: '16px 0 0 0' }}>Memuat...</p>
                    </div>
                ) : job ? (
                    <>
                        {/* Progress Indicator */}
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '24px' }}>
                            <div style={{
                                width: '12px',
                                height: '12px',
                                borderRadius: '50%',
                                transition: 'all 0.2s',
                                backgroundColor: step >= 1 ? 'var(--primary)' : 'var(--gray-200)',
                                transform: step >= 1 ? 'scale(1.1)' : 'scale(1)'
                            }} />
                            <div style={{
                                width: '32px',
                                height: '4px',
                                borderRadius: '9999px',
                                transition: 'all 0.2s',
                                backgroundColor: step >= 2 ? 'var(--primary)' : 'var(--gray-200)'
                            }} />
                            <div style={{
                                width: '12px',
                                height: '12px',
                                borderRadius: '50%',
                                transition: 'all 0.2s',
                                backgroundColor: step >= 2 ? 'var(--primary)' : 'var(--gray-200)',
                                transform: step >= 2 ? 'scale(1.1)' : 'scale(1)'
                            }} />
                        </div>

                        {step === 1 ? (
                            /* Step 1: Job Preview */
                            <div className="animate-fade-in">
                                {/* Job Card Preview */}
                                <div style={{ backgroundColor: 'var(--gray-50)', borderRadius: '16px', padding: '20px', marginBottom: '24px' }}>
                                    <div style={{ marginBottom: '16px' }}>
                                        <h3 style={{ fontWeight: 'bold', fontSize: '1.25rem', color: 'var(--gray-900)', marginBottom: '4px', margin: '0 0 8px 0' }}>{job.title}</h3>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', color: 'var(--gray-500)' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                <MapPin style={{ width: '14px', height: '14px', color: 'var(--primary)' }} />
                                                <span>{job.location || 'Lokasi tidak tersedia'}</span>
                                            </div>
                                            {job.category && (
                                                <div style={{ padding: '2px 8px', backgroundColor: '#E5E7EB', borderRadius: '4px', fontSize: '0.75rem' }}>
                                                    {job.category}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <p style={{
                                        fontSize: '0.875rem',
                                        color: 'var(--gray-600)',
                                        lineHeight: 1.6,
                                        marginBottom: '20px',
                                        margin: '0 0 20px 0'
                                    }}>{job.description}</p>

                                    <div style={{
                                        paddingTop: '16px',
                                        borderTop: '1px solid var(--gray-200)',
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center'
                                    }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <RpIcon size={24} color="var(--primary)" />
                                            <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>{wageFormatted}</span>
                                            <span style={{ fontSize: '0.8125rem', color: 'var(--gray-500)', marginLeft: '4px' }}>/hari</span>
                                        </div>
                                        <span className="badge badge-primary">Tersedia</span>
                                    </div>
                                </div>

                                <div style={{ marginBottom: '24px' }}>
                                    <h4 style={{ fontSize: '0.875rem', fontWeight: 'bold', color: 'var(--gray-700)', marginBottom: '8px', margin: '0 0 8px 0' }}>Deskripsi Bisnis</h4>
                                    <div style={{ padding: '12px', background: 'white', border: '1px solid var(--gray-100)', borderRadius: '12px', fontSize: '0.8125rem', color: 'var(--gray-500)' }}>
                                        {job.company_desc || 'Perusahaan penyedia jasa tenaga kerja terpercaya.'}
                                    </div>
                                </div>

                                <button
                                    onClick={() => setStep(2)}
                                    className="btn-premium"
                                    style={{ width: '100%', padding: '14px 0', borderRadius: '16px' }}
                                >
                                    Lanjut ke Lamaran
                                    <ChevronRight style={{ width: '20px', height: '20px', marginLeft: '4px' }} />
                                </button>
                            </div>
                        ) : (
                            /* Step 2: Form */
                            <div className="animate-fade-in">
                                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--gray-900)', marginBottom: '4px', margin: '0 0 4px 0' }}>Kirim Lamaran</h3>
                                <p style={{ fontSize: '0.875rem', color: 'var(--gray-500)', marginBottom: '24px', margin: '0 0 24px 0' }}>Tuliskan pesan singkat untuk menarik perhatian pemberi kerja.</p>

                                <div style={{ marginBottom: '24px' }}>
                                    <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '600', color: 'var(--gray-700)', marginBottom: '8px' }}>
                                        Pesan (Opsional)
                                    </label>
                                    <textarea
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        className="input-field"
                                        placeholder="Contoh: Halo, saya tertarik dengan pekerjaan ini karena memiliki pengalaman di bidang serupa..."
                                        style={{ height: '120px', resize: 'none', padding: '16px' }}
                                    />
                                </div>

                                <div style={{ display: 'flex', gap: '12px' }}>
                                    <button
                                        onClick={() => setStep(1)}
                                        className="btn-secondary"
                                        style={{ flex: 1, padding: '14px 0', borderRadius: '16px' }}
                                    >
                                        Kembali
                                    </button>
                                    <button
                                        onClick={handleSubmit}
                                        disabled={submitting}
                                        className="btn-premium"
                                        style={{ flex: 2, padding: '14px 0', borderRadius: '16px' }}
                                    >
                                        {submitting ? 'Mengirim...' : 'Kirim Lamaran'}
                                        {!submitting && <Send style={{ width: '18px', height: '18px', marginLeft: '8px' }} />}
                                    </button>
                                </div>
                            </div>
                        )}
                    </>
                ) : null}
            </div>
        </div>
    );
}
