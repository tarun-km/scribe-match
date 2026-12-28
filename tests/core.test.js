'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const C = require('../app/core.js');
const seed = require('../app/data.js');

const TODAY = '2027-02-01';
const EXAM = '2027-03-10';
const req = (o) => ({ id: 'R', examType: 'cbse', route: 'own', level: 10, subject: 'maths', language: 'hi', city: 'Pune',
  date: EXAM, duration: 180, status: 'open', scribe: null, backup: null, declined: [], sent: {}, ...o });
const vol = (o) => ({ id: 'V1', level: 9, studying: true, city: 'Pune', subjects: ['maths'], languages: ['hi'],
  from: '2027-01-01', to: '2027-04-30', minor: true, guardianOk: true, vetted: true, came: 0, missed: 0, ...o });
const range = (o) => { const r = C.levelRule(req(o)); return [r.min, r.max]; };

test('CBSE own scribe is one step BELOW the student, never above', () => {
  assert.deepEqual(range({ level: 10 }), [9, 9]);
  assert.deepEqual(range({ level: 12 }), [11, 11]);
  assert.ok(C.check(req(), vol()).ok);
  assert.deepEqual(C.check(req(), vol({ level: 11 })).reasons, ['levelHigh']);
  assert.deepEqual(C.check(req(), vol({ level: 10 })).reasons, ['levelHigh']);
});

test('CBSE centre scribe has passed Class 10 but not more than the exam level', () => {
  const r = req({ route: 'centre', level: 12 });
  assert.deepEqual(C.check(r, vol({ level: 10 })).reasons, ['levelLow']); // still in Class 10
  assert.ok(C.check(r, vol({ level: 11 })).ok);
  assert.ok(C.check(r, vol({ level: 13 })).ok); // passed 12, now in degree year 1
  assert.deepEqual(C.check(r, vol({ level: 14 })).reasons, ['levelHigh']);
});

test('competitive exam range matches the three worked examples in the 2025 memo', () => {
  assert.deepEqual(range({ examType: 'competitive', level: 12 }), [9, 10]);  // JEE Main
  assert.deepEqual(range({ examType: 'competitive', level: 15 }), [12, 13]); // SSC CGL
  assert.deepEqual(range({ examType: 'competitive', level: 17 }), [14, 15]); // NET / GATE
});

test('unknown boards are marked unverified, and a coordinator can set the range', () => {
  assert.equal(C.levelRule(req({ examType: 'other' })).source, 'unverified');
  const r = req({ override: { min: 11, max: 13 } });
  assert.ok(C.check(r, vol({ level: 12 })).ok);
  assert.equal(C.levelRule(r).source, 'override');
});

test('each rule rejects with its own reason', () => {
  const cases = {
    notVetted: { vetted: false }, noGuardian: { guardianOk: false }, city: { city: 'Delhi' },
    language: { languages: ['en'] }, levelHigh: { level: 12 }, levelLow: { level: 8 },
    dates: { to: '2027-03-09' }, subject: { subjects: ['hindi'] }
  };
  for (const [why, o] of Object.entries(cases)) assert.deepEqual(C.check(req(), vol(o)).reasons, [why], why);
  assert.deepEqual(C.check(req({ declined: ['V1'] }), vol()).reasons, ['declined']);
});

test('exam on the first or last free day is allowed, and city ignores case and spaces', () => {
  assert.ok(C.check(req(), vol({ from: EXAM, to: EXAM, city: '  pune ' })).ok);
});

test('a new subject is only a note when it has no special symbols', () => {
  const c = C.check(req({ subject: 'social' }), vol());
  assert.ok(c.ok);
  assert.ok(c.notes.includes('subjectNew'));
});

test('nobody is booked twice on one day, but closed requests free them', () => {
  const other = req({ id: 'R2', backup: { id: 'V1', state: 'invited' } });
  assert.deepEqual(C.check(req(), vol(), [other]).reasons, ['busy']);
  assert.ok(C.check(req(), vol(), [{ ...other, status: 'closed' }]).ok);
  assert.ok(C.check(req(), vol(), [{ ...other, date: '2027-03-11' }]).ok);
});

test('offers rank by subject, then reliability, then id; near misses come first', () => {
  const vs = [vol({ id: 'C' }), vol({ id: 'B', came: 5 }), vol({ id: 'A' }), vol({ id: 'D', came: 9, subjects: ['hindi'] }),
    vol({ id: 'Y', city: 'X', vetted: false }), vol({ id: 'Z', vetted: false })];
  const m = C.match(req({ subject: 'social' }), vs.map((v) => (v.id === 'D' ? v : { ...v, subjects: ['social'] })), []);
  assert.deepEqual(m.offers.map((o) => o.id), ['B', 'A', 'C', 'D']);
  assert.deepEqual(m.rejected.map((o) => o.id), ['Z', 'Y']);
});

