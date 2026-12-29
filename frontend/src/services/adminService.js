import { request } from './api.js';

export const getSummary = (token) => request('/admin/summary', { token });
export const getUsers = (token) => request('/admin/users', { token });
export const setUserActive = (token, id, active) => request(`/admin/users/${id}`, { token, method: 'PATCH', body: { active } });
export const deleteUser = (token, id) => request(`/admin/users/${id}`, { token, method: 'DELETE' });
