import React, { createContext, useContext, useEffect, useState } from 'react';
import { auth } from '../services/api';

interface User {
    id: number;
    name: string;
    email: string;
    role: 'worker' | 'employer';
    kycStatus?: string;
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    login: (token: string, user: User) => void;
    logout: () => void;
    refreshUser: () => Promise<void>;
    loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const initAuth = async () => {
            const storedUser = auth.getUser();
            if (storedUser) {
                setUser(storedUser);
            }
            setLoading(false);
        };
        initAuth();
    }, []);

    const login = (token: string, userData: User) => {
        localStorage.setItem('auth_token', token);
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
    };

    const logout = () => {
        auth.logout();
        setUser(null);
        window.location.href = '/'; // Reset to landing
    };

    const refreshUser = async () => {
        try {
            const res = await auth.me();
            if (res.data.success) {
                setUser(res.data.data);
                localStorage.setItem('user', JSON.stringify(res.data.data));
            }
        } catch (e) {
            console.error("Failed to refresh user", e);
        }
    }

    return (
        <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout, refreshUser, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within an AuthProvider');
    return context;
};
