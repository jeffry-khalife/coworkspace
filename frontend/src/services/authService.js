import { request } from './api.js';

export const login = (credentials) => request('/auth/login', { method: 'POST', body: credentials });
export const register = (data) => request('/auth/register', { method: 'POST', body: data });
export const verifyEmail = (token) => request('/auth/verify', { method: 'POST', body: { token } });
export const forgotPassword = (email) => request('/auth/forgot-password', { method: 'POST', body: { email } });
export const resetPassword = (token, password) => request('/auth/reset-password', { method: 'POST', body: { token, password } });
export const getMe = (token) => request('/auth/me', { token });
