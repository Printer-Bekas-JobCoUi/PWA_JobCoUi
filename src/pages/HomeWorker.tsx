import { useEffect, useState } from 'react';
import Header from '../components/Header';
import { jobs as jobApi } from '../services/api';
import RecommendCard from '../components/RecommendCard';
import JobCard from '../components/JobCard';
import ApplyModal from '../components/ApplyModal';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Search, SlidersHorizontal, Lightbulb, ChevronRight, ClipboardList, SearchX, Target, Sparkles } from 'lucide-react';
import { users as userApi } from '../services/api';

export default function HomeWorker() {
    const { } = useAuth();
    const [recentJobs, setRecentJobs] = useState<any[]>([]);
    const [recommendedJobs, setRecommendedJobs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedJobId, setSelectedJobId] = useState<number | null>(null);
    const [workerStats, setWorkerStats] = useState<any>(null);
    const categories = ['Semua', 'Kebersihan', 'Konstruksi', 'Pertanian', 'Maritim'];

    useEffect(() => {
        const fetchAll = () => {
            fetchStats();
            fetchJobs();
        };

        fetchAll();

        // Refresh when window gets focus
        window.addEventListener('focus', fetchAll);
        return () => window.removeEventListener('focus', fetchAll);
    }, []);

    const fetchStats = async () => {
        try {
            const res = await userApi.getStats();
            if (res.data.success) {
                setWorkerStats(res.data.data);
            }
        } catch (e) {
            console.error(e);
        }
    };

    const fetchJobs = async () => {
        try {
            const res = await jobApi.getAll();
            if (res.data.success && Array.isArray(res.data.data)) {
                const recs: any[] = [];
                const recent: any[] = [];

                const sevenDaysAgo = new Date();
                sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

                res.data.data.forEach((job: any) => {
                    const jobDate = new Date(job.createdAt);
                    if (jobDate >= sevenDaysAgo) {
                        recent.push(job);
                    } else {
                        recs.push(job);
                    }
                });

                recent.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

                setRecommendedJobs(recs.slice(0, 5));
                setRecentJobs(recent);
            }
        } catch (e) {
            console.error("Failed to load jobs", e);
        } finally {
            setLoading(false);
        }
    };

    const formatTime = (dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

        if (diffInSeconds < 60) return 'Baru saja';
        if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} menit yang lalu`;
        if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} jam yang lalu`;
        return date.toLocaleDateString('id-ID');
    };

    const [activeTab, setActiveTab] = useState('Semua');

    const filteredJobs = activeTab === 'Semua'
        ? recentJobs
        : recentJobs.filter(job =>
            job.title.toLowerCase().includes(activeTab.toLowerCase()) ||
            job.category?.toLowerCase().includes(activeTab.toLowerCase())
        );

    return (
        <div style={{ minHeight: '100vh', backgroundColor: 'var(--gray-50)' }}>
            <Header />

            {/* Search Box */}
            <div className="search-box">
                <Search className="search-icon" />
                <input type="text" placeholder="Cari pekerjaan impianmu..." style={{ border: 'none', background: 'transparent', outline: 'none', flex: 1, color: 'var(--gray-700)' }} />
                <button style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '36px',
                    height: '36px',
                    borderRadius: '12px',
                    backgroundColor: 'var(--gray-100)',
                    border: 'none',
                    cursor: 'pointer',
                    flexShrink: 0,
                    transition: 'background-color 0.2s'
                }}>
                    <SlidersHorizontal style={{ width: '20px', height: '20px', color: 'var(--gray-500)' }} />
                </button>
            </div>

            <div className="page-content" style={{ paddingTop: '24px' }}>
                {/* Quick Stats */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '24px' }}>
                    <div className="stats-card">
                        <div className="stats-number" style={{ color: 'var(--primary)' }}>
                            {recommendedJobs.length + recentJobs.length}
                        </div>
                        <div className="stats-label">Tersedia</div>
                    </div>
                    <div className="stats-card">
                        <div className="stats-number" style={{ color: 'var(--accent)' }}>{workerStats?.applicationsCount || 0}</div>
                        <div className="stats-label">Dilamar</div>
                    </div>
                    <div className="stats-card">
                        <div className="stats-number" style={{ color: '#667EEA' }}>{workerStats?.activeCount || 0}</div>
                        <div className="stats-label">Aktif</div>
                    </div>
                </div>

                {/* Tips Card */}
                <div className="glass-card animate-fade-in" style={{ padding: '16px', marginBottom: '24px', display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                    <div style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '12px',
                        background: 'linear-gradient(to bottom right, var(--primary), var(--secondary))',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                    }}>
                        <Lightbulb style={{ color: 'white', width: '24px', height: '24px' }} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--gray-700)', fontWeight: 500 }}>Tips Hari Ini</p>
                        <p style={{ margin: '2px 0 0 0', fontSize: '0.75rem', color: 'var(--gray-500)' }}>
                            Lengkapi profilmu untuk meningkatkan peluang diterima kerja hingga 80%!
                        </p>
                    </div>
                    <button style={{
                        padding: 0,
                        backgroundColor: 'transparent',
                        border: 'none',
                        color: 'var(--primary)',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        flexShrink: 0
                    }}>
                        Lengkapi
                    </button>
                </div>

                {/* RECOMMENDATIONS */}
                <div className="section-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Target style={{ width: '20px', height: '20px', color: '#EF4444' }} />
                        <h2 className="section-title">Rekomendasi Untukmu</h2>
                    </div>
                    <Link to="/jobs" style={{ textDecoration: 'none' }} className="section-link">
                        Lihat Semua
                        <ChevronRight className="w-4 h-4" />
                    </Link>
                </div>

                <div className="recommend-slider">
                    {loading ? (
                        <>
                            <div className="skeleton flex-shrink-0 rounded-xl" style={{ minWidth: '260px', height: '280px' }} />
                            <div className="skeleton flex-shrink-0 rounded-xl" style={{ minWidth: '260px', height: '280px' }} />
                        </>
                    ) : recommendedJobs.length > 0 ? (
                        recommendedJobs.map(job => (
                            <RecommendCard key={job.id} job={job} onApply={id => setSelectedJobId(id)} />
                        ))
                    ) : (
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', padding: '32px 0' }}>
                            <div style={{ textAlign: 'center' }}>
                                <SearchX style={{ width: '40px', height: '40px', color: 'var(--gray-300)', margin: '0 auto 8px' }} />
                                <p style={{ color: 'var(--gray-400)', fontSize: '0.875rem', margin: 0 }}>Belum ada rekomendasi</p>
                            </div>
                        </div>
                    )}
                </div>

                {/* RECENT JOBS */}
                <div className="section-header" style={{ marginTop: '24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Sparkles style={{ width: '20px', height: '20px', color: 'var(--primary)' }} />
                        <h2 className="section-title">Lowongan Terbaru</h2>
                    </div>
                </div>

                {/* Category Tabs */}
                <div className="category-tabs" style={{ marginBottom: '20px' }}>
                    {categories.map(cat => (
                        <button
                            key={cat}
                            className={`tab ${activeTab === cat ? 'active' : ''}`}
                            onClick={() => setActiveTab(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Job List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {loading ? (
                        <>
                            <div className="skeleton rounded-xl" style={{ height: '180px' }} />
                            <div className="skeleton rounded-xl" style={{ height: '180px' }} />
                        </>
                    ) : filteredJobs.length > 0 ? (
                        filteredJobs.map((job, index) => (
                            <div key={job.id} style={{ animationDelay: `${index * 0.05}s`, marginBottom: '16px' }} className="stagger-item">
                                <JobCard job={job} onApply={(id: number) => setSelectedJobId(id)} />
                            </div>
                        ))
                    ) : (
                        <div style={{ textAlign: 'center', padding: '32px 24px' }} className="empty-state">
                            <div style={{ marginBottom: '16px' }}>
                                <ClipboardList style={{ width: '40px', height: '40px', color: 'var(--gray-400)', margin: '0 auto' }} />
                            </div>
                            <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold', color: 'var(--gray-900)', marginBottom: '4px', margin: '0 0 4px 0' }}>Belum Ada Lowongan</h3>
                            <p style={{ fontSize: '0.875rem', color: 'var(--gray-500)', margin: 0 }}>
                                {activeTab === 'Semua'
                                    ? 'Cek kembali nanti ya!'
                                    : `Tidak ada lowongan untuk kategori ${activeTab}`}
                            </p>
                        </div>
                    )}
                </div>

                {/* Recent Activity Section */}
                <div style={{ marginTop: '32px', padding: '24px', backgroundColor: 'white', borderRadius: '24px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)', border: '1px solid var(--gray-100)' }}>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold', color: 'var(--gray-900)', marginBottom: '16px', margin: '0 0 16px 0' }}>Aktivitas Terbaru</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {workerStats?.recentActivity?.length > 0 ? (
                            workerStats.recentActivity.map((act: any) => (
                                <div key={act.id} style={{ display: 'flex', gap: '12px' }}>
                                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--primary)', marginTop: '6px', flexShrink: 0 }} />
                                    <div>
                                        <p style={{ fontSize: '0.875rem', fontWeight: '500', color: 'var(--gray-700)', margin: 0 }}>{act.message}</p>
                                        <p style={{ fontSize: '0.75rem', color: 'var(--gray-400)', marginTop: '2px', margin: '2px 0 0 0' }}>{formatTime(act.createdAt)}</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div style={{ textAlign: 'center', padding: '16px' }}>
                                <p style={{ color: 'var(--gray-400)', fontSize: '0.875rem', margin: 0 }}>Belum ada aktivitas terbaru.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <ApplyModal
                isOpen={!!selectedJobId}
                jobId={selectedJobId}
                onClose={() => setSelectedJobId(null)}
            />
        </div>
    );
}
