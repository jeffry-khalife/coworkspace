import { request } from './api.js';

export const getBookings = (token) => request('/bookings', { token });
export const getAvailability = (from, to) =>
  request(`/availability?${new URLSearchParams({ from: from.toISOString(), to: to.toISOString() })}`);
export const createBooking = (token, data) => request('/bookings', { token, method: 'POST', body: data });
export const updateBooking = (token, id, data) => request(`/bookings/${id}`, { token, method: 'PUT', body: data });
export const cancelBooking = (token, id) => request(`/bookings/${id}`, { token, method: 'DELETE' });
