import { useEffect, useState } from 'react';
import Header from '../components/Header';
import { wallet as walletApi } from '../services/api';
import { Wallet as WalletIcon, ArrowUpRight, ArrowDownLeft, Plus, History, CreditCard, ShieldCheck } from 'lucide-react';
import { formatRupiah } from '../utils/format';

interface Transaction {
    id: number;
    amount: number;
    type: string;
    description: string;
    createdAt: string;
    status: string;
}

export default function Wallet() {
    const [balance, setBalance] = useState<number>(0);
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState(true);
    const [topUpAmount, setTopUpAmount] = useState<string>('');
    const [isTopUpOpen, setIsTopUpOpen] = useState(false);

    const styles = {
        container: {
            minHeight: '100vh',
            backgroundColor: 'var(--gray-50)',
            paddingBottom: '6rem',
        },
        content: {
            padding: '1.5rem 1.5rem 1.5rem',
        },
        balanceCard: {
            background: 'var(--gradient-primary-vibrant)',
            padding: '1.5rem',
            borderRadius: '2rem',
            color: '#ffffff',
            marginBottom: '2rem',
            position: 'relative' as const,
            overflow: 'hidden',
            boxShadow: '0 20px 25px -5px rgba(249, 115, 22, 0.4)',
        },
        balanceLabel: {
            fontSize: '0.875rem',
            color: 'rgba(255, 255, 255, 0.8)',
            marginBottom: '0.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
        },
        balanceValue: {
            fontSize: '2.5rem',
            fontWeight: '800',
            marginBottom: '1.5rem',
        },
        actionRow: {
            display: 'flex',
            gap: '1rem',
        },
        actionButton: {
            flex: 1,
            backgroundColor: 'rgba(255, 255, 255, 0.2)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            padding: '0.75rem',
            borderRadius: '1rem',
            color: '#ffffff',
            fontWeight: '700',
            fontSize: '0.875rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            cursor: 'pointer',
            transition: 'all 0.2s',
        },
        sectionTitle: {
            fontSize: '1.25rem',
            fontWeight: '800',
            color: '#111827',
            marginBottom: '1rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
        },
        transactionCard: {
            backgroundColor: '#ffffff',
            padding: '1.25rem',
            borderRadius: '1.25rem',
            border: '1px solid #F3F4F6',
            marginBottom: '0.75rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
        },
        txIcon: (type: string) => ({
            width: '2.5rem',
            height: '2.5rem',
            borderRadius: '1rem',
            backgroundColor: type === 'topup' || type === 'credit' ? '#DCFCE7' : '#FEE2E2',
            color: type === 'topup' || type === 'credit' ? '#166534' : '#991B1B',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
        }),
        txInfo: {
            flex: 1,
            marginLeft: '1rem',
        },
        txTitle: {
            fontWeight: '700',
            color: '#111827',
            fontSize: '0.9375rem',
        },
        txDate: {
            fontSize: '0.75rem',
            color: '#9CA3AF',
        },
        txAmount: (type: string) => ({
            fontWeight: '800',
            color: type === 'topup' || type === 'credit' ? '#166534' : '#B91C1C',
            fontSize: '1rem',
        }),
        modalBackdrop: {
            position: 'fixed' as const,
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '1.5rem',
        },
        modalCard: {
            backgroundColor: '#ffffff',
            width: '100%',
            maxWidth: '28rem',
            borderRadius: '2rem',
            padding: '1.5rem',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        },
        input: {
            width: '100%',
            padding: '1rem',
            borderRadius: '1rem',
            border: '2px solid #F3F4F6',
            fontSize: '1.25rem',
            fontWeight: '700',
            outline: 'none',
            marginBottom: '1.5rem',
            textAlign: 'center' as const,
        },
        submitButton: {
            width: '100%',
            padding: '1rem',
            background: 'var(--gradient-primary)',
            color: '#ffffff',
            borderRadius: '1rem',
            fontWeight: '700',
            fontSize: '1rem',
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 10px 15px -3px rgba(249, 115, 22, 0.4)',
        },
        closeButton: {
            width: '100%',
            padding: '1rem',
            backgroundColor: '#ffffff',
            color: '#6B7280',
            borderRadius: '1rem',
            fontWeight: '600',
            border: 'none',
            cursor: 'pointer',
            marginTop: '0.5rem',
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [walletRes, txRes] = await Promise.all([
                walletApi.get(),
                walletApi.getTransactions()
            ]);
            if (walletRes.data.success) setBalance(Number(walletRes.data.data.availableBalance));
            if (txRes.data.success) setTransactions(txRes.data.data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const handleTopUp = async () => {
        const amount = Number(topUpAmount);
        if (isNaN(amount) || amount <= 0) return alert("Masukkan jumlah yang valid");
        try {
            setLoading(true);
            await walletApi.topUp(amount);
            alert("Top Up berhasil!");
            setIsTopUpOpen(false);
            setTopUpAmount('');
            fetchData();
        } catch (e: any) {
            console.error(e);
            alert("Top Up gagal: " + (e.response?.data?.message || e.message));
        } finally {
            setLoading(false);
        }
    };

    if (loading && transactions.length === 0) return (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '10rem 0' }}>
            <div style={{
                width: '2rem',
                height: '2rem',
                border: '4px solid var(--primary)',
                borderTopColor: 'transparent',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite'
            }} />
        </div>
    );

    return (
        <div style={styles.container}>
            <Header />

            <div style={styles.content}>
                {/* Balance Card */}
                <div style={styles.balanceCard}>
                    <div style={styles.balanceLabel}>
                        <WalletIcon size={16} /> Saldo Tersedia
                    </div>
                    <div style={styles.balanceValue}>
                        {formatRupiah(balance)}
                    </div>
                    <div style={styles.actionRow}>
                        <button style={styles.actionButton} onClick={() => setIsTopUpOpen(true)}>
                            <Plus size={18} /> Top Up
                        </button>
                        <button style={styles.actionButton} onClick={() => alert("Fitur tarik dana segera hadir")}>
                            <ArrowUpRight size={18} /> Tarik
                        </button>
                    </div>

                    {/* Decorative element */}
                    <div style={{ position: 'absolute', top: '-10%', right: '-10%', width: '150px', height: '150px', backgroundColor: 'rgba(255, 255, 255, 0.1)', borderRadius: '50%' }} />
                    <div style={{ position: 'absolute', bottom: '-5%', left: '10%', width: '80px', height: '80px', backgroundColor: 'rgba(255, 255, 255, 0.05)', borderRadius: '50%' }} />
                </div>

                {/* Info Bar */}
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
                    <div style={{ flex: 1, backgroundColor: '#ffffff', padding: '1rem', borderRadius: '1.25rem', border: '1px solid #F3F4F6', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{ backgroundColor: '#EEF2FF', padding: '0.5rem', borderRadius: '0.75rem', color: '#4F46E5' }}>
                            <ShieldCheck size={20} />
                        </div>
                        <div>
                            <div style={{ fontSize: '0.75rem', color: '#9CA3AF' }}>Status</div>
                            <div style={{ fontSize: '0.875rem', fontWeight: '700', color: '#111827' }}>Terproteksi</div>
                        </div>
                    </div>
                </div>

                {/* Transactions */}
                <h2 style={styles.sectionTitle}>
                    <History size={20} /> Riwayat Transaksi
                </h2>

                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    {transactions.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '3rem 0', color: '#9CA3AF' }}>
                            <CreditCard size={48} style={{ margin: '0 auto 1rem', opacity: 0.2 }} />
                            <p>Belum ada riwayat transaksi</p>
                        </div>
                    ) : (
                        transactions.map(tx => (
                            <div key={tx.id} style={styles.transactionCard}>
                                <div style={styles.txIcon(tx.type)}>
                                    {(tx.type === 'topup' || tx.type === 'credit' || tx.type === 'payment' || tx.type === 'escrow_release' || tx.type === 'escrow_refund') ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
                                </div>
                                <div style={styles.txInfo}>
                                    <div style={styles.txTitle}>{tx.description}</div>
                                    <div style={{
                                        fontWeight: '700',
                                        fontSize: '1rem',
                                        color: (tx.type === 'topup' || tx.type === 'credit' || tx.type === 'payment' || tx.type === 'escrow_release' || tx.type === 'escrow_refund') ? '#10B981' : '#EF4444'
                                    }}>
                                        {(tx.type === 'topup' || tx.type === 'credit' || tx.type === 'payment' || tx.type === 'escrow_release' || tx.type === 'escrow_refund') ? '+' : '-'} {formatRupiah(tx.amount)}
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Top Up Modal */}
            {isTopUpOpen && (
                <div style={styles.modalBackdrop} onClick={() => setIsTopUpOpen(false)}>
                    <div style={styles.modalCard} onClick={e => e.stopPropagation()}>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '0.5rem', textAlign: 'center' }}>Top Up Saldo</h3>
                        <p style={{ color: '#6B7280', fontSize: '0.875rem', textAlign: 'center', marginBottom: '1.5rem' }}>Masukkan jumlah saldo yang ingin Anda tambahkan (Demo Only)</p>

                        <div style={{ position: 'relative' }}>
                            <span style={{ position: 'absolute', left: '1rem', top: '1rem', fontSize: '1.25rem', fontWeight: '700', color: '#9CA3AF' }}>Rp</span>
                            <input
                                type="number"
                                style={styles.input}
                                value={topUpAmount}
                                onChange={e => setTopUpAmount(e.target.value)}
                                placeholder="0"
                                autoFocus
                            />
                        </div>

                        <button style={styles.submitButton} onClick={handleTopUp} disabled={loading}>
                            {loading ? "Memproses..." : "Konfirmasi Top Up"}
                        </button>
                        <button style={styles.closeButton} onClick={() => setIsTopUpOpen(false)}>
                            Batal
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
