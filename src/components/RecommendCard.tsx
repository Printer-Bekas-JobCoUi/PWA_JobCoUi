import { Heart, MapPin, ArrowRight, Star } from 'lucide-react';
import { formatRupiah } from '../utils/format';

interface RecommendCardProps {
    job: any;
    onApply: (id: number) => void;
}

export default function RecommendCard({ job, onApply }: RecommendCardProps) {

    return (
        <div className="recommend-card group" style={{
            minWidth: '240px',
            padding: '24px',
            background: 'white',
            borderRadius: '24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Design Element: Top Right Circle Decor */}
            <div style={{
                position: 'absolute',
                top: '-20px',
                right: '-20px',
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: 'rgba(255, 107, 53, 0.05)',
            }} />

            <div>
                {/* Header Section */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                    <div style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '16px',
                        background: 'linear-gradient(135deg, #FF6B35, #FFB366)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontWeight: 'bold',
                        fontSize: '1.25rem',
                        boxShadow: '0 8px 16px rgba(255, 107, 53, 0.2)'
                    }}>
                        {job.title.charAt(0)}
                    </div>
                    <button
                        style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '12px',
                            backgroundColor: '#F9FAFB',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#D1D5DB',
                            border: 'none',
                            cursor: 'pointer',
                            transition: 'all 0.2s'
                        }}
                    >
                        <Heart style={{ width: '18px', height: '18px' }} />
                    </button>
                </div>

                {/* Title & Location */}
                <div style={{ marginBottom: '16px' }}>
                    <h3 style={{
                        fontWeight: 'bold',
                        fontSize: '1.125rem',
                        color: '#111827',
                        lineHeight: 1.4,
                        marginBottom: '6px',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        margin: '0 0 6px 0'
                    }}>
                        {job.title}
                    </h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#6B7280', fontSize: '0.8125rem' }}>
                        <MapPin style={{ width: '14px', height: '14px' }} />
                        <span>{job.location || 'Semarang'}</span>
                    </div>
                </div>

                {/* Badges/Tags */}
                <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
                    <div style={{ padding: '4px 10px', backgroundColor: '#F3F4F6', borderRadius: '8px', fontSize: '0.75rem', color: '#4B5563', fontWeight: '600' }}>
                        {job.category || 'Umum'}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', color: '#F59E0B', fontWeight: 'bold' }}>
                        <Star style={{ width: '14px', height: '14px', fill: 'currentColor' }} />
                        4.8
                    </div>
                </div>
            </div>

            {/* Bottom Row: Price & Action */}
            <div style={{ marginTop: 'auto' }}>
                <div style={{ marginBottom: '16px' }}>
                    <p style={{ fontSize: '0.75rem', color: '#9CA3AF', marginBottom: '2px', margin: '0 0 2px 0' }}>Upah Harian</p>
                    <p style={{ fontSize: '1.25rem', fontWeight: '800', color: '#FF6B35', margin: 0 }}>
                        {formatRupiah(job.wage)}
                    </p>
                </div>

                <button
                    onClick={() => onApply(job.id)}
                    className="btn-premium"
                    style={{ width: '100%', padding: '12px 0', borderRadius: '14px', fontSize: '0.875rem' }}
                >
                    Lamar Sekarang
                    <ArrowRight style={{ width: '16px', height: '16px', marginLeft: '6px' }} />
                </button>
            </div>
        </div>
    );
}
