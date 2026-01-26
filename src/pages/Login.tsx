import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Mail, Lock, Eye, EyeOff, Loader2, ArrowLeft } from 'lucide-react';

export default function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        const { auth } = await import('../services/api');
        try {
            const res = await auth.login(email, password);
            if (res.token) {
                login(res.token, res.user);
                navigate('/home');
            } else if (res.success && res.data && res.data.token) {
                login(res.data.token, res.data.user);
                navigate('/home');
            }
        } catch (e: any) {
            setError(e.response?.data?.message || 'Login gagal. Periksa email dan password Anda.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            backgroundColor: 'white',
            display: 'flex',
            flexDirection: 'column'
        }}>
            {/* Header with Back Button */}
            <div style={{ padding: '24px 24px' }}>
                <button
                    onClick={() => navigate('/landing')}
                    style={{
                        width: '40px',
                        height: '40px',
                        backgroundColor: '#f3f4f6',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#4b5563',
                        border: 'none',
                        cursor: 'pointer',
                        transition: 'background-color 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e5e7eb'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#f3f4f6'}
                >
                    <ArrowLeft style={{ width: '20px', height: '20px' }} />
                </button>
            </div>

            {/* Content */}
            <div style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                padding: '0 24px'
            }}>
                {/* Logo & Title */}
                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <div style={{
                        width: '96px',
                        height: '96px',
                        background: 'linear-gradient(to bottom right, #FF6B35, #FFB366)',
                        borderRadius: '24px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                        margin: '0 auto 24px'
                    }}>
                        <img
                            src="/logo.png"
                            alt="JobCoUi"
                            style={{ width: '64px', height: '64px', objectFit: 'contain' }}
                        />
                    </div>
                    <h1 style={{
                        fontSize: '30px',
                        fontWeight: '800',
                        color: '#111827',
                        marginBottom: '12px',
                        margin: '0 0 12px 0'
                    }}>
                        Selamat Datang!
                    </h1>
                    <p style={{
                        color: '#6b7280',
                        fontSize: '16px',
                        margin: 0
                    }}>
                        Masuk untuk melanjutkan ke JobCoUi
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column'
                }}>
                    {/* Error Message */}
                    {error && (
                        <div style={{
                            backgroundColor: '#fef2f2',
                            border: '1px solid #fecaca',
                            color: '#dc2626',
                            padding: '12px 16px',
                            borderRadius: '16px',
                            fontSize: '14px',
                            marginBottom: '16px'
                        }}>
                            {error}
                        </div>
                    )}

                    {/* Email Input */}
                    <div style={{ marginBottom: '16px' }}>
                        <label style={{
                            display: 'block',
                            fontSize: '14px',
                            fontWeight: '600',
                            color: '#374151',
                            marginBottom: '8px',
                            paddingLeft: '4px'
                        }}>
                            Email
                        </label>
                        <div style={{ position: 'relative' }}>
                            <Mail style={{
                                position: 'absolute',
                                left: '16px',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                width: '20px',
                                height: '20px',
                                color: '#9ca3af'
                            }} />
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="nama@email.com"
                                required
                                style={{
                                    width: '100%',
                                    paddingLeft: '48px',
                                    paddingRight: '16px',
                                    paddingTop: '16px',
                                    paddingBottom: '16px',
                                    border: '1px solid #e5e7eb',
                                    borderRadius: '16px',
                                    outline: 'none',
                                    transition: 'all 0.2s',
                                    color: '#111827',
                                    backgroundColor: '#f9fafb',
                                    fontSize: '16px',
                                    boxSizing: 'border-box'
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = '#FF6B35';
                                    e.target.style.boxShadow = '0 0 0 3px rgba(255, 107, 53, 0.2)';
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = '#e5e7eb';
                                    e.target.style.boxShadow = 'none';
                                }}
                            />
                        </div>
                    </div>

                    {/* Password Input */}
                    <div style={{ marginBottom: '8px' }}>
                        <label style={{
                            display: 'block',
                            fontSize: '14px',
                            fontWeight: '600',
                            color: '#374151',
                            marginBottom: '8px',
                            paddingLeft: '4px'
                        }}>
                            Password
                        </label>
                        <div style={{ position: 'relative' }}>
                            <Lock style={{
                                position: 'absolute',
                                left: '16px',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                width: '20px',
                                height: '20px',
                                color: '#9ca3af'
                            }} />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Masukkan password"
                                required
                                style={{
                                    width: '100%',
                                    paddingLeft: '48px',
                                    paddingRight: '48px',
                                    paddingTop: '16px',
                                    paddingBottom: '16px',
                                    border: '1px solid #e5e7eb',
                                    borderRadius: '16px',
                                    outline: 'none',
                                    transition: 'all 0.2s',
                                    color: '#111827',
                                    backgroundColor: '#f9fafb',
                                    fontSize: '16px',
                                    boxSizing: 'border-box'
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = '#FF6B35';
                                    e.target.style.boxShadow = '0 0 0 3px rgba(255, 107, 53, 0.2)';
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = '#e5e7eb';
                                    e.target.style.boxShadow = 'none';
                                }}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                style={{
                                    position: 'absolute',
                                    right: '16px',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    color: '#9ca3af',
                                    background: 'none',
                                    border: 'none',
                                    cursor: 'pointer',
                                    padding: 0
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.color = '#4b5563'}
                                onMouseLeave={(e) => e.currentTarget.style.color = '#9ca3af'}
                            >
                                {showPassword ? <EyeOff style={{ width: '20px', height: '20px' }} /> : <Eye style={{ width: '20px', height: '20px' }} />}
                            </button>
                        </div>
                    </div>

                    {/* Forgot Password Link */}
                    <div style={{ textAlign: 'right', marginBottom: '24px' }}>
                        <Link
                            to="/forgot-password"
                            style={{
                                fontSize: '14px',
                                color: '#FF6B35',
                                fontWeight: '600',
                                textDecoration: 'none'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.color = '#FF8F5C'}
                            onMouseLeave={(e) => e.currentTarget.style.color = '#FF6B35'}
                        >
                            Lupa Password?
                        </Link>
                    </div>

                    {/* Spacer */}
                    <div style={{ flex: 1 }} />

                    {/* Submit Button */}
                    <div style={{ paddingBottom: '16px' }}>
                        <button
                            type="submit"
                            disabled={loading}
                            style={{
                                width: '100%',
                                background: 'linear-gradient(to right, #FF6B35, #FF8F5C)',
                                color: 'white',
                                fontWeight: '700',
                                padding: '16px 24px',
                                borderRadius: '9999px',
                                boxShadow: '0 8px 30px rgba(255, 107, 53, 0.4)',
                                border: 'none',
                                cursor: loading ? 'not-allowed' : 'pointer',
                                opacity: loading ? 0.5 : 1,
                                transition: 'all 0.2s',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '8px',
                                fontSize: '18px'
                            }}
                            onMouseEnter={(e) => {
                                if (!loading) {
                                    e.currentTarget.style.boxShadow = '0 12px 40px rgba(255, 107, 53, 0.5)';
                                    e.currentTarget.style.transform = 'scale(1.02)';
                                }
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.boxShadow = '0 8px 30px rgba(255, 107, 53, 0.4)';
                                e.currentTarget.style.transform = 'scale(1)';
                            }}
                            onMouseDown={(e) => !loading && (e.currentTarget.style.transform = 'scale(0.98)')}
                            onMouseUp={(e) => !loading && (e.currentTarget.style.transform = 'scale(1.02)')}
                        >
                            {loading ? (
                                <>
                                    <Loader2 style={{ width: '20px', height: '20px', animation: 'spin 1s linear infinite' }} />
                                    Memproses...
                                </>
                            ) : (
                                'Masuk'
                            )}
                        </button>
                    </div>

                    {/* Register Link */}
                    <p style={{
                        textAlign: 'center',
                        color: '#6b7280',
                        fontSize: '14px',
                        paddingBottom: '24px',
                        margin: 0
                    }}>
                        Belum punya akun?{' '}
                        <Link
                            to="/register"
                            style={{
                                color: '#FF6B35',
                                fontWeight: '700',
                                textDecoration: 'none'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.textDecoration = 'underline'}
                            onMouseLeave={(e) => e.currentTarget.style.textDecoration = 'none'}
                        >
                            Daftar Sekarang
                        </Link>
                    </p>
                </form>
            </div>

            <style>{`
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
}