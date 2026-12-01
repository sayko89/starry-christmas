// The advent post box: what goes into the link comes back out, and letters open on their day.
import test from 'node:test';
import assert from 'node:assert/strict';
import { DAYS, NOTES, boxYear, decodeBox, encodeBox, isOpen, noteFor, skyMoment } from '../js/advent.js';

const box = {
  to: 'Ayşe', from: 'Mehmet', place: 'Samsun, Türkiye', lat: 41.28, lon: 36.34, tz: 'Europe/Istanbul',
  year: 2026, lang: 'tr', notes: Array.from({ length: DAYS }, (_, i) => (i % 3 ? '' : `Gün ${i + 1}: çok özel bir not, ğüşiöç ✓`)),
};

test('a box survives the trip through the link', async () => {
  const text = await encodeBox(box);
  assert.match(text, /^[A-Za-z0-9_-]+$/, 'only URL-safe characters');
  const back = await decodeBox(text);
  assert.deepEqual(back, { ...box, opening: 'envelope', lock: 'daily', world: 'classic' });
});

test('24 full notes still make a link of reasonable length', async () => {
  const full = { ...box, notes: NOTES.tr.map((n) => `${n} ${n}`) };
  const text = await encodeBox(full);
  assert.ok(text.length < 3000, `${text.length} characters`);
  assert.deepEqual((await decodeBox(text)).notes, full.notes);
});

test('empty notes fall back to the ready-made ones', () => {
  assert.equal(noteFor(box, 1), 'Gün 1: çok özel bir not, ğüşiöç ✓');
  assert.equal(noteFor(box, 2), NOTES.tr[1]);
  assert.equal(NOTES.tr.length, DAYS);
  assert.equal(NOTES.en.length, DAYS);
});

test('letters open on their own day, by the local calendar', () => {
  assert.equal(isOpen(box, 1, new Date(2026, 10, 30, 23, 59)), false);
  assert.equal(isOpen(box, 1, new Date(2026, 11, 1, 0, 0)), true);
  assert.equal(isOpen(box, 5, new Date(2026, 11, 4, 22)), false);
  assert.equal(isOpen(box, 24, new Date(2026, 11, 24, 8)), true);
  assert.equal(isOpen(box, 24, new Date(2026, 10, 1), true), true, 'preview opens everything');
});

test('each letter has its evening; the last one is Christmas midnight', () => {
  assert.deepEqual(skyMoment(box, 3), { y: 2026, m: 12, d: 3, h: 21, min: 0 });
  assert.deepEqual(skyMoment(box, 24), { y: 2026, m: 12, d: 25, h: 0, min: 0 });
});

test('the box is for this December until Christmas has passed', () => {
  assert.equal(boxYear(new Date(2026, 10, 30)), 2026);
  assert.equal(boxYear(new Date(2026, 11, 20)), 2026);
  assert.equal(boxYear(new Date(2026, 11, 27)), 2027);
});

test('styles survive the link, old links get defaults, open lock opens everything', async () => {
  const { encodeBox: enc, decodeBox: dec, isOpen: open, untilParts } = await import('../js/advent.js');
  const base = { to: 'A', from: 'B', place: 'Samsun, Türkiye', lat: 41.28, lon: 36.34, tz: 'Europe/Istanbul', year: 2026, lang: 'tr', notes: [] };
  const box = await dec(await enc({ ...base, opening: 'globe', lock: 'open', world: 'aurora' }));
  assert.equal(box.opening, 'globe');
  assert.equal(box.lock, 'open');
  assert.equal(box.world, 'aurora');
  assert.ok(open(box, 24, new Date(2026, 10, 1)));
  const plain = await dec(await enc(base));
  assert.deepEqual([plain.opening, plain.lock, plain.world], ['envelope', 'daily', 'classic']);
  assert.ok(!open(plain, 24, new Date(2026, 11, 23)));
  assert.deepEqual(untilParts(new Date(2026, 11, 2), new Date(2026, 11, 1, 10, 30)), { d: 0, h: 13, m: 30 });
});
