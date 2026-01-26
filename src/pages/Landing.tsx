import { Link } from 'react-router-dom';

export default function Landing() {
    return (
        <div style={{
            minHeight: '100vh',
            backgroundColor: 'white',
            display: 'flex',
            flexDirection: 'column',
            padding: '24px'
        }}>
            {/* Photo Section */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img
                    src="/image/landing-collage.png"
                    alt="JobCoUi Workers"
                    style={{
                        width: '100%',
                        maxWidth: '384px',
                        height: 'auto',
                        objectFit: 'contain',
                        borderRadius: '0.375rem'
                    }}
                    className="animate-fade-in"
                />
            </div>

            {/* Content Section - 24px gap from image */}
            <div style={{ marginTop: '12px' }}>
                {/* Title */}
                <h1 style={{
                    fontSize: '26px',
                    fontWeight: '800',
                    color: '#111827',
                    lineHeight: 1.25,
                    marginBottom: '16px',
                    margin: '0 0 16px 0'
                }}>
                    Temukan & Buat{' '}
                    <span style={{ color: '#FF6B35' }}>Lowongan Kerja</span>
                    {' '}untuk Buruh di{' '}
                    <span style={{ color: '#FF6B35' }}>Sekitar Anda!</span>
                </h1>

                {/* Description */}
                <p style={{
                    color: '#6B7280',
                    fontSize: '0.875rem',
                    lineHeight: 1.625,
                    marginBottom: '24px',
                    paddingBottom: '12px',
                    paddingTop: '12px',
                    margin: 0
                }}>
                    Mari bersama-sama membantu buruh yang membutuhkan pekerjaan. Platform ini memudahkan Anda mencari atau memposting lowongan yang relevan.
                </p>

                {/* Mulai Button */}
                <Link
                    to="/login"
                    style={{
                        display: 'block',
                        width: '100%',
                        background: 'linear-gradient(to right, #FF6B35, #FF8F5C)',
                        color: 'white',
                        fontWeight: 'bold',
                        padding: '16px 12px',
                        borderRadius: '9999px',
                        textAlign: 'center' as const,
                        fontSize: '1.125rem',
                        boxShadow: '0 8px 30px rgba(255,107,53,0.4)',
                        textDecoration: 'none',
                        marginBottom: '12px',
                        transition: 'all 0.2s'
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.boxShadow = '0 12px 40px rgba(255,107,53,0.5)';
                        e.currentTarget.style.transform = 'scale(1.02)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.boxShadow = '0 8px 30px rgba(255,107,53,0.4)';
                        e.currentTarget.style.transform = 'scale(1)';
                    }}
                    onMouseDown={(e) => (e.currentTarget.style.transform = 'scale(0.98)')}
                    onMouseUp={(e) => (e.currentTarget.style.transform = 'scale(1.02)')}
                >
                    Mulai
                </Link>

                {/* Sign Up Link */}
                <p style={{
                    textAlign: 'center',
                    color: '#6B7280',
                    fontSize: '0.875rem',
                    marginTop: '20px',
                    margin: '20px 0 0 0'
                }}>
                    Belum Punya Akun?{' '}
                    <Link
                        to="/register"
                        style={{
                            color: '#FF6B35',
                            fontWeight: 'bold',
                            textDecoration: 'none'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.textDecoration = 'underline'}
                        onMouseLeave={(e) => e.currentTarget.style.textDecoration = 'none'}
                    >
                        Sign Up
                    </Link>
                </p>
            </div>
        </div>
    );
}
