import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, ChevronLeft } from 'lucide-react';

const onboardingSlides = [
    {
        id: 1,
        image: '/image/mockup-map-hand.png',
        title: 'Temukan',
        highlight: 'Lowongan Kerja Terdekat',
        titleEnd: 'dengan',
        highlight2: 'Peta Interaktif',
        description: 'Tidak perlu lagi melamar pekerjaan yang tidak sesuai. Cukup input keahlian Anda, dan AI kami yang akan otomatis mencarikan lowongan yang 100% membutuhkan keterampilan Anda.'
    },
    {
        id: 2,
        image: '/image/mockup-list-phone.png',
        title: 'Jelajahi Peluang Berdasarkan',
        highlight: 'Kategori',
        titleEnd: 'dan',
        highlight2: 'Keahlian Anda',
        description: 'Kami menampilkan lowongan terbaru dan paling sesuai dengan latar belakang keterampilan Anda. Mulai dari pekerjaan borongan hingga posisi tetap.'
    }
];

export default function Onboarding() {
    const navigate = useNavigate();
    const [showSplash, setShowSplash] = useState(true);
    const [currentSlide, setCurrentSlide] = useState(0);

    // Auto-hide splash after 2 seconds
    useEffect(() => {
        const timer = setTimeout(() => {
            setShowSplash(false);
        }, 2000);
        return () => clearTimeout(timer);
    }, []);

    const handleNext = () => {
        if (currentSlide < onboardingSlides.length - 1) {
            setCurrentSlide(currentSlide + 1);
        } else {
            navigate('/landing');
        }
    };

    const handleBack = () => {
        if (currentSlide > 0) {
            setCurrentSlide(currentSlide - 1);
        }
    };

    const handleSkip = () => {
        navigate('/landing');
    };

    // Splash Screen
    if (showSplash) {
        return (
            <div style={{
                minHeight: '100vh',
                background: 'linear-gradient(to bottom right, #FF6B35, #FF8F5C, #ffffff)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '24px'
            }}>
                <div className="animate-fade-in" style={{ backgroundColor: 'white', borderRadius: '16px', padding: '24px' }}>
                    <img
                        src="/logo.png"
                        alt="JobCoUi"
                        style={{ width: '128px', height: '128px', marginBottom: '16px' }}
                    />
                </div>
                <h1 style={{ fontSize: '36px', fontWeight: 900, color: 'white', textAlign: 'center', paddingTop: '12px', margin: 0 }}>JobCoUi</h1>
            </div>
        );
    }

    const slide = onboardingSlides[currentSlide];

    return (
        <div style={{ minHeight: '100vh', backgroundColor: 'white', display: 'flex', flexDirection: 'column', padding: '24px' }}>
            {/* Skip Button - Top Right */}
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button
                    onClick={handleSkip}
                    style={{ color: '#FF6B35', fontWeight: 600, fontSize: '0.875rem', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                    Skip
                </button>
            </div>

            {/* Phone Mockup */}
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px 0' }}>
                <div className="animate-slide-up" style={{ width: '100%', maxWidth: '300px' }}>
                    <img
                        src={slide.image}
                        alt={`Slide ${slide.id}`}
                        style={{ width: '100%', height: 'auto' }}
                    />
                </div>
            </div>

            {/* Content Section */}
            <div style={{ paddingBottom: '12px' }}>
                {/* Title */}
                <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#111827', textAlign: 'center', marginBottom: '16px', lineHeight: 1.5 }}>
                    {slide.title}{' '}
                    <span style={{ color: '#FF6B35' }}>{slide.highlight}</span>
                    {slide.titleEnd && (
                        <>
                            {' '}{slide.titleEnd}{' '}
                            <span style={{ color: '#FF6B35' }}>{slide.highlight2}</span>
                        </>
                    )}
                </h2>

                {/* Description */}
                <p style={{ color: '#6B7280', fontSize: '0.875rem', textAlign: 'center', lineHeight: 1.6, marginBottom: '40px', paddingBottom: '12px' }}>
                    {slide.description}
                </p>

                {/* Navigation */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    {/* Back Button */}
                    {currentSlide > 0 ? (
                        <button
                            onClick={handleBack}
                            style={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '50%',
                                border: '2px solid #D1D5DB',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: '#9CA3AF',
                                backgroundColor: 'transparent',
                                cursor: 'pointer',
                                transition: 'all 0.2s'
                            }}
                        >
                            <ChevronLeft style={{ width: '24px', height: '24px' }} />
                        </button>
                    ) : (
                        <div style={{ width: '48px' }} />
                    )}

                    {/* Dots */}
                    <div style={{ display: 'flex', gap: '8px' }}>
                        {onboardingSlides.map((_, index) => (
                            <div
                                key={index}
                                style={{
                                    height: '8px',
                                    borderRadius: '9999px',
                                    transition: 'all 0.3s',
                                    width: index === currentSlide ? '24px' : '8px',
                                    backgroundColor: index === currentSlide ? '#FF6B35' : '#D1D5DB'
                                }}
                            />
                        ))}
                    </div>

                    {/* Next Button */}
                    <button
                        onClick={handleNext}
                        style={{
                            width: '48px',
                            height: '48px',
                            borderRadius: '50%',
                            backgroundColor: '#FF6B35',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            border: 'none',
                            cursor: 'pointer',
                            boxShadow: '0 10px 15px -3px rgba(249, 107, 53, 0.4)',
                            transition: 'background-color 0.2s'
                        }}
                    >
                        <ChevronRight style={{ width: '24px', height: '24px' }} />
                    </button>
                </div>
            </div>
        </div>
    );
}