test('invite, accept, brief; input is never changed', () => {
  const r0 = req();
  const r1 = C.invite(r0, vol(), 'scribe', []);
  assert.equal(r0.scribe, null);
  assert.equal(C.phase(r1), 'invited');
  assert.throws(() => C.setBriefed(r1));
  const r2 = C.accept(r1, 'scribe');
  assert.equal(C.phase(r2), 'confirmed');
  assert.equal(C.phase(C.setBriefed(r2)), 'ready');
  assert.throws(() => C.invite(r2, vol(), 'backup', []), /already/);
  assert.throws(() => C.invite(r2, vol({ id: 'V2' }), 'scribe', []), /taken/);
  assert.throws(() => C.invite(r0, vol({ level: 12 }), 'scribe', []), /eligible/);
});

test('a confirmed backup moves up when the scribe drops out; an invited one does not', () => {
  const base = req({ scribe: { id: 'V1', state: 'confirmed', briefed: true }, sent: { 14: true } });
  const up = C.drop({ ...base, backup: { id: 'V2', state: 'confirmed', briefed: false } }, 'scribe');
  assert.equal(up.scribe.id, 'V2');
  assert.equal(up.backup, null);
  assert.deepEqual(up.declined, ['V1']);
  assert.deepEqual(up.sent, {});
  assert.equal(C.phase(up), 'confirmed'); // must be briefed again
  const wait = C.drop({ ...base, backup: { id: 'V2', state: 'invited' } }, 'scribe');
  assert.equal(wait.scribe, null);
});

test('reminders: one due at a time, late ones skipped, none without a confirmed scribe', () => {
  const r = req({ scribe: { id: 'V1', state: 'confirmed' } });
  const states = (x, day) => C.reminders(x, day).map((y) => y.state);
  assert.deepEqual(states(r, '2027-02-01'), ['later', 'later', 'later', 'later']);
  assert.deepEqual(states(r, '2027-02-24'), ['due', 'later', 'later', 'later']);
  assert.deepEqual(states(r, '2027-03-08'), ['skipped', 'skipped', 'due', 'later']);
  assert.deepEqual(states(C.markSent(r, 2), '2027-03-08'), ['skipped', 'skipped', 'sent', 'later']);
  assert.ok(!states(r, '2027-03-11').includes('due'));
  assert.deepEqual(C.reminders(req(), TODAY), []);
});

test('urgent means under 14 days without a confirmed scribe', () => {
  assert.equal(C.isUrgent(req(), '2027-02-24'), false); // exactly 14
  assert.equal(C.isUrgent(req(), '2027-02-25'), true);
  assert.equal(C.isUrgent(req({ scribe: { id: 'V1', state: 'confirmed' } }), '2027-03-09'), false);
});

test('closing updates reliability once', () => {
  const r = req({ scribe: { id: 'V1', state: 'confirmed' } });
  assert.equal(C.reliability(vol()), 0.5);
  const good = C.close(r, vol(), true, 5);
  assert.equal(good.volunteer.came, 1);
  assert.ok(C.reliability(good.volunteer) > 0.5);
  const bad = C.close(r, vol(), false, 5);
  assert.equal(bad.request.outcome.stars, null);
  assert.ok(C.reliability(bad.volunteer) < 0.5);
  assert.throws(() => C.close(good.request, vol(), true));
});

test('extra time matches the CBSE table', () => {
  assert.deepEqual([180, 150, 120, 90].map(C.extraMinutes), [60, 50, 40, 30]);
});

test('dates: leap days, year ends and nonsense', () => {
  assert.equal(C.addDays('2028-02-28', 1), '2028-02-29');
  assert.equal(C.daysBetween('2026-12-31', '2027-01-01'), 1);
  for (const bad of ['2027-02-30', '', undefined, 'soon']) assert.equal(C.isDate(bad), false);
});

test('forms report missing answers', () => {
  assert.deepEqual(Object.keys(C.validateRequest({}, TODAY)).sort(), ['city', 'consent', 'date', 'language', 'level', 'subject']);
  assert.equal(C.validateRequest({ date: '2027-01-31' }, TODAY).date, 'pastDate');
  const v = { name: 'A', city: 'Pune', level: 9, subjects: ['maths'], languages: ['hi'], from: TODAY, to: EXAM, minor: true, promise: true };
  assert.deepEqual(C.validateVolunteer(v), { guardianOk: 'needGuardian' });
  assert.deepEqual(C.validateVolunteer({ ...v, guardianOk: true }), {});
  assert.equal(C.validateVolunteer({ ...v, to: '2027-01-01' }).to, 'dateOrder');
});

test('demo data gives a usable demo on any day', () => {
  for (const day of [TODAY, '2028-02-29', '2026-12-31']) {
    const s = seed(day);
    const by = (id) => C.match(s.requests.find((r) => r.id === id), s.volunteers, s.requests);
    assert.deepEqual(by('R-101').offers.map((o) => o.id), ['V01', 'V02']);
    assert.equal(by('R-102').offers.length, 2);
    assert.equal(by('R-104').offers.length, 1);
    assert.deepEqual(C.stats(s.requests, day), { need: 3, urgent: 1, ready: 1, due: 1 });
  }
});
