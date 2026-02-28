const BASE_URL = 'http://127.0.0.1:8000/api';

const api = {
    async register(userData) {
        const response = await fetch(`${BASE_URL}/users/register/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData),
        });

        const data = await response.json();
        if (!response.ok) {
            throw new Error(JSON.stringify(data) || 'Registration failed');
        }
        return data;
    },

    async login(credentials) {
        const response = await fetch(`${BASE_URL}/users/login/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(credentials),
        });

        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.detail || 'Login failed');
        }

        // Store tokens
        localStorage.setItem('access_token', data.access);
        localStorage.setItem('refresh_token', data.refresh);
        return data;
    },

    async getMe() {
        const token = localStorage.getItem('access_token');
        const response = await fetch(`${BASE_URL}/users/me/`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
        });
        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.detail || 'Failed to fetch user info');
        }
        return data; // { id, username, email, is_staff, is_superuser, ... }
    },

    async getUsers() {
        const token = localStorage.getItem('access_token');
        const response = await fetch(`${BASE_URL}/users/users/`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
        });
        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.detail || 'Failed to fetch users');
        }
        return data;
    },

    async toggleStaff(userId) {
        const token = localStorage.getItem('access_token');
        const response = await fetch(`${BASE_URL}/users/users/${userId}/toggle-staff/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
        });
        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.error || 'Failed to toggle staff status');
        }
        return data;
    },

    async updateProfile(formData) {
        const token = localStorage.getItem('access_token');
        const response = await fetch(`${BASE_URL}/users/me/`, {
            method: 'PATCH',
            headers: {
                'Authorization': `Bearer ${token}`,
                // Don't set Content-Type for FormData, browser does it with boundary
            },
            body: formData,
        });
        const data = await response.json();
        if (!response.ok) {
            throw new Error(JSON.stringify(data) || 'Failed to update profile');
        }
        return data;
    },

    async deleteUser(userId) {
        const token = localStorage.getItem('access_token');
        const response = await fetch(`${BASE_URL}/users/users/${userId}/delete/`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
        });
        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.error || 'Failed to delete user');
        }
        return data;
    },

    logout() {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
    },

    getAccessToken() {
        return localStorage.getItem('access_token');
    }
};

export default api;
