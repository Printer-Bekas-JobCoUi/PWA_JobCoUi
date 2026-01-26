import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Search, X, ChevronLeft, MessageSquare } from 'lucide-react';
import { messages as messagesApi } from '../services/api';

const getAvatarColor = (name: string) => {
    const colors = [
        'linear-gradient(to bottom right, #FF6B35, #FFB366)',
        'linear-gradient(to bottom right, #4ECDC4, #7EDED8)',
        'linear-gradient(to bottom right, #667EEA, #764ba2)',
        'linear-gradient(to bottom right, #f093fb, #f5576c)',
        'linear-gradient(to bottom right, #4facfe, #00f2fe)',
        'linear-gradient(to bottom right, #43e97b, #38f9d7)',
    ];
    return colors[name.charCodeAt(0) % colors.length];
};

export default function ChatList() {
    const [searchQuery, setSearchQuery] = useState('');
    const [chats, setChats] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchChats();
    }, []);

    const fetchChats = async () => {
        try {
            const res = await messagesApi.getChats();
            if (res.data.success) {
                setChats(res.data.data);
            }
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const filteredChats = chats.filter(chat =>
        chat.otherUser.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        chat.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const totalUnread = chats.filter(c => !c.isRead).length;

    return (
        <div style={{ minHeight: '100vh', backgroundColor: 'var(--gray-50)' }}>
            {/* Custom Header */}
            <header className="app-header" style={{ paddingBottom: '24px' }}>
                <div className="decorative-orb decorative-orb-1" style={{ opacity: 0.5 }} />

                <div className="header-content">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                        <Link to="/home" style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '40px',
                            height: '40px',
                            borderRadius: '12px',
                            backgroundColor: 'rgba(255,255,255,0.1)',
                            color: 'white',
                            marginLeft: '-8px',
                            textDecoration: 'none'
                        }}>
                            <ChevronLeft className="w-6 h-6" />
                        </Link>
                        <div style={{ textAlign: 'center' }}>
                            <h1 style={{ fontWeight: 'bold', color: 'white', fontSize: '1.25rem', margin: 0 }}>Pesan</h1>
                            {totalUnread > 0 && (
                                <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.75rem', marginTop: '2px', margin: 0 }}>{totalUnread} percakapan belum dibaca</p>
                            )}
                        </div>
                        <button style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            width: '40px',
                            height: '40px',
                            borderRadius: '12px',
                            backgroundColor: 'rgba(255,255,255,0.1)',
                            color: 'white',
                            border: 'none',
                            cursor: 'pointer'
                        }}>
                            <Search className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            </header>

            <div className="page-content" style={{ marginTop: '-24px', position: 'relative', zIndex: 10 }}>
                {/* Search */}
                <div className="search-box" style={{ marginBottom: '20px', marginTop: 0 }}>
                    <Search className="search-icon flex-shrink-0" />
                    <input
                        type="text"
                        placeholder="Cari percakapan..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    {searchQuery && (
                        <button
                            onClick={() => setSearchQuery('')}
                            style={{
                                width: '24px',
                                height: '24px',
                                borderRadius: '9999px',
                                backgroundColor: 'var(--gray-200)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0,
                                border: 'none',
                                cursor: 'pointer'
                            }}
                        >
                            <X style={{ width: '12px', height: '12px', color: 'var(--gray-500)' }} />
                        </button>
                    )}
                </div>

                {/* Online Now */}
                <div style={{ marginBottom: '20px' }}>
                    <p style={{
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        color: 'var(--gray-400)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        marginBottom: '12px'
                    }}>Aktif Baru Ini</p>
                    <div className="hide-scrollbar" style={{ display: 'flex', gap: '16px', overflowX: 'auto', paddingBottom: '8px' }}>
                        {chats.slice(0, 5).map(chat => (
                            <Link
                                key={chat.otherUser.id}
                                to={`/chat/${chat.otherUser.id}`}
                                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textDecoration: 'none' }}
                                className="group"
                            >
                                <div style={{ position: 'relative', marginBottom: '8px' }}>
                                    <div style={{
                                        width: '56px',
                                        height: '56px',
                                        background: getAvatarColor(chat.otherUser.name),
                                        borderRadius: '9999px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'white',
                                        fontSize: '1.125rem',
                                        fontWeight: 'bold',
                                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                                        transition: 'transform 0.2s'
                                    }} className="group-hover:scale-105">
                                        {chat.otherUser.name.charAt(0)}
                                    </div>
                                    <span style={{
                                        position: 'absolute',
                                        bottom: 0,
                                        right: 0,
                                        width: '16px',
                                        height: '16px',
                                        backgroundColor: 'var(--success)',
                                        border: '3px solid white',
                                        borderRadius: '9999px'
                                    }} />
                                </div>
                                <span style={{
                                    fontSize: '0.75rem',
                                    color: 'var(--gray-600)',
                                    whiteSpace: 'nowrap',
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                    maxWidth: '60px'
                                }}>
                                    {chat.otherUser.name.split(' ')[0]}
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Chat List */}
                <div style={{ marginBottom: '16px' }}>
                    <p style={{
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        color: 'var(--gray-400)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        marginBottom: '12px'
                    }}>Percakapan</p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {loading ? (
                        <p style={{ textAlign: 'center', color: 'var(--gray-400)', padding: '24px' }}>Memuat pesan...</p>
                    ) : filteredChats.length > 0 ? (
                        filteredChats.map((chat, index) => (
                            <Link
                                key={chat.otherUser.id}
                                to={`/chat/${chat.otherUser.id}`}
                                className="chat-item stagger-item"
                                style={{
                                    animationDelay: `${index * 0.05}s`,
                                    textDecoration: 'none',
                                    display: 'flex',
                                    padding: '12px',
                                    backgroundColor: 'white',
                                    borderRadius: '16px',
                                    gap: '12px',
                                    alignItems: 'center',
                                    boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)'
                                }}
                            >
                                <div style={{ position: 'relative' }}>
                                    <div style={{
                                        width: '48px',
                                        height: '48px',
                                        background: getAvatarColor(chat.otherUser.name),
                                        borderRadius: '9999px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'white',
                                        fontSize: '1rem',
                                        fontWeight: 'bold'
                                    }}>
                                        {chat.otherUser.name.charAt(0)}
                                    </div>
                                    <span style={{
                                        position: 'absolute',
                                        bottom: 0,
                                        right: 0,
                                        width: '14px',
                                        height: '14px',
                                        backgroundColor: 'var(--success)',
                                        border: '2px solid white',
                                        borderRadius: '9999px'
                                    }} />
                                </div>
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2px' }}>
                                        <h3 style={{
                                            fontWeight: 600,
                                            fontSize: '0.875rem',
                                            color: 'var(--gray-900)',
                                            margin: 0,
                                            whiteSpace: 'nowrap',
                                            overflow: 'hidden',
                                            textOverflow: 'ellipsis'
                                        }}>{chat.otherUser.name}</h3>
                                        <span style={{
                                            fontSize: '11px',
                                            flexShrink: 0,
                                            fontWeight: !chat.isRead ? 600 : 400,
                                            color: !chat.isRead ? 'var(--primary)' : 'var(--gray-400)'
                                        }}>
                                            {new Date(chat.timestamp).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                                        </span>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <p style={{
                                            fontSize: '0.75rem',
                                            margin: 0,
                                            whiteSpace: 'nowrap',
                                            overflow: 'hidden',
                                            textOverflow: 'ellipsis',
                                            flex: 1,
                                            fontWeight: !chat.isRead ? 500 : 400,
                                            color: !chat.isRead ? 'var(--gray-700)' : 'var(--gray-500)'
                                        }}>
                                            {chat.lastMessage}
                                        </p>
                                        {!chat.isRead && (
                                            <span style={{
                                                width: '10px',
                                                height: '10px',
                                                backgroundColor: 'var(--primary)',
                                                borderRadius: '9999px',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                flexShrink: 0,
                                                boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)'
                                            }} />
                                        )}
                                    </div>
                                </div>
                            </Link>
                        ))
                    ) : (
                        <div style={{ textAlign: 'center', padding: '48px 24px' }}>
                            <div style={{ marginBottom: '16px' }}><MessageSquare style={{ width: '40px', height: '40px', color: 'var(--gray-400)', margin: '0 auto' }} /></div>
                            <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold', color: 'var(--gray-900)', marginBottom: '4px' }}>Belum Ada Pesan</h3>
                            <p style={{ fontSize: '0.875rem', color: 'var(--gray-500)' }}>Mulai percakapan dengan memilih lowongan pekerjaan.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
