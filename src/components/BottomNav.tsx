import { Link, useLocation } from 'react-router-dom';
import { Home, Briefcase, User, PieChart, FileCheck, Wallet } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const workerNav = [
    {
        path: '/home',
        label: 'Beranda',
        icon: <Home />,
    },
    {
        path: '/jobs',
        label: 'Kerja',
        icon: <Briefcase />,
    },
    {
        path: '/contracts',
        label: 'Kontrak',
        icon: <FileCheck />,
    },
    {
        path: '/wallet',
        label: 'Dompet',
        icon: <Wallet />,
    },
    {
        path: '/profile',
        label: 'Akun',
        icon: <User />,
    },
];

const employerNav = [
    {
        path: '/home',
        label: 'Beranda',
        icon: <PieChart />,
    },
    {
        path: '/my-jobs',
        label: 'Job',
        icon: <Briefcase />,
    },
    {
        path: '/wallet',
        label: 'Dompet',
        icon: <Wallet />,
    },
    {
        path: '/profile',
        label: 'Profil',
        icon: <User />,
    },
];

export default function BottomNav() {
    const location = useLocation();
    const { user } = useAuth();

    const navItems = user?.role === 'employer' ? employerNav : workerNav;

    return (
        <nav className="bottom-nav">
            {navItems.map(item => {
                const isActive = location.pathname === item.path;
                return (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`nav-item ${isActive ? 'active' : ''}`}
                    >
                        {item.icon}
                        <span>{item.label}</span>
                    </Link>
                );
            })}
        </nav>
    );
}
