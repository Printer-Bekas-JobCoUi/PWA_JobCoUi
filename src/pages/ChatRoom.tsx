import { Link, useParams } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, MoreVertical, Paperclip, Send, Check } from 'lucide-react';
import { messages as messagesApi, auth as authApi } from '../services/api';

const getAvatarColor = (name: string) => {
    const colors = [
        'linear-gradient(to bottom right, #FF6B35, #FFB366)',
        'linear-gradient(to bottom right, #4ECDC4, #7EDED8)',
        'linear-gradient(to bottom right, #667EEA, #764ba2)',
    ];
    return colors[(name?.charCodeAt(0) || 0) % colors.length];
};

export default function ChatRoom() {
    const { id: otherUserId } = useParams();
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [otherUser, setOtherUser] = useState<any>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const currentUser = authApi.getUser();

    useEffect(() => {
        if (otherUserId) {
            fetchConversation();
            const interval = setInterval(fetchConversation, 5000);
            return () => clearInterval(interval);
        }
    }, [otherUserId]);

    const fetchConversation = async () => {
        try {
            const res = await messagesApi.getConversation(otherUserId!);
            if (res.data.success) {
                const msgs = res.data.data;
                setMessages(msgs);
                if (msgs.length > 0) {
                    const foundOther = msgs[0].senderId === currentUser.id ? msgs[0].receiver : msgs[0].sender;
                    setOtherUser(foundOther);
                }
            }
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = async () => {
        if (!message.trim() || !otherUserId) return;

        try {
            const res = await messagesApi.send(otherUserId, message);
            if (res.data.success) {
                setMessage('');
                fetchConversation();
            }
        } catch (e) {
            console.error(e);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#F9FAFB', display: 'flex', flexDirection: 'column' }}>
            {/* Header */}
            <header style={{
                backgroundColor: 'white',
                padding: '12px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
                position: 'sticky',
                top: 0,
                zIndex: 50
            }}>
                <Link
                    to="/chat"
                    style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'background-color 0.2s',
                        textDecoration: 'none'
                    }}
                >
                    <ChevronLeft style={{ width: '20px', height: '20px', color: '#4B5563' }} />
                </Link>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: 0 }}>
                    <div style={{ position: 'relative' }}>
                        <div style={{
                            width: '44px',
                            height: '44px',
                            background: getAvatarColor(otherUser?.name || '?'),
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            fontWeight: 'bold'
                        }}>
                            {otherUser?.name?.charAt(0) || '?'}
                        </div>
                        <span style={{
                            position: 'absolute',
                            bottom: 0,
                            right: 0,
                            width: '12px',
                            height: '12px',
                            backgroundColor: '#22C55E',
                            border: '2px solid white',
                            borderRadius: '50%'
                        }} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                        <h2 style={{ fontWeight: '600', color: '#111827', margin: 0, fontSize: '1rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {otherUser?.name || 'Memuat...'}
                        </h2>
                        <p style={{
                            fontSize: '0.75rem',
                            color: '#22C55E',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                            margin: 0
                        }}>
                            <span style={{
                                width: '6px',
                                height: '6px',
                                backgroundColor: '#22C55E',
                                borderRadius: '50%'
                            }} className="animate-pulse" />
                            Online
                        </p>
                    </div>
                </div>

                <button
                    style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'background-color 0.2s',
                        border: 'none',
                        background: 'none',
                        cursor: 'pointer'
                    }}
                >
                    <MoreVertical style={{ width: '20px', height: '20px', color: '#4B5563' }} />
                </button>
            </header>

            {/* Messages */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
                {loading ? (
                    <p style={{ textAlign: 'center', color: '#9CA3AF' }}>Memuat percakapan...</p>
                ) : messages.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '48px 0', color: '#9CA3AF' }}>
                        <p>Belum ada pesan. Say hello!</p>
                    </div>
                ) : (
                    messages.map((msg, index) => {
                        const isSent = msg.senderId === currentUser.id;
                        return (
                            <div
                                key={msg.id}
                                className="animate-slide-up"
                                style={{
                                    display: 'flex',
                                    marginBottom: '12px',
                                    justifyContent: isSent ? 'flex-end' : 'flex-start',
                                    animationDelay: `${index * 0.05}s`
                                }}
                            >
                                <div style={{ maxWidth: '80%', order: isSent ? 2 : 1 }}>
                                    <div
                                        style={{
                                            padding: '10px 16px',
                                            borderRadius: '16px',
                                            background: isSent
                                                ? 'linear-gradient(to right, #FF6B35, #FF8F5C)'
                                                : 'white',
                                            color: isSent ? 'white' : '#1F2937',
                                            boxShadow: isSent ? 'none' : '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
                                            borderBottomRightRadius: isSent ? '4px' : '16px',
                                            borderBottomLeftRadius: isSent ? '16px' : '4px',
                                        }}
                                    >
                                        <p style={{ fontSize: '0.875rem', lineHeight: 1.625, margin: 0 }}>{msg.content}</p>
                                    </div>
                                    <p style={{
                                        fontSize: '10px',
                                        color: '#9CA3AF',
                                        marginTop: '4px',
                                        textAlign: isSent ? 'right' : 'left',
                                        margin: '4px 0 0 0'
                                    }}>
                                        {new Date(msg.createdAt).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                                        {isSent && (
                                            <span style={{ marginLeft: '4px', display: 'inline-flex' }}>
                                                <Check size={12} strokeWidth={3} />
                                                {msg.isRead && <Check size={12} strokeWidth={3} style={{ marginLeft: -6 }} />}
                                            </span>
                                        )}
                                    </p>
                                </div>
                            </div>
                        );
                    })
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div style={{
                backgroundColor: 'white',
                padding: '12px 16px',
                borderTop: '1px solid #F3F4F6',
                position: 'sticky',
                bottom: 0
            }}>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: '12px' }}>
                    <button style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '12px',
                        backgroundColor: '#F3F4F6',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        border: 'none',
                        cursor: 'pointer',
                        transition: 'background-color 0.2s'
                    }}>
                        <Paperclip style={{ width: '20px', height: '20px', color: '#6B7280' }} />
                    </button>

                    <div style={{ flex: 1, position: 'relative' }}>
                        <input
                            type="text"
                            placeholder="Ketik pesan..."
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            onKeyPress={handleKeyPress}
                            style={{
                                width: '100%',
                                padding: '12px 16px',
                                backgroundColor: '#F3F4F6',
                                borderRadius: '16px',
                                fontSize: '0.875rem',
                                outline: 'none',
                                border: 'none',
                                boxSizing: 'border-box'
                            }}
                        />
                    </div>

                    <button
                        onClick={handleSend}
                        disabled={!message.trim()}
                        style={{
                            width: '40px',
                            height: '40px',
                            borderRadius: '12px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                            border: 'none',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            background: message.trim()
                                ? 'linear-gradient(to right, #FF6B35, #FF8F5C)'
                                : '#F3F4F6',
                            color: message.trim() ? 'white' : '#9CA3AF',
                            boxShadow: message.trim() ? '0 10px 15px -3px rgba(255, 107, 53, 0.3)' : 'none',
                            opacity: message.trim() ? 1 : 0.5
                        }}
                    >
                        <Send style={{ width: '20px', height: '20px' }} />
                    </button>
                </div>
            </div>
        </div>
    );
}
