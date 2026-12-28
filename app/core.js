/* Scribe Saathi core logic. No DOM, no storage, no text: only rules.
 * Works as a plain <script> (file:// included) and as a Node module for tests.
 *
 * Study levels: 9-12 = school class, 13-15 = degree year 1-3, 16-17 = postgraduate year 1-2.
 * A volunteer's `level` is the year they are in now, or the last one they finished.
 *
 * DRAFT: the eligibility rules are our reading of the sources named in
 * docs/mvp/02-landscape.md. The exam body has the final say.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Core = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var LEAD_DAYS = 14;
  var REMINDER_DAYS = [14, 7, 2, 1];
  // Subjects with special terms and symbols: the scribe must know them.
  var TECHNICAL = ['maths', 'science', 'physics', 'chemistry', 'biology', 'accounts', 'computer'];

  function toUtc(iso) {
    var p = iso.split('-');
    return Date.UTC(+p[0], +p[1] - 1, +p[2]);
  }
  function addDays(iso, n) { return new Date(toUtc(iso) + n * 864e5).toISOString().slice(0, 10); }
  function daysBetween(from, to) { return Math.round((toUtc(to) - toUtc(from)) / 864e5); }
  function isDate(s) {
    return /^\d{4}-\d{2}-\d{2}$/.test(s || '') && !isNaN(toUtc(s)) && addDays(s, 0) === s;
  }
  function norm(s) { return String(s || '').trim().toLowerCase().replace(/\s+/g, ' '); }

  // At least 20 extra minutes for each hour of the paper.
  function extraMinutes(duration) { return Math.ceil(duration * 20 / 60); }

  /* Which study levels may write this exam.
   * basis 'level'     = compare the year the volunteer is in (or last finished)
   * basis 'completed' = compare the last year the volunteer has passed */
  function levelRule(req) {
    if (req.override) {
      return { min: req.override.min, max: req.override.max, basis: 'level', source: 'override' };
    }
    if (req.examType === 'competitive') {
      return { min: req.level - 3, max: req.level - 2, basis: 'level', source: 'competitive' };
    }
    if (req.examType === 'cbse' && req.route === 'centre') {
      return { min: 10, max: req.level, basis: 'completed', source: 'cbseCentre' };
    }
    if (req.examType === 'cbse') {
      return { min: req.level - 1, max: req.level - 1, basis: 'level', source: 'cbseOwn' };
    }
    return { min: req.level - 1, max: req.level - 1, basis: 'level', source: 'unverified' };
  }

  function completedLevel(vol) { return vol.studying ? vol.level - 1 : vol.level; }

  function reliability(vol) {
    // Starts at 0.5 with no history, so one good or bad day cannot decide everything.
    var came = vol.came || 0, missed = vol.missed || 0;
    return (came + 1) / (came + missed + 2);
  }

  function activeIds(req) { return [req.scribe, req.backup].filter(Boolean).map(function (s) { return s.id; }); }

  function busyOn(vol, req, requests) {
    return requests.some(function (r) {
      return r.id !== req.id && r.date === req.date && r.status !== 'closed' && activeIds(r).indexOf(vol.id) >= 0;
    });
  }

  function check(req, vol, requests) {
    var reasons = [], notes = [];
    var rule = levelRule(req);
    var lv = rule.basis === 'completed' ? completedLevel(vol) : vol.level;

    if (!vol.vetted) reasons.push('notVetted');
    if (vol.minor && !vol.guardianOk) reasons.push('noGuardian');
    if (norm(vol.city) !== norm(req.city)) reasons.push('city');
    if (vol.languages.indexOf(req.language) < 0) reasons.push('language');
    if (lv > rule.max) reasons.push('levelHigh');
    if (lv < rule.min) reasons.push('levelLow');
    if (req.date < vol.from || req.date > vol.to) reasons.push('dates');
    if (busyOn(vol, req, requests || [])) reasons.push('busy');
    if ((req.declined || []).indexOf(vol.id) >= 0) reasons.push('declined');
    if (vol.subjects.indexOf(req.subject) < 0) {
      if (TECHNICAL.indexOf(req.subject) >= 0) reasons.push('subject');
      else notes.push('subjectNew');
    }
    if (vol.minor) notes.push('minor');
    return { id: vol.id, ok: reasons.length === 0, reasons: reasons, notes: notes, score: reliability(vol) };
  }

  function match(req, volunteers, requests) {
    var all = volunteers.map(function (v) { return check(req, v, requests); });
    var taken = activeIds(req);
    var byId = function (a, b) { return a.id < b.id ? -1 : a.id > b.id ? 1 : 0; };
    return {
      offers: all.filter(function (c) { return c.ok && taken.indexOf(c.id) < 0; }).sort(function (a, b) {
        var an = a.notes.indexOf('subjectNew') >= 0, bn = b.notes.indexOf('subjectNew') >= 0;
        return (an - bn) || (b.score - a.score) || byId(a, b);
      }),
      // Nearest misses first: the coordinator may be able to fix one reason.
      rejected: all.filter(function (c) { return !c.ok; }).sort(function (a, b) {
        return (a.reasons.length - b.reasons.length) || byId(a, b);
      })
    };
  }

  /* ---- Booking. Each function returns a new request and never edits its input. ---- */

  function copy(o) { return JSON.parse(JSON.stringify(o)); }

  function invite(req, vol, slot, requests) {
    if (slot !== 'scribe' && slot !== 'backup') throw new Error('bad slot');
    if (req.status === 'closed') throw new Error('request closed');
    if (req[slot]) throw new Error('slot taken');
    if (activeIds(req).indexOf(vol.id) >= 0) throw new Error('already booked');
    if (!check(req, vol, requests).ok) throw new Error('not eligible');
    var r = copy(req);
    r[slot] = { id: vol.id, state: 'invited', briefed: false };
    return r;
  }

  function accept(req, slot) {
    if (!req[slot]) throw new Error('empty slot');
    var r = copy(req);
    r[slot].state = 'confirmed';
    return r;
  }

  // Someone says no, or drops out. A confirmed backup moves up at once.
  function drop(req, slot) {
    if (!req[slot]) throw new Error('empty slot');
    var r = copy(req);
    r.declined = (r.declined || []).concat(r[slot].id);
    r[slot] = null;
    if (slot === 'scribe' && r.backup && r.backup.state === 'confirmed') {
      r.scribe = r.backup;
      r.backup = null;
      r.sent = {}; // the new scribe has had no reminders
    }
    return r;
  }

  function setBriefed(req) {
    if (!req.scribe || req.scribe.state !== 'confirmed') throw new Error('no confirmed scribe');
    var r = copy(req);
    r.scribe.briefed = true;
    return r;
  }

  function phase(req) {
    if (req.status === 'closed') return 'closed';
    if (!req.scribe) return 'open';
    if (req.scribe.state === 'invited') return 'invited';
    return req.scribe.briefed ? 'ready' : 'confirmed';
  }

  function isUrgent(req, today) {
    var p = phase(req);
    return (p === 'open' || p === 'invited') && daysBetween(today, req.date) < LEAD_DAYS;
  }

  // Reminders for a confirmed scribe. When several are late, only the newest is due.
  function reminders(req, today) {
    if (req.status === 'closed' || !req.scribe || req.scribe.state !== 'confirmed') return [];
    var left = daysBetween(today, req.date);
    var sent = req.sent || {};
    var newest = null;
    REMINDER_DAYS.forEach(function (d) { if (left >= 0 && left <= d) newest = d; });
    return REMINDER_DAYS.map(function (d) {
      var state = sent[d] ? 'sent' : d === newest ? 'due' : left < d ? 'skipped' : 'later';
      return { days: d, on: addDays(req.date, -d), state: state };
    });
  }

  function markSent(req, days) {
    var r = copy(req);
    r.sent = r.sent || {};
    r.sent[days] = true;
    return r;
  }

  // After the exam: close the request and update the volunteer's record.
  function close(req, vol, came, stars) {
    if (req.status === 'closed') throw new Error('already closed');
    if (!req.scribe || req.scribe.id !== vol.id) throw new Error('wrong volunteer');
    var r = copy(req), v = copy(vol);
    r.status = 'closed';
    r.outcome = { came: !!came, stars: came ? stars || null : null };
    if (came) v.came = (v.came || 0) + 1;
    else v.missed = (v.missed || 0) + 1;
    return { request: r, volunteer: v };
  }

  function validateRequest(d, today) {
    var e = {};
    if (!norm(d.city)) e.city = 'needCity';
    if (!isDate(d.date)) e.date = 'needDate';
    else if (d.date < today) e.date = 'pastDate';
    if (!d.subject) e.subject = 'needChoice';
    if (!d.language) e.language = 'needChoice';
    if (!d.level) e.level = 'needChoice';
    if (!d.consent) e.consent = 'needConsent';
    return e;
  }

  function validateVolunteer(d) {
    var e = {};
    if (!norm(d.name)) e.name = 'needName';
    if (!norm(d.city)) e.city = 'needCity';
    if (!d.level) e.level = 'needChoice';
    if (!(d.subjects || []).length) e.subjects = 'needOne';
    if (!(d.languages || []).length) e.languages = 'needOne';
    if (!isDate(d.from)) e.from = 'needDate';
    if (!isDate(d.to)) e.to = 'needDate';
    else if (isDate(d.from) && d.to < d.from) e.to = 'dateOrder';
    if (d.minor && !d.guardianOk) e.guardianOk = 'needGuardian';
    if (!d.promise) e.promise = 'needPromise';
    return e;
  }

  function stats(requests, today) {
    var live = requests.filter(function (r) { return r.status !== 'closed'; });
    return {
      need: live.filter(function (r) { return phase(r) === 'open' || phase(r) === 'invited'; }).length,
      urgent: live.filter(function (r) { return isUrgent(r, today); }).length,
      ready: live.filter(function (r) { return phase(r) === 'confirmed' || phase(r) === 'ready'; }).length,
      due: live.reduce(function (n, r) {
        return n + reminders(r, today).filter(function (x) { return x.state === 'due'; }).length;
      }, 0)
    };
  }

  return {
    LEAD_DAYS: LEAD_DAYS, REMINDER_DAYS: REMINDER_DAYS, TECHNICAL: TECHNICAL,
    addDays: addDays, daysBetween: daysBetween, isDate: isDate, extraMinutes: extraMinutes,
    levelRule: levelRule, reliability: reliability, check: check, match: match,
    invite: invite, accept: accept, drop: drop, setBriefed: setBriefed, phase: phase,
    isUrgent: isUrgent, reminders: reminders, markSent: markSent, close: close,
    validateRequest: validateRequest, validateVolunteer: validateVolunteer, stats: stats
  };
});
