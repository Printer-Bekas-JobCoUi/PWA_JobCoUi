import { useState, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Mail, Lock, User, ArrowLeft, ArrowRight, Camera, Upload, CheckCircle, Loader2, Briefcase, Users } from 'lucide-react';

type RegisterStep = 1 | 2 | 3 | 4;

export default function Register() {
    const navigate = useNavigate();
    const { login } = useAuth();

    // Form State
    const [currentStep, setCurrentStep] = useState<RegisterStep>(1);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Basic Info
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    // Role Selection
    const [role, setRole] = useState<'worker' | 'employer'>('worker');

    // KYC - Photos
    const [facePhoto, setFacePhoto] = useState<string | null>(null);
    const [ktpPhoto, setKtpPhoto] = useState<string | null>(null);

    const faceInputRef = useRef<HTMLInputElement>(null);
    const ktpInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'face' | 'ktp') => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                if (type === 'face') {
                    setFacePhoto(reader.result as string);
                } else {
                    setKtpPhoto(reader.result as string);
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const validateStep1 = () => {
        if (!name || !email || !password || !confirmPassword) {
            setError('Semua field harus diisi');
            return false;
        }
        if (password.length < 8) {
            setError('Password minimal 8 karakter');
            return false;
        }
        if (password !== confirmPassword) {
            setError('Password tidak cocok');
            return false;
        }
        setError('');
        return true;
    };

    const handleNext = () => {
        if (currentStep === 1) {
            if (!validateStep1()) return;
        }
        setCurrentStep((prev) => Math.min(4, prev + 1) as RegisterStep);
    };

    const handleBack = () => {
        setCurrentStep((prev) => Math.max(1, prev - 1) as RegisterStep);
    };

    const handleSubmit = async () => {
        if (!facePhoto || !ktpPhoto) {
            setError('Foto wajah dan KTP harus diunggah');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const { auth } = await import('../services/api');
            const res = await auth.register(name, email, password, role, facePhoto, ktpPhoto);

            if (res.token) {
                login(res.token, res.user);
                navigate('/home');
            } else if (res.success && res.data && res.data.token) {
                login(res.data.token, res.data.user);
                navigate('/home');
            }
        } catch (e: any) {
            setError(e.response?.data?.message || 'Pendaftaran gagal. Silakan coba lagi.');
        } finally {
            setLoading(false);
        }
    };

    const inputStyle = {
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
        boxSizing: 'border-box' as const
    };

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
        e.target.style.borderColor = '#FF6B35';
        e.target.style.boxShadow = '0 0 0 3px rgba(255, 107, 53, 0.2)';
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        e.target.style.borderColor = '#e5e7eb';
        e.target.style.boxShadow = 'none';
    };


    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(to bottom, #FF6B35, #FF8F5C, #FFB366)',
            display: 'flex',
            flexDirection: 'column'
        }}>
            {/* Header */}
            <div style={{ padding: '24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <button
                    onClick={currentStep === 1 ? () => navigate('/') : handleBack}
                    style={{
                        width: '40px',
                        height: '40px',
                        backgroundColor: 'rgba(255, 255, 255, 0.2)',
                        backdropFilter: 'blur(4px)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        border: 'none',
                        cursor: 'pointer',
                        transition: 'background-color 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.3)'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'}
                >
                    <ArrowLeft style={{ width: '20px', height: '20px' }} />
                </button>

                {/* Progress Indicator */}
                <div style={{ display: 'flex', gap: '8px' }}>
                    {[1, 2, 3, 4].map((step) => (
                        <div
                            key={step}
                            style={{
                                height: '6px',
                                borderRadius: '9999px',
                                transition: 'all 0.3s',
                                width: step <= currentStep ? '32px' : '16px',
                                backgroundColor: step <= currentStep ? 'white' : 'rgba(255, 255, 255, 0.3)'
                            }}
                        />
                    ))}
                </div>

                <div style={{ width: '40px' }} />
            </div>

            {/* Step 1: Basic Info */}
            {currentStep === 1 && (
                <>
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px 24px 16px' }}>
                        <h1 style={{ fontSize: '30px', fontWeight: '900', color: 'white', marginBottom: '8px', margin: 0 }}>Daftar Akun</h1>
                        <p style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '14px', margin: 0 }}>Lengkapi informasi dasar Anda</p>
                    </div>

                    <div style={{
                        backgroundColor: 'white',
                        borderTopLeftRadius: '40px',
                        borderTopRightRadius: '40px',
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                        padding: '24px',
                        animation: 'slideUp 0.5s ease-out'
                    }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {error && (
                                <div style={{
                                    backgroundColor: '#fef2f2',
                                    border: '1px solid #fecaca',
                                    color: '#b91c1c',
                                    padding: '12px 16px',
                                    borderRadius: '16px',
                                    fontSize: '14px'
                                }}>
                                    {error}
                                </div>
                            )}

                            <div>
                                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>Nama Lengkap</label>
                                <div style={{ position: 'relative' }}>
                                    <User style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', width: '20px', height: '20px', color: '#9ca3af' }} />
                                    <input
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Nama lengkap Anda"
                                        style={inputStyle}
                                        onFocus={handleFocus}
                                        onBlur={handleBlur}
                                    />
                                </div>
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>Email</label>
                                <div style={{ position: 'relative' }}>
                                    <Mail style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', width: '20px', height: '20px', color: '#9ca3af' }} />
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="nama@email.com"
                                        style={inputStyle}
                                        onFocus={handleFocus}
                                        onBlur={handleBlur}
                                    />
                                </div>
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>Password</label>
                                <div style={{ position: 'relative' }}>
                                    <Lock style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', width: '20px', height: '20px', color: '#9ca3af' }} />
                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Minimal 8 karakter"
                                        style={inputStyle}
                                        onFocus={handleFocus}
                                        onBlur={handleBlur}
                                    />
                                </div>
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>Konfirmasi Password</label>
                                <div style={{ position: 'relative' }}>
                                    <Lock style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', width: '20px', height: '20px', color: '#9ca3af' }} />
                                    <input
                                        type="password"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        placeholder="Ketik ulang password"
                                        style={inputStyle}
                                        onFocus={handleFocus}
                                        onBlur={handleBlur}
                                    />
                                </div>
                            </div>

                            <button
                                onClick={handleNext}
                                style={{
                                    width: '100%',
                                    background: 'linear-gradient(to right, #FF6B35, #FF8F5C)',
                                    color: 'white',
                                    fontWeight: '700',
                                    padding: '16px',
                                    borderRadius: '16px',
                                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
                                    border: 'none',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '8px'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'scale(1.02)';
                                    e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'scale(1)';
                                    e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)';
                                }}
                            >
                                Lanjut
                                <ArrowRight style={{ width: '20px', height: '20px' }} />
                            </button>

                            <div style={{ textAlign: 'center', fontSize: '14px', color: '#4b5563' }}>
                                Sudah punya akun?{' '}
                                <Link
                                    to="/login"
                                    style={{ color: '#FF6B35', fontWeight: '700', textDecoration: 'none' }}
                                    onMouseEnter={(e) => e.currentTarget.style.color = '#FF8F5C'}
                                    onMouseLeave={(e) => e.currentTarget.style.color = '#FF6B35'}
                                >
                                    Masuk
                                </Link>
                            </div>
                        </div>
                    </div>
                </>
            )}

            {/* Step 2: Role Selection */}
            {currentStep === 2 && (
                <>
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px 24px 16px' }}>
                        <h1 style={{ fontSize: '30px', fontWeight: '900', color: 'white', marginBottom: '8px', margin: 0 }}>Pilih Peran</h1>
                        <p style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '14px', margin: 0 }}>Anda ingin bergabung sebagai?</p>
                    </div>

                    <div style={{
                        backgroundColor: 'white',
                        borderTopLeftRadius: '40px',
                        borderTopRightRadius: '40px',
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                        padding: '24px',
                        animation: 'slideUp 0.5s ease-out'
                    }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <button
                                onClick={() => {
                                    setRole('worker');
                                    setTimeout(handleNext, 300);
                                }}
                                style={{
                                    width: '100%',
                                    backgroundColor: '#f9fafb',
                                    borderRadius: '16px',
                                    padding: '20px',
                                    transition: 'all 0.2s',
                                    border: role === 'worker' ? '2px solid #FF6B35' : '2px solid transparent',
                                    cursor: 'pointer',
                                    textAlign: 'left'
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
                                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                    <div style={{ width: '56px', height: '56px', background: 'linear-gradient(to bottom right, #60a5fa, #22d3ee)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <Briefcase style={{ width: '28px', height: '28px', color: 'white' }} />
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#111827', margin: 0 }}>Pekerja</h3>
                                        <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>Cari dan lamar pekerjaan</p>
                                    </div>
                                    <ArrowRight style={{ width: '20px', height: '20px', color: '#FF6B35' }} />
                                </div>
                            </button>

                            <button
                                onClick={() => {
                                    setRole('employer');
                                    setTimeout(handleNext, 300);
                                }}
                                style={{
                                    width: '100%',
                                    backgroundColor: '#f9fafb',
                                    borderRadius: '16px',
                                    padding: '20px',
                                    transition: 'all 0.2s',
                                    border: role === 'employer' ? '2px solid #FF6B35' : '2px solid transparent',
                                    cursor: 'pointer',
                                    textAlign: 'left'
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
                                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                                    <div style={{ width: '56px', height: '56px', background: 'linear-gradient(to bottom right, #c084fc, #e879f9)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <Users style={{ width: '28px', height: '28px', color: 'white' }} />
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#111827', margin: 0 }}>Penyedia Kerja</h3>
                                        <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>Posting lowongan pekerjaan</p>
                                    </div>
                                    <ArrowRight style={{ width: '20px', height: '20px', color: '#FF6B35' }} />
                                </div>
                            </button>
                        </div>
                    </div>
                </>
            )}

            {/* Step 3: Face Photo */}
            {currentStep === 3 && (
                <>
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px 24px 16px' }}>
                        <h1 style={{ fontSize: '30px', fontWeight: '900', color: 'white', marginBottom: '8px', margin: 0 }}>Foto Wajah</h1>
                        <p style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '14px', margin: 0 }}>Unggah foto wajah Anda untuk verifikasi</p>
                    </div>

                    <div style={{
                        backgroundColor: 'white',
                        borderTopLeftRadius: '40px',
                        borderTopRightRadius: '40px',
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                        padding: '24px',
                        animation: 'slideUp 0.5s ease-out'
                    }}>
                        {error && (
                            <div style={{
                                backgroundColor: '#fef2f2',
                                border: '1px solid #fecaca',
                                color: '#b91c1c',
                                padding: '12px 16px',
                                borderRadius: '16px',
                                fontSize: '14px',
                                marginBottom: '20px'
                            }}>
                                {error}
                            </div>
                        )}

                        {facePhoto ? (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                <div style={{ aspectRatio: '1/1', borderRadius: '24px', overflow: 'hidden', border: '4px solid #4ade80' }}>
                                    <img src={facePhoto} alt="Face" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </div>
                                <div style={{ display: 'flex', gap: '12px' }}>
                                    <button
                                        onClick={() => setFacePhoto(null)}
                                        style={{
                                            flex: 1,
                                            backgroundColor: '#f3f4f6',
                                            color: '#374151',
                                            fontWeight: '600',
                                            padding: '16px',
                                            borderRadius: '16px',
                                            border: 'none',
                                            cursor: 'pointer',
                                            transition: 'background-color 0.2s'
                                        }}
                                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e5e7eb'}
                                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#f3f4f6'}
                                    >
                                        Ulangi
                                    </button>
                                    <button
                                        onClick={handleNext}
                                        style={{
                                            flex: 1,
                                            background: 'linear-gradient(to right, #FF6B35, #FF8F5C)',
                                            color: 'white',
                                            fontWeight: '700',
                                            padding: '16px',
                                            borderRadius: '16px',
                                            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                                            border: 'none',
                                            cursor: 'pointer',
                                            transition: 'all 0.2s',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '8px'
                                        }}
                                    >
                                        Lanjut
                                        <ArrowRight style={{ width: '20px', height: '20px' }} />
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                <div style={{ aspectRatio: '1/1', borderRadius: '24px', backgroundColor: '#f3f4f6', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '2px dashed #d1d5db' }}>
                                    <Camera style={{ width: '64px', height: '64px', color: '#9ca3af', marginBottom: '16px' }} />
                                    <p style={{ color: '#4b5563', fontWeight: '600' }}>Belum ada foto</p>
                                </div>

                                <input
                                    ref={faceInputRef}
                                    type="file"
                                    accept="image/*"
                                    capture="user"
                                    onChange={(e) => handleFileChange(e, 'face')}
                                    style={{ display: 'none' }}
                                />

                                <button
                                    onClick={() => faceInputRef.current?.click()}
                                    style={{
                                        width: '100%',
                                        background: 'linear-gradient(to right, #FF6B35, #FF8F5C)',
                                        color: 'white',
                                        fontWeight: '700',
                                        padding: '16px',
                                        borderRadius: '16px',
                                        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                                        border: 'none',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '8px'
                                    }}
                                >
                                    <Upload style={{ width: '20px', height: '20px' }} />
                                    Ambil/Upload Foto Wajah
                                </button>
                            </div>
                        )}
                    </div>
                </>
            )}

            {/* Step 4: KTP Photo */}
            {currentStep === 4 && (
                <>
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px 24px 16px' }}>
                        <h1 style={{ fontSize: '30px', fontWeight: '900', color: 'white', marginBottom: '8px', margin: 0 }}>Foto KTP</h1>
                        <p style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '14px', margin: 0 }}>Unggah foto KTP untuk verifikasi identitas</p>
                    </div>

                    <div style={{
                        backgroundColor: 'white',
                        borderTopLeftRadius: '40px',
                        borderTopRightRadius: '40px',
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                        padding: '24px',
                        animation: 'slideUp 0.5s ease-out'
                    }}>
                        {error && (
                            <div style={{
                                backgroundColor: '#fef2f2',
                                border: '1px solid #fecaca',
                                color: '#b91c1c',
                                padding: '12px 16px',
                                borderRadius: '16px',
                                fontSize: '14px',
                                marginBottom: '20px'
                            }}>
                                {error}
                            </div>
                        )}

                        {ktpPhoto ? (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                <div style={{ aspectRatio: '1.6/1', borderRadius: '16px', overflow: 'hidden', border: '4px solid #4ade80' }}>
                                    <img src={ktpPhoto} alt="KTP" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </div>
                                <div style={{ display: 'flex', gap: '12px' }}>
                                    <button
                                        onClick={() => setKtpPhoto(null)}
                                        style={{
                                            flex: 1,
                                            backgroundColor: '#f3f4f6',
                                            color: '#374151',
                                            fontWeight: '600',
                                            padding: '16px',
                                            borderRadius: '16px',
                                            border: 'none',
                                            cursor: 'pointer',
                                            transition: 'background-color 0.2s'
                                        }}
                                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#e5e7eb'}
                                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#f3f4f6'}
                                    >
                                        Ulangi
                                    </button>
                                    <button
                                        onClick={handleSubmit}
                                        disabled={loading}
                                        style={{
                                            flex: 1,
                                            background: 'linear-gradient(to right, #22c55e, #10b981)',
                                            color: 'white',
                                            fontWeight: '700',
                                            padding: '16px',
                                            borderRadius: '16px',
                                            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                                            border: 'none',
                                            cursor: loading ? 'not-allowed' : 'pointer',
                                            opacity: loading ? 0.5 : 1,
                                            transition: 'all 0.2s',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '8px'
                                        }}
                                    >
                                        {loading ? (
                                            <>
                                                <Loader2 style={{ width: '20px', height: '20px', animation: 'spin 1s linear infinite' }} />
                                                Memproses...
                                            </>
                                        ) : (
                                            <>
                                                <CheckCircle style={{ width: '20px', height: '20px' }} />
                                                Selesai
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                <div style={{ aspectRatio: '1.6/1', borderRadius: '16px', backgroundColor: '#f3f4f6', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '2px dashed #d1d5db' }}>
                                    <Camera style={{ width: '48px', height: '48px', color: '#9ca3af', marginBottom: '12px' }} />
                                    <p style={{ color: '#4b5563', fontWeight: '600', fontSize: '14px' }}>Pastikan KTP terlihat jelas</p>
                                </div>

                                <input
                                    ref={ktpInputRef}
                                    type="file"
                                    accept="image/*"
                                    capture="environment"
                                    onChange={(e) => handleFileChange(e, 'ktp')}
                                    style={{ display: 'none' }}
                                />

                                <button
                                    onClick={() => ktpInputRef.current?.click()}
                                    style={{
                                        width: '100%',
                                        background: 'linear-gradient(to right, #FF6B35, #FF8F5C)',
                                        color: 'white',
                                        fontWeight: '700',
                                        padding: '16px',
                                        borderRadius: '16px',
                                        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                                        border: 'none',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '8px'
                                    }}
                                >
                                    <Upload style={{ width: '20px', height: '20px' }} />
                                    Ambil/Upload Foto KTP
                                </button>
                            </div>
                        )}
                    </div>
                </>
            )}

            <style>{`
                @keyframes slideUp {
                    from { transform: translateY(100%); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
}
