import test from 'node:test';
import assert from 'node:assert/strict';
import { isValidBooking, isValidRepeat } from '../../src/utils/bookingRules.js';

const now = new Date('2026-12-01T08:00:00Z');

test('une réservation future avec une fin après le début est valide', () => {
  assert.equal(isValidBooking('2026-12-01T10:00:00Z', '2026-12-01T11:00:00Z', now), true);
});

test('une réservation dont la fin précède le début est refusée', () => {
  assert.equal(isValidBooking('2026-12-01T11:00:00Z', '2026-12-01T10:00:00Z', now), false);
});

test('une réservation dans le passé est refusée', () => {
  assert.equal(isValidBooking('2026-11-30T10:00:00Z', '2026-11-30T11:00:00Z', now), false);
});

test('une date invalide est refusée', () => {
  assert.equal(isValidBooking('date invalide', 'date invalide', now), false);
});

test('la répétition va de 1 à 4 semaines', () => {
  assert.deepEqual([0, 1, 4, 5, 2.5, 'abc'].map(isValidRepeat), [false, true, true, false, false, false]);
});
