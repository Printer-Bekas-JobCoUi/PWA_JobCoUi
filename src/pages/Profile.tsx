import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Header from '../components/Header';
import { Link, useNavigate } from 'react-router-dom';
import { Edit3, CheckCircle, Star, Activity, User, Briefcase, Settings, HelpCircle, LogOut, ChevronRight } from 'lucide-react';
import { users as userApi } from '../services/api';

export default function Profile() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
    const [stats, setStats] = useState<any>(null);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await userApi.getStats();
                if (res.data.success) {
                    setStats(res.data.data);
                }
            } catch (e) {
                console.error("Failed to fetch stats", e);
            }
        };
        fetchStats();

        const handleFocus = () => fetchStats();
        window.addEventListener('focus', handleFocus);
        return () => window.removeEventListener('focus', handleFocus);
    }, []);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const menuItems = [
        { icon: <User size={20} />, label: 'Informasi Pribadi', color: 'bg-blue-50 text-blue-500', path: '#' },
        { icon: <Briefcase size={20} />, label: user?.role === 'worker' ? 'Kontrak Saya' : 'Kelola Pekerjaan', color: 'bg-purple-50 text-purple-500', path: user?.role === 'worker' ? '/contracts' : '/my-jobs' },
        { icon: <Activity size={20} />, label: 'Dompet Saya', color: 'bg-orange-50 text-orange-500', path: '/wallet' },
        { icon: <Settings size={20} />, label: 'Pengaturan', color: 'bg-gray-50 text-gray-500', path: '#' },
        { icon: <HelpCircle size={20} />, label: 'Bantuan & FAQ', color: 'bg-green-50 text-green-500', path: '#' },
    ];

    return (
        <div style={{ minHeight: '100vh', backgroundColor: 'var(--gray-50)', paddingBottom: '24px' }}>
            <Header />

            <div className="page-content" style={{ marginTop: 'calc(-1 * var(--space-3xl))', position: 'relative', zIndex: 10 }}>
                {/* Profile Header */}
                <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '32px' }}>
                    <div style={{ position: 'relative', marginBottom: '16px' }}>
                        <div style={{
                            width: '100px',
                            height: '100px',
                            borderRadius: '50%',
                            border: '4px solid white',
                            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                            overflow: 'hidden',
                            backgroundColor: '#F3F4F6'
                        }}>
                            <img
                                src={(user as any)?.kycFaceKey || `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'User')}&background=random&color=fff&size=200`}
                                alt="Profile"
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                onError={(e) => {
                                    (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name || 'User')}&background=random&color=fff&size=200`;
                                }}
                            />
                        </div>
                        <div style={{
                            position: 'absolute',
                            bottom: '0',
                            right: '0',
                            width: '24px',
                            height: '24px',
                            backgroundColor: '#22C55E',
                            borderRadius: '50%',
                            border: '2px solid white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <CheckCircle size={14} color="white" />
                        </div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <h2 style={{
                            fontWeight: 'bold',
                            fontSize: '1.25rem',
                            color: 'var(--gray-900)',
                            margin: 0
                        }}>
                            {user?.name || 'Pengguna'}
                        </h2>
                        <p style={{
                            fontSize: '0.875rem',
                            color: 'var(--gray-500)',
                            margin: 0
                        }}>{user?.email}</p>
                        <span className="badge badge-primary" style={{ marginTop: '8px', display: 'inline-block' }}>
                            {user?.role === 'worker' ? '👷 Pekerja' : '🏢 Penyedia'}
                        </span>
                    </div>
                </div>

                {/* Stats */}
                <div className="animate-slide-up" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '16px', animationDelay: '0.15s' }}>
                    <div className="stats-card">
                        <div className="stats-number" style={{ color: 'var(--primary)', textAlign: 'center' }}>{stats?.completedCount || 0}</div>
                        <div className="stats-label" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '4px', fontSize: '0.75rem' }}><CheckCircle size={12} /> Selesai</div>
                    </div>
                    <div className="stats-card">
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2px', marginBottom: '4px' }}>
                            <span className="stats-number" style={{ color: 'var(--accent)' }}>{stats?.avgRating || '0.0'}</span>
                            <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        </div>
                        <div className="stats-label" style={{ fontSize: '0.75rem', textAlign: 'center' }}>Rating</div>
                    </div>
                    <div className="stats-card">
                        <div className="stats-number" style={{ color: '#667EEA', textAlign: 'center' }}>{stats?.activeCount || 0}</div>
                        <div className="stats-label" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '4px', fontSize: '0.75rem' }}><Activity size={12} /> {user?.role === 'worker' ? 'Aktif' : 'Pekerjaan'}</div>
                    </div>
                </div>

                {/* Menu List */}
                <div className="animate-slide-up" style={{
                    marginBottom: '24px',
                    boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                    backgroundColor: 'white',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    animationDelay: '0.2s'
                }}>
                    {menuItems.map((item, i) => (
                        <Link
                            key={i}
                            to={item.path}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                padding: '16px',
                                borderBottom: i === menuItems.length - 1 ? 'none' : '1px solid var(--gray-50)',
                                textDecoration: 'none',
                                transition: 'background-color 0.2s'
                            }}
                            className="menu-item hover:bg-gray-50"
                        >
                            <div className={`${item.color}`} style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: '12px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginRight: '16px'
                            }}>
                                {item.icon}
                            </div>
                            <span style={{ flex: 1, fontSize: '0.875rem', fontWeight: 600, color: '#374151' }}>{item.label}</span>
                            <ChevronRight size={18} style={{ color: 'var(--gray-300)' }} />
                        </Link>
                    ))}

                    {/* Logout Button */}
                    <button
                        onClick={() => setShowLogoutConfirm(true)}
                        style={{
                            width: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            padding: '16px',
                            backgroundColor: 'transparent',
                            border: 'none',
                            borderTop: '1px solid var(--gray-50)',
                            cursor: 'pointer',
                            transition: 'background-color 0.2s'
                        }}
                        className="hover:bg-red-50"
                    >
                        <div style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '12px',
                            backgroundColor: '#FEF2F2',
                            color: '#EF4444',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginRight: '16px'
                        }}>
                            <LogOut size={20} />
                        </div>
                        <span style={{ flex: 1, textAlign: 'left', fontSize: '0.875rem', fontWeight: 600, color: '#EF4444' }}>Keluar</span>
                        <ChevronRight size={18} style={{ color: '#FECACA' }} />
                    </button>
                </div>

                <p style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--gray-400)', marginTop: '24px' }}>
                    JobCo v1.0.0
                </p>
            </div>

            {/* Logout Confirmation Modal */}
            {showLogoutConfirm && (
                <div
                    style={{
                        position: 'fixed',
                        top: 0, left: 0, right: 0, bottom: 0,
                        backgroundColor: 'rgba(0,0,0,0.5)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 1000,
                        padding: '24px'
                    }}
                    onClick={() => setShowLogoutConfirm(false)}
                >
                    <div
                        style={{
                            backgroundColor: 'white',
                            padding: '24px',
                            borderRadius: '24px',
                            width: '100%',
                            maxWidth: '360px',
                            textAlign: 'center',
                            position: 'relative'
                        }}
                        onClick={e => e.stopPropagation()}
                    >
                        <div style={{
                            width: '80px',
                            height: '80px',
                            backgroundColor: '#FFE5E5',
                            borderRadius: '24px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            margin: '0 auto 16px'
                        }}>
                            <div style={{ position: 'relative' }}>
                                <span style={{ fontSize: '36px' }}>👋</span>
                                {/* Vibration lines */}
                                <div style={{ position: 'absolute', top: '0', left: '-10px', color: '#3182CE', fontSize: '14px', transform: 'rotate(-20deg)' }}>((</div>
                                <div style={{ position: 'absolute', top: '0', right: '-10px', color: '#3182CE', fontSize: '14px', transform: 'rotate(20deg)' }}>))</div>
                            </div>
                        </div>

                        <h3 style={{ fontSize: '24px', fontWeight: '800', color: '#0F172A', marginBottom: '8px', margin: '0 0 8px 0' }}>Keluar dari Akun?</h3>
                        <p style={{ fontSize: '16px', color: '#64748B', marginBottom: '24px', margin: '0 0 24px 0', lineHeight: '1.5' }}>
                            Kamu yakin ingin keluar dari akun JobCo?
                        </p>

                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button
                                onClick={() => setShowLogoutConfirm(false)}
                                style={{
                                    flex: 1,
                                    padding: '12px',
                                    borderRadius: '9999px',
                                    backgroundColor: '#F1F5F9',
                                    color: '#0F172A',
                                    fontWeight: '700',
                                    fontSize: '16px',
                                    border: 'none',
                                    cursor: 'pointer'
                                }}
                            >
                                Batal
                            </button>
                            <button
                                onClick={handleLogout}
                                style={{
                                    flex: 1,
                                    padding: '12px',
                                    borderRadius: '9999px',
                                    backgroundColor: '#FF3B30',
                                    color: 'white',
                                    fontWeight: '700',
                                    fontSize: '16px',
                                    border: 'none',
                                    cursor: 'pointer'
                                }}
                            >
                                Ya, Keluar
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
