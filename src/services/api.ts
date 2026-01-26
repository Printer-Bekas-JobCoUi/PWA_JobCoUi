import axios from 'axios';

// Update BASE_URL to port 3001
const BASE_URL = `http://${window.location.hostname}:3001/api`;

const api = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
});

// Interceptor for Auth Token
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const auth = {
    login: async (email: string, password: string) => {
        const res = await api.post('/auth/login', { email, password });
        const data = res.data.success ? res.data.data : res.data;
        if (data.token) {
            localStorage.setItem('auth_token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
        }
        return data;
    },
    register: async (name: string, email: string, password: string, role: string, facePhoto?: string, ktpPhoto?: string) => {
        const res = await api.post('/auth/register', { name, email, password, role, facePhoto, ktpPhoto });
        const data = res.data.success ? res.data.data : res.data;
        if (data.token) {
            localStorage.setItem('auth_token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
        }
        return data;
    },
    me: async () => {
        return api.get('/auth/me');
    },
    logout: () => {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user');
    },
    getUser: () => {
        const u = localStorage.getItem('user');
        return u ? JSON.parse(u) : null;
    }
};

export const jobs = {
    getAll: async (params: any = {}) => api.get('/jobs', { params }),
    getById: async (id: string | number) => api.get(`/jobs/${id}`),
    apply: async (jobId: string | number, coverLetter: string) => api.post(`/jobs/${jobId}/apply`, { coverLetter }),

    // Employer Methods
    create: async (data: any) => api.post('/jobs', data),
    getMyJobs: async () => api.get('/jobs/me'),
    update: async (id: string | number, data: any) => api.patch(`/jobs/${id}`, data),
    publish: async (id: string | number) => api.post(`/jobs/${id}/publish`, {}),
    close: async (id: string | number) => api.post(`/jobs/${id}/close`, {}),
    cancel: async (id: string | number) => api.post(`/jobs/${id}/cancel`, {}),
    delete: async (id: string | number) => api.delete(`/jobs/${id}`),
};

export const wallet = {
    get: async () => api.get('/wallet/me'),
    getTransactions: async () => api.get('/wallet/tx'),
    topUp: async (amount: number) => api.post('/wallet/topup', { amount }),
};

export const applications = {
    create: async (jobId: string | number, message: string) => api.post(`/jobs/${jobId}/apply`, { coverLetter: message }),
    getByJob: async (jobId: string | number) => api.get(`/jobs/${jobId}/applications`),
    accept: async (applicationId: string | number) => api.post(`/applications/${applicationId}/accept`, {}),
    reject: async (applicationId: string | number) => api.post(`/applications/${applicationId}/reject`, {}),
};

export const contracts = {
    getAll: async () => api.get('/contracts'),
    getById: async (id: string | number) => api.get(`/contracts/${id}`),
    approve: async (id: string | number) => api.post(`/contracts/${id}/approve`, {}),
    fund: async (id: string | number) => api.post(`/contracts/${id}/fund`, {}),
    start: async (id: string | number) => api.post(`/contracts/${id}/start`, {}),
    complete: async (id: string | number) => api.post(`/contracts/${id}/complete`, {}),
    approvePay: async (id: string | number) => api.post(`/contracts/${id}/approve-pay`, {}),
    rate: async (id: string | number, score: number, review: string) => api.post(`/contracts/${id}/rate`, { score, review }),
};

export const messages = {
    getChats: async () => api.get('/messages'),
    getConversation: async (otherUserId: number | string) => api.get(`/messages/${otherUserId}`),
    send: async (receiverId: number | string, content: string) => api.post('/messages', { receiverId, content }),
};

export const notifications = {
    getAll: async () => api.get('/notifications'),
    markRead: async (id: number | string) => api.post(`/notifications/${id}/read`, {}),
    markReadAll: async () => api.post('/notifications/read-all', {}),
};

export const users = {
    getStats: async () => api.get('/users/stats'),
};

export default api;
