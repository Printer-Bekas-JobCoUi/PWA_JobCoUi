import { Outlet, useLocation } from 'react-router-dom';
import BottomNav from './BottomNav';
import { useEffect } from 'react';

export default function Layout() {
    const location = useLocation();

    // Hide navbar on public/auth pages and chat room
    const hideNavbar = ['/', '/landing', '/login', '/register'].includes(location.pathname) ||
        location.pathname.startsWith('/chat/');

    // Scroll to top on route change
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location.pathname]);

    return (
        <div className="app-wrapper">
            <Outlet />
            {!hideNavbar && <BottomNav />}
        </div>
    );
}
