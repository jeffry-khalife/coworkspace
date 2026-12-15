import { request } from './api.js';

export function getSpaces(filters = {}) {
  const query = new URLSearchParams(Object.entries(filters).filter(([, value]) => value));
  return request(`/spaces?${query}`);
}
export const createSpace = (token, data) => request('/spaces', { token, method: 'POST', body: data });
export const updateSpace = (token, id, data) => request(`/spaces/${id}`, { token, method: 'PUT', body: data });
export const deactivateSpace = (token, id) => request(`/spaces/${id}`, { token, method: 'DELETE' });
