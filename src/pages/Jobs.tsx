import { useEffect, useState } from 'react';
import Header from '../components/Header';
import { jobs as jobApi } from '../services/api';
import JobCard from '../components/JobCard';
import ApplyModal from '../components/ApplyModal';
import { Search, X, List, LayoutGrid, Briefcase, SearchX } from 'lucide-react';

export default function Jobs() {
    const [allJobs, setAllJobs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedJobId, setSelectedJobId] = useState<number | null>(null);
    const [activeTab, setActiveTab] = useState('Semua');
    const [searchQuery, setSearchQuery] = useState('');
    const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

    const categories = ['Semua', 'Kebersihan', 'Konstruksi', 'Pertanian', 'Maritim', 'Lainnya'];

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await jobApi.getAll();
                if (res.data.success && Array.isArray(res.data.data)) {
                    setAllJobs(res.data.data);
                }
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const filteredJobs = allJobs.filter(job => {
        const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            job.description?.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = activeTab === 'Semua' ||
            job.title.toLowerCase().includes(activeTab.toLowerCase()) ||
            job.category?.toLowerCase().includes(activeTab.toLowerCase());
        return matchesSearch && matchesCategory;
    });

    return (
        <div style={{ minHeight: '100vh', backgroundColor: 'var(--gray-50)' }}>
            <Header />

            {/* Search Box */}
            <div style={{ padding: '0 16px' }}>
                <div className="search-box">
                    <Search className="search-icon" />
                    <input
                        type="text"
                        placeholder="Cari lowongan..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={{ border: 'none', background: 'transparent', outline: 'none', flex: 1, color: 'var(--gray-700)' }}
                    />
                    {searchQuery && (
                        <button
                            onClick={() => setSearchQuery('')}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '24px',
                                height: '24px',
                                borderRadius: '9999px',
                                backgroundColor: 'var(--gray-200)',
                                border: 'none',
                                cursor: 'pointer',
                                flexShrink: 0,
                                transition: 'background-color 0.2s'
                            }}
                        >
                            <X style={{ width: '14px', height: '14px', color: 'var(--gray-500)' }} />
                        </button>
                    )}
                </div>
            </div>

            <div className="page-content" style={{ paddingTop: '16px' }}>
                {/* Stats Row */}
                <div className="animate-fade-in" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '20px' }}>
                    <div className="stats-card">
                        <div className="stats-number" style={{ color: 'var(--primary)' }}>{allJobs.length}</div>
                        <div className="stats-label">Tersedia</div>
                    </div>
                    <div className="stats-card">
                        <div className="stats-number" style={{ color: 'var(--accent)' }}>5</div>
                        <div className="stats-label">Dilamar</div>
                    </div>
                    <div className="stats-card">
                        <div className="stats-number" style={{ color: '#667EEA' }}>2</div>
                        <div className="stats-label">Aktif</div>
                    </div>
                </div>

                {/* Filter Header */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                    <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--gray-500)' }}>
                        <span style={{ fontWeight: 600, color: 'var(--gray-700)' }}>{filteredJobs.length}</span> lowongan ditemukan
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <button
                            onClick={() => setViewMode('list')}
                            style={{
                                width: '32px',
                                height: '32px',
                                borderRadius: '8px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                border: 'none',
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                                backgroundColor: viewMode === 'list' ? 'var(--primary)' : 'var(--gray-100)',
                                color: viewMode === 'list' ? 'white' : 'var(--gray-500)'
                            }}
                        >
                            <List style={{ width: '16px', height: '16px' }} />
                        </button>
                        <button
                            onClick={() => setViewMode('grid')}
                            style={{
                                width: '32px',
                                height: '32px',
                                borderRadius: '8px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                border: 'none',
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                                backgroundColor: viewMode === 'grid' ? 'var(--primary)' : 'var(--gray-100)',
                                color: viewMode === 'grid' ? 'white' : 'var(--gray-500)'
                            }}
                        >
                            <LayoutGrid style={{ width: '16px', height: '16px' }} />
                        </button>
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
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {loading ? (
                        <>
                            <div className="skeleton rounded-xl" style={{ height: '180px' }} />
                            <div className="skeleton rounded-xl" style={{ height: '180px' }} />
                            <div className="skeleton rounded-xl" style={{ height: '180px' }} />
                        </>
                    ) : filteredJobs.length > 0 ? (
                        filteredJobs.map((job, index) => (
                            <div
                                key={job.id}
                                className="stagger-item"
                                style={{ animationDelay: `${index * 0.05}s`, marginBottom: '4px' }}
                            >
                                <JobCard job={job} onApply={id => setSelectedJobId(id)} />
                            </div>
                        ))
                    ) : (
                        <div style={{ textAlign: 'center', padding: '48px 24px' }}>
                            <div style={{ marginBottom: '16px' }}>
                                {searchQuery ? <SearchX size={40} style={{ color: 'var(--gray-400)', margin: '0 auto' }} /> : <Briefcase size={40} style={{ color: 'var(--gray-400)', margin: '0 auto' }} />}
                            </div>
                            <h3 style={{ fontSize: '1.125rem', fontWeight: 'bold', color: 'var(--gray-900)', marginBottom: '4px', margin: '0 0 4px 0' }}>
                                {searchQuery ? 'Tidak Ditemukan' : 'Belum Ada Lowongan'}
                            </h3>
                            <p style={{ fontSize: '0.875rem', color: 'var(--gray-500)', margin: 0 }}>
                                {searchQuery
                                    ? `Tidak ada hasil untuk "${searchQuery}"`
                                    : 'Cek kembali nanti ya!'}
                            </p>
                            {searchQuery && (
                                <button
                                    onClick={() => setSearchQuery('')}
                                    style={{
                                        marginTop: '16px',
                                        padding: '10px 20px',
                                        borderRadius: '12px',
                                        backgroundColor: 'var(--gray-100)',
                                        border: 'none',
                                        color: 'var(--gray-700)',
                                        fontWeight: 600,
                                        cursor: 'pointer'
                                    }}
                                >
                                    Reset Pencarian
                                </button>
                            )}
                        </div>
                    )}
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
