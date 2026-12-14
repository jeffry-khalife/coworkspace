import { request } from './api.js';

export const updateProfile = (token, data) => request('/auth/profile', { token, method: 'PUT', body: data });
