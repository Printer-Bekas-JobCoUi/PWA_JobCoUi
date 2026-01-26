import { useState } from 'react';
import Header from '../components/Header';
import { MapPin } from 'lucide-react';
import { APIProvider, Map, AdvancedMarker, Pin } from '@vis.gl/react-google-maps';

const GOOGLE_MAPS_API_KEY = 'AIzaSyB41DRUbKWJHPxaFjMAwdrzWzbVKartNGg';

const nearbyJobs = [
    { id: 1, title: 'Cleaning Service', location: 'Cafe Kopi Kenangan', distance: '0.5 km', wage: '150000', lat: -6.2088, lng: 106.8456 },
    { id: 2, title: 'Tukang Kebun', location: 'Perumahan Graha Indah', distance: '1.2 km', wage: '120000', lat: -6.2100, lng: 106.8470 },
    { id: 3, title: 'Helper Gudang', location: 'PT Logistik Nusantara', distance: '2.0 km', wage: '180000', lat: -6.2120, lng: 106.8500 },
    { id: 4, title: 'Pramusaji', location: 'Restoran Padang Sederhana', distance: '2.5 km', wage: '100000', lat: -6.2060, lng: 106.8480 },
    { id: 5, title: 'Kurir Antar', location: 'Area Kemang', distance: '3.1 km', wage: '200000', lat: -6.2140, lng: 106.8520 },
];

// Center of Jakarta (user location)
const CENTER = { lat: -6.2088, lng: 106.8456 };

export default function Location() {
    const [selectedRadius, setSelectedRadius] = useState(1);

    return (
        <APIProvider apiKey={GOOGLE_MAPS_API_KEY}>
            <div style={{ minHeight: '100vh', backgroundColor: 'var(--gray-50)' }}>
                <Header />

                <div className="page-content" style={{ marginTop: '-48px', position: 'relative', zIndex: 10 }}>
                    {/* Map Card */}
                    <div className="glass-card animate-slide-up" style={{ padding: 0, overflow: 'hidden', marginBottom: '20px', position: 'relative' }}>
                        {/* Google Map */}
                        <div style={{ height: '320px', width: '100%' }}>
                            <Map
                                defaultCenter={CENTER}
                                defaultZoom={14}
                                mapId="jobcoui-map"
                                gestureHandling="greedy"
                                disableDefaultUI={false}
                                zoomControl={true}
                            >
                                {/* User Location Marker */}
                                <AdvancedMarker position={CENTER}>
                                    <Pin
                                        background="#FF6B35"
                                        glyphColor="#FFFFFF"
                                        borderColor="#FFB366"
                                        scale={1.2}
                                    />
                                </AdvancedMarker>

                                {/* Job Location Markers */}
                                {nearbyJobs.map((job) => (
                                    <AdvancedMarker
                                        key={job.id}
                                        position={{ lat: job.lat, lng: job.lng }}
                                    >
                                        <Pin
                                            background="#4ECDC4"
                                            glyphColor="#FFFFFF"
                                            borderColor="#7EDED8"
                                        />
                                    </AdvancedMarker>
                                ))}
                            </Map>
                        </div>

                        {/* Location Info Overlay */}
                        <div style={{ position: 'absolute', bottom: '16px', left: '16px', right: '16px', zIndex: 10 }}>
                            <div style={{
                                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                                backdropFilter: 'blur(4px)',
                                borderRadius: '16px',
                                padding: '16px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '12px',
                                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                            }}>
                                <div style={{
                                    width: '40px',
                                    height: '40px',
                                    background: 'linear-gradient(to bottom right, var(--accent), #7EDED8)',
                                    borderRadius: '12px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    <MapPin style={{ width: '20px', height: '20px', color: 'white' }} />
                                </div>
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <p style={{ fontWeight: 600, color: 'var(--gray-900)', margin: 0 }}>Lokasi Anda</p>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--gray-500)', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>Jakarta Pusat</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Filter Radius */}
                    <div className="hide-scrollbar" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', overflowX: 'auto' }}>
                        {['< 1 km', '< 3 km', '< 5 km', '< 10 km', 'Semua'].map((radius, i) => (
                            <button
                                key={i}
                                onClick={() => setSelectedRadius(i)}
                                className={`tab ${selectedRadius === i ? 'active' : ''}`}
                            >
                                {radius}
                            </button>
                        ))}
                    </div>

                    {/* Nearby Jobs */}
                    <div className="section-header">
                        <h2 className="section-title">📍 Lowongan Terdekat</h2>
                        <span style={{ fontSize: '0.875rem', color: 'var(--gray-500)' }}>{nearbyJobs.length} ditemukan</span>
                    </div>

                    <div>
                        {nearbyJobs.map((job, index) => (
                            <div
                                key={job.id}
                                className="stagger-item"
                                style={{
                                    animationDelay: `${index * 0.08}s`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '12px',
                                    backgroundColor: 'white',
                                    padding: '12px',
                                    borderRadius: '16px',
                                    border: '1px solid #f3f4f6',
                                    marginBottom: '12px',
                                    boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
                                }}
                            >
                                <div style={{
                                    width: '48px',
                                    height: '48px',
                                    background: 'linear-gradient(to bottom right, var(--primary), var(--secondary))',
                                    borderRadius: '12px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    flexShrink: 0,
                                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                                }}>
                                    <MapPin style={{ width: '20px', height: '20px', color: 'white' }} />
                                </div>
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <h3 style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--gray-900)', margin: 0 }}>{job.title}</h3>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--gray-500)', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{job.location}</p>
                                    <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--primary)', marginTop: '4px', margin: '4px 0 0 0' }}>
                                        Rp {parseInt(job.wage).toLocaleString('id-ID')}/hari
                                    </p>
                                </div>
                                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                                    <span style={{
                                        display: 'inline-block',
                                        background: 'linear-gradient(to right, var(--primary), var(--secondary))',
                                        color: 'white',
                                        fontSize: '0.75rem',
                                        fontWeight: 'bold',
                                        padding: '6px 12px',
                                        borderRadius: '9999px',
                                        boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
                                    }}>
                                        {job.distance}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </APIProvider>
    );
}
