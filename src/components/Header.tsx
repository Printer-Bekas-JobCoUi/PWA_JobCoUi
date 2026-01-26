import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { MessageSquare, Bell, ChevronLeft } from 'lucide-react';

export default function Header() {
    const { user } = useAuth();
    const location = useLocation();
    const isHome = location.pathname === '/home';

    // Get greeting based on time
    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Selamat Pagi';
        if (hour < 15) return 'Selamat Siang';
        if (hour < 18) return 'Selamat Sore';
        return 'Selamat Malam';
    };

    if (isHome) {
        return (
            <header className="app-header">
                {/* Decorative Orbs */}
                <div className="decorative-orb decorative-orb-1 animate-float" />
                <div className="decorative-orb decorative-orb-2 animate-float" style={{ animationDelay: '-3s' }} />

                <div className="header-content">
                    {/* Top Row - User Info and Actions */}
                    <div className="flex-between" style={{ marginBottom: 'var(--space-2xl)' }}>
                        <div className="flex items-center gap-md">
                            <div className="avatar-online">
                                <img
                                    src="/image/default.jpg"
                                    className="avatar avatar-lg"
                                    alt="Profile"
                                    onError={(e) => {
                                        e.currentTarget.src = `https://ui-avatars.com/api/?name=${user?.name || 'User'}&background=fff&color=FF6B35&bold=true`;
                                    }}
                                />
                            </div>
                            <div className="text-white">
                                <p className="text-sm opacity-80">{getGreeting()} 👋</p>
                                <h2 className="font-bold text-lg" style={{ marginTop: '2px' }}>
                                    {user?.name || 'Pengguna'}
                                </h2>
                            </div>
                        </div>

                        <div className="flex gap-sm">
                            <Link to="/chat" className="btn-icon">
                                <MessageSquare size={22} />
                            </Link>
                            <Link to="/notifications" className="btn-icon" style={{ position: 'relative' }}>
                                <Bell size={22} />
                                <span className="notification-badge">3</span>
                            </Link>
                        </div>
                    </div>

                    {/* Role Badge */}
                    <div className="inline-flex items-center gap-xs px-3 py-1.5 rounded-full text-sm font-medium"
                        style={{ background: 'rgba(255,255,255,0.2)', color: 'white' }}>
                        <span>{user?.role === 'worker' ? '👷' : '🏢'}</span>
                        <span>{user?.role === 'worker' ? 'Pekerja' : 'Penyedia Kerja'}</span>
                    </div>
                </div>
            </header>
        );
    }

    // Simple Header for other pages
    const titles: Record<string, string> = {
        '/jobs': 'Lowongan Kerja',
        '/location': 'Lokasi',
        '/profile': 'Profil Saya',
        '/notifications': 'Notifikasi',
        '/chat': 'Pesan'
    };

    const title = titles[location.pathname] || 'JobCo';
    const showBack = ['/notifications', '/chat'].includes(location.pathname);

    return (
        <header className="header-simple">
            {/* Decorative Orb */}
            <div className="decorative-orb decorative-orb-1" style={{ opacity: 0.5 }} />

            <div className="header-content">
                <div className="flex-between">
                    {showBack ? (
                        <Link to="/home" className="btn-icon" style={{ marginLeft: '-8px' }}>
                            <ChevronLeft size={24} />
                        </Link>
                    ) : (
                        <div style={{ width: '36px' }} />
                    )}
                    <h1 className="font-bold text-white text-xl">{title}</h1>
                    <div style={{ width: '36px' }} />
                </div>
            </div>
        </header>
    );
}
