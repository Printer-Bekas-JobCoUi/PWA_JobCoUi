import Header from '../components/Header';
import { useState, useEffect } from 'react';
import { CheckCircle, Coins, Info, AlertTriangle, Bell, Check } from 'lucide-react';
import { notifications as notifApi } from '../services/api';

const getIconConfig = (type: string) => {
    switch (type) {
        case 'success':
        case 'payment_received':
        case 'escrow_funded':
            return {
                bg: { background: 'linear-gradient(to bottom right, #4ade80, #10b981)' },
                icon: <CheckCircle style={{ color: 'white', width: '24px', height: '24px' }} />,
                iconBg: { backgroundColor: 'rgba(255, 255, 255, 0.2)' }
            };
        case 'payment':
            return {
                bg: { background: 'linear-gradient(to bottom right, var(--primary), var(--secondary))' },
                icon: <Coins style={{ color: 'white', width: '24px', height: '24px' }} />,
                iconBg: { backgroundColor: 'rgba(255, 255, 255, 0.2)' }
            };
        case 'info':
            return {
                bg: { background: 'linear-gradient(to bottom right, #60a5fa, #6366f1)' },
                icon: <Info style={{ color: 'white', width: '24px', height: '24px' }} />,
                iconBg: { backgroundColor: 'rgba(255, 255, 255, 0.2)' }
            };
        case 'warning':
        case 'withdrawal_rejected':
            return {
                bg: { background: 'linear-gradient(to bottom right, #fbbf24, #f97316)' },
                icon: <AlertTriangle style={{ color: 'white', width: '24px', height: '24px' }} />,
                iconBg: { backgroundColor: 'rgba(255, 255, 255, 0.2)' }
            };
        default:
            return {
                bg: { background: 'linear-gradient(to bottom right, #9ca3af, #6b7280)' },
                icon: <Bell style={{ color: 'white', width: '24px', height: '24px' }} />,
                iconBg: { backgroundColor: 'rgba(255, 255, 255, 0.2)' }
            };
    }
};

export default function Notifications() {
    const [notifs, setNotifs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchNotifs();
    }, []);

    const fetchNotifs = async () => {
        try {
            const res = await notifApi.getAll();
            if (res.data.success) {
                setNotifs(res.data.data);
            }
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const unreadCount = notifs.filter(n => !n.isRead).length;

    const markAllAsRead = async () => {
        try {
            await notifApi.markReadAll();
            setNotifs(notifs.map(n => ({ ...n, isRead: true })));
        } catch (e) {
            console.error(e);
        }
    };

    const markAsRead = async (id: number | string) => {
        try {
            await notifApi.markRead(id);
            setNotifs(notifs.map(n => n.id === id ? { ...n, isRead: true } : n));
        } catch (e) {
            console.error(e);
        }
    };

    return (
        <div style={{ minHeight: '100vh', backgroundColor: 'var(--gray-50)' }}>
            <Header />

            <div className="page-content" style={{ paddingTop: '16px' }}>
                {/* Header Actions */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                    <div>
                        <h2 style={{ fontSize: '1.125rem', fontWeight: 'bold', color: 'var(--gray-900)', margin: 0 }}>Notifikasi</h2>
                        {unreadCount > 0 && (
                            <p style={{ fontSize: '0.75rem', color: 'var(--gray-500)', margin: 0 }}>{unreadCount} belum dibaca</p>
                        )}
                    </div>
                    {unreadCount > 0 && (
                        <button
                            onClick={markAllAsRead}
                            style={{
                                backgroundColor: 'transparent',
                                border: 'none',
                                color: 'var(--primary)',
                                fontSize: '0.875rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '4px'
                            }}
                        >
                            <Check style={{ width: '16px', height: '16px' }} />
                            Tandai Dibaca
                        </button>
                    )}
                </div>

                {/* Notifications List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {loading ? (
                        <p style={{ textAlign: 'center', color: 'var(--gray-400)', padding: '24px' }}>Memuat notifikasi...</p>
                    ) : notifs.map((notif, index) => {
                        const iconConfig = getIconConfig(notif.type || 'info');
                        return (
                            <div
                                key={notif.id}
                                onClick={() => markAsRead(notif.id)}
                                className={`notif-item stagger-item ${!notif.isRead ? 'unread' : ''}`}
                                style={{
                                    cursor: 'pointer',
                                    animationDelay: `${index * 0.05}s`,
                                    display: 'flex',
                                    gap: '12px',
                                    padding: '12px',
                                    backgroundColor: 'white',
                                    borderRadius: '16px',
                                    border: !notif.isRead ? '1px solid var(--primary-light)' : '1px solid var(--gray-100)',
                                    boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
                                    transition: 'all 0.2s'
                                }}
                            >
                                <div style={{
                                    width: '48px',
                                    height: '48px',
                                    ...iconConfig.bg,
                                    borderRadius: '12px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    flexShrink: 0,
                                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                                }}>
                                    {iconConfig.icon}
                                </div>
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px', marginBottom: '4px' }}>
                                        <h3 style={{
                                            fontWeight: 600,
                                            fontSize: '0.875rem',
                                            color: 'var(--gray-900)',
                                            margin: 0,
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px'
                                        }}>
                                            {notif.title}
                                            {!notif.isRead && (
                                                <span style={{
                                                    width: '8px',
                                                    height: '8px',
                                                    backgroundColor: 'var(--primary)',
                                                    borderRadius: '9999px',
                                                    display: 'inline-block'
                                                }} />
                                            )}
                                        </h3>
                                        <span style={{ fontSize: '10px', color: 'var(--gray-400)', whiteSpace: 'nowrap', flexShrink: 0 }}>
                                            {new Date(notif.createdAt).toLocaleDateString() === new Date().toLocaleDateString()
                                                ? new Date(notif.createdAt).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
                                                : new Date(notif.createdAt).toLocaleDateString('id-ID')}
                                        </span>
                                    </div>
                                    <p style={{
                                        fontSize: '0.75rem',
                                        color: 'var(--gray-500)',
                                        margin: 0,
                                        lineHeight: '1.5',
                                        display: '-webkit-box',
                                        WebkitLineClamp: 2,
                                        WebkitBoxOrient: 'vertical',
                                        overflow: 'hidden'
                                    }}>{notif.message}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {!loading && notifs.length === 0 && (
                    <div className="empty-state" style={{ textAlign: 'center', padding: '48px 24px' }}>
                        <div style={{ marginBottom: '16px' }}><Bell style={{ width: '40px', height: '40px', color: 'var(--gray-400)', margin: '0 auto' }} /></div>
                        <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold', color: 'var(--gray-900)', marginBottom: '4px' }}>Tidak Ada Notifikasi</h3>
                        <p style={{ fontSize: '0.875rem', color: 'var(--gray-500)' }}>Semua sudah terbaca!</p>
                    </div>
                )}
            </div>
        </div>
    );
}
