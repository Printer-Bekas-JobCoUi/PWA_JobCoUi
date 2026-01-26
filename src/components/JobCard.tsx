import { MapPin, Send } from 'lucide-react';
import { formatRupiah } from '../utils/format';

interface JobProps {
    job: any;
    onApply: (id: number) => void;
}

const getJobType = (title: string) => {
    const t = title.toLowerCase();
    if (t.includes('paruh') || t.includes('part')) return { label: 'Part-time', color: 'badge-accent' };
    if (t.includes('harian')) return { label: 'Harian', color: 'badge-warning' };
    return { label: 'Full-time', color: 'badge-primary' };
}

export default function JobCard({ job, onApply }: JobProps) {
    const jobType = getJobType(job.title);

    return (
        <div className="job-card stagger-item">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {/* Header Row: Badge & Date */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span className={`badge ${jobType.color}`}>
                        {jobType.label}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: '#9CA3AF' }}>
                        {new Date(job.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                    </span>
                </div>

                {/* Title */}
                <h3 style={{
                    fontWeight: 'bold',
                    fontSize: '1.125rem',
                    color: '#111827',
                    marginBottom: '4px',
                    margin: '0 0 4px 0'
                }}>
                    {job.title}
                </h3>

                {/* Description */}
                <p style={{
                    fontSize: '0.875rem',
                    color: '#6B7280',
                    lineHeight: 1.625,
                    marginBottom: '12px',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    margin: '0 0 12px 0'
                }}>
                    {job.description || 'Tidak ada deskripsi'}
                </p>

                {/* Meta Row: Location & Category */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    fontSize: '0.8125rem',
                    color: '#6B7280',
                    marginBottom: '16px'
                }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <MapPin style={{ width: '14px', height: '14px', color: '#FF6B35' }} />
                        <span>{job.location || 'Lokasi tidak tersedia'}</span>
                    </div>
                    {job.category && (
                        <div style={{
                            padding: '2px 8px',
                            backgroundColor: '#F3F4F6',
                            borderRadius: '6px',
                            fontSize: '0.75rem'
                        }}>
                            {job.category}
                        </div>
                    )}
                </div>
            </div>

            {/* Bottom Section */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingTop: '16px',
                borderTop: '1px solid #F3F4F6'
            }}>
                {/* Price */}
                <div>
                    <span style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#FF6B35' }}>
                        {formatRupiah(job.wage)}
                    </span>
                    <span style={{ fontSize: '0.8125rem', color: '#9CA3AF', marginLeft: '4px' }}>/hari</span>
                </div>

                {/* Apply Button */}
                <button
                    onClick={() => onApply(job.id)}
                    className="btn-premium"
                    style={{ padding: '10px 24px', fontSize: '0.875rem' }}
                >
                    <Send style={{ width: '16px', height: '16px' }} />
                    Lamar Sekarang
                </button>
            </div>
        </div>
    );
}
