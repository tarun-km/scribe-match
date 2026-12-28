/* Screens. All text comes from strings.js, all rules from core.js. */
(function () {
  'use strict';
  var KEY = 'scribe-saathi', PREF = 'scribe-saathi-prefs';
  var SUBJECTS = ['maths', 'science', 'physics', 'chemistry', 'biology', 'accounts', 'computer', 'social', 'economics', 'english', 'hindi', 'general'];
  var LANGUAGES = ['en', 'hi', 'mr', 'kn', 'ta', 'te', 'bn', 'gu', 'ml', 'pa', 'or', 'ur'];
  var LEVELS = [9, 10, 11, 12, 13, 14, 15, 16, 17];
  var HELP = ['slow', 'repeat', 'spell', 'question', 'order', 'quiet'];
  var DOCS = { cbse: ['cert', 'school', 'annexb', 'admit', 'meet'], competitive: ['app1', 'app2', 'admit'], other: ['ask', 'cert', 'admit'] };
  var ANSWERS = { q1: 'a', q2: 'a', q3: 'a' };

  var main = document.getElementById('main'), top = document.getElementById('top'), toastEl = document.getElementById('toast');

  /* ---- state ---- */
  function today() {
    var d = new Date();
    return new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())).toISOString().slice(0, 10);
  }
  function read(key) { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; }
  }
  function validState(s) {
    var str = function (x) { return typeof x === 'string'; }, arr = Array.isArray;
    return !!s && arr(s.volunteers) && arr(s.requests) && s.volunteers.every(function (v) {
      return v && str(v.id) && str(v.name) && str(v.city) && arr(v.subjects) && arr(v.languages) && Core.isDate(v.from) && Core.isDate(v.to) && LEVELS.indexOf(v.level) >= 0;
    }) && s.requests.every(function (r) {
      return r && str(r.id) && str(r.city) && Core.isDate(r.date) && DOCS.hasOwnProperty(r.examType) && LEVELS.indexOf(r.level) >= 0 && arr(r.help) && [r.scribe, r.backup].every(function (p) {
        return !p || s.volunteers.some(function (v) { return v.id === p.id; });
      });
    });
  }
  var state = read(KEY);
  if (!validState(state)) state = Demo(today());
  var prefs = Object.assign({ lang: 'en', size: 1, space: false }, read(PREF));
  if (!Strings[prefs.lang]) prefs.lang = 'en';
  var ui = {};
  function save() { if (!write(KEY, state)) toast(t('saveFail')); }

  /* ---- helpers ---- */
  function tl(lang, key, vars) {
    var s = Strings[lang][key] || Strings.en[key] || key;
    return s.replace(/\{(\w+)\}/g, function (m, k) { return vars && k in vars ? vars[k] : m; });
  }
  function t(key, vars) { return tl(prefs.lang, key, vars); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function e(key, vars) { return esc(t(key, vars)); }
  function langInfo(code) { return Strings.LANGS.filter(function (l) { return l.code === code; })[0]; }
  function fmtDate(iso, lang) {
    return new Intl.DateTimeFormat((lang || prefs.lang) + '-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso));
  }
  function getReq(id) { return state.requests.filter(function (r) { return r.id === id; })[0]; }
  function getVol(id) { return state.volunteers.filter(function (v) { return v.id === id; })[0]; }
  function putReq(r) { state.requests = state.requests.map(function (x) { return x.id === r.id ? r : x; }); }
  function putVol(v) { state.volunteers = state.volunteers.map(function (x) { return x.id === v.id ? v : x; }); }
  function levelName(req, lang) { return tl(lang || prefs.lang, (req.examType === 'competitive' ? 'Q' : 'L') + req.level); }
  function reqTitle(req) { return req.examType === 'competitive' ? e('s_' + req.subject) + ', ' + e('competitive') : e('reqLine', { subject: t('s_' + req.subject), level: levelName(req) }); }
  function daysText(req) {
    var n = Core.daysBetween(today(), req.date);
    return n < 0 ? t('past') : n === 0 ? t('today') : n === 1 ? t('dayLeft1') : t('daysLeft', { n: n });
  }
  var toastTimer;
  function toast(msg) {
    toastEl.textContent = '';
    clearTimeout(toastTimer);
    setTimeout(function () { toastEl.textContent = msg; }, 30);
    toastTimer = setTimeout(function () { toastEl.textContent = ''; }, 7000);
  }
  function icon(name) {
    var p = {
      home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z', mine: 'M6 3h9l4 4v14H6zM9 12h7M9 16h7', join: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c1-5 4-7 8-7s7 2 8 7',
      desk: 'M4 5h16v14H4zM4 10h16M10 10v9', settings: 'M4 7h10M18 7h2M4 17h2M10 17h10M16 4.500v5M8 14.500v5', arrow: 'M7 17L17 7M9 7h8v8', check: 'M5 13l4 4L19 7'
    }[name];
    return '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="' + p + '"/></svg>';
  }
  function badge(text, kind) { return '<span class="badge ' + (kind || '') + '">' + esc(text) + '</span>'; }
  function draftTag() { return badge(t('draft'), 'draft'); }
  function btn(act, label, attrs, cls) { return '<button type="button" class="btn ' + (cls || '') + '" data-act="' + act + '" ' + (attrs || '') + '>' + label + '</button>'; }

  /* ---- form fields ---- */
  function errText(errors, name) { return errors && errors[name] ? '<p class="error" id="err-' + name + '">' + e(errors[name]) + '</p>' : ''; }
  function describe(errors, name, help) {
    var ids = [help ? 'help-' + name : '', errors && errors[name] ? 'err-' + name : ''].filter(Boolean).join(' ');
    return (ids ? ' aria-describedby="' + ids + '"' : '') + (errors && errors[name] ? ' aria-invalid="true"' : '');
  }
  function helpText(name, help) { return help ? '<p class="help" id="help-' + name + '">' + e(help) + '</p>' : ''; }
  function text(name, label, value, errors, opt) {
    opt = opt || {};
    return '<div class="field"><label for="f-' + name + '">' + e(label) + '</label>' + helpText(name, opt.help) +
      '<input id="f-' + name + '" name="' + name + '" type="' + (opt.type || 'text') + '" value="' + esc(value || '') + '" maxlength="120" autocomplete="off"' +
      (opt.min ? ' min="' + opt.min + '"' : '') + (opt.list ? ' list="' + opt.list + '"' : '') + describe(errors, name, opt.help) + '>' + errText(errors, name) + '</div>';
  }
  function select(name, label, value, options, errors) {
    return '<div class="field"><label for="f-' + name + '">' + e(label) + '</label><select id="f-' + name + '" name="' + name + '"' + describe(errors, name) + '><option value="">' + e('choose') + '</option>' +
      options.map(function (o) { return '<option value="' + o[0] + '"' + (String(o[0]) === String(value) ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select>' + errText(errors, name) + '</div>';
  }
  function choices(kind, name, label, values, options, errors, help) {
    var list = [].concat(values || []).map(String);
    return '<fieldset class="field" id="f-' + name + '" tabindex="-1"' + describe(errors, name, help) + '><legend>' + e(label) + '</legend>' + helpText(name, help) + '<div class="chips">' +
      options.map(function (o) {
        return '<label class="chip"><input type="' + kind + '" name="' + name + '" value="' + o[0] + '"' + (list.indexOf(String(o[0])) >= 0 ? ' checked' : '') + '><span>' + esc(o[1]) + '</span></label>';
      }).join('') + '</div>' + errText(errors, name) + '</fieldset>';
  }
  function tick(name, label, on, errors) {
    return '<div class="field"><label class="tick"><input id="f-' + name + '" type="checkbox" name="' + name + '" value="1"' + (on ? ' checked' : '') + describe(errors, name) + '><span>' + e(label) + '</span></label>' + errText(errors, name) + '</div>';
  }
  function opts(list, prefix) { return list.map(function (x) { return [x, t(prefix + x)]; }); }
  function cities() {
    var seen = {};
    state.volunteers.concat(state.requests).forEach(function (x) { seen[x.city] = 1; });
    return '<datalist id="cities">' + Object.keys(seen).map(function (c) { return '<option value="' + esc(c) + '">'; }).join('') + '</datalist>';
  }
  function errorBox(errors) {
    var keys = Object.keys(errors || {});
    if (!keys.length) return '';
    return '<div class="errorbox" id="errorbox" tabindex="-1" role="alert"><strong>' + (keys.length === 1 ? e('err1') : e('err', { n: keys.length })) + '</strong></div>';
  }
  function readForm(form) {
    var d = {};
    Array.prototype.forEach.call(form.elements, function (el) {
      if (!el.name) return;
      if (el.type === 'checkbox' && el.id) d[el.name] = el.checked;
      else if (el.type === 'checkbox') { d[el.name] = d[el.name] || []; if (el.checked) d[el.name].push(el.value); }
      else if (el.type === 'radio') { if (el.checked) d[el.name] = el.value; }
      else d[el.name] = el.value.trim();
    });
    ['level', 'duration'].forEach(function (k) { if (d[k]) d[k] = +d[k]; });
    return d;
  }

  /* ---- shared pieces ---- */
  function reqCard(req, href) {
    var p = Core.phase(req), urgent = Core.isUrgent(req, today());
    return '<li><a class="card reqcard' + (urgent ? ' is-urgent' : '') + '" href="' + href + '"><span class="row"><span class="when">' + esc(daysText(req)) + '</span><span class="round">' + icon('arrow') + '</span></span>' +
      '<strong class="cardtitle">' + reqTitle(req) + '</strong><span class="muted">' + esc(req.city) + ', ' + esc(fmtDate(req.date)) + '</span><span class="badges">' +
      (urgent ? badge(t('urgent'), 'bad') : '') + badge(t('p_' + p), p === 'ready' || p === 'confirmed' ? 'good' : '') + '</span></a></li>';
  }
  function track(req) {
    var list = Core.reminders(req, today());
    if (!list.length) return '';
    return '<ol class="track">' + list.map(function (r) {
      return '<li class="' + r.state + '"><span class="dot">' + (r.state === 'sent' ? icon('check') : r.days) + '</span><span><strong>' + (r.days === 1 ? e('remOn1') : e('remOn', { n: r.days })) + '</strong><br>' + e('rs_' + r.state) + '</span></li>';
    }).join('') + '<li class="exam"><span class="dot">' + icon('mine') + '</span><span><strong>' + e('examDay') + '</strong><br>' + esc(fmtDate(req.date)) + '</span></li></ol>';
  }
  function messageText(kind, req, vol) {
    return t(kind === 'invite' ? 'msgInvite' : 'msgRemind', { name: vol.name, subject: t('s_' + req.subject), level: req.examType === 'competitive' ? t('competitive') : levelName(req), city: req.city, date: fmtDate(req.date), lang: t('l_' + req.language), id: req.id });
  }
  function messageBox(kind, req, vol, slot) {
    var id = 'msg-' + kind + '-' + slot, msg = messageText(kind, req, vol), q = encodeURIComponent(msg);
    return '<div class="message"><label for="' + id + '">' + e('message') + '</label><p class="help">' + e('msgHelp') + '</p><textarea id="' + id + '" readonly rows="4">' + esc(msg) + '</textarea><div class="actions">' +
      btn('copy', e('copy'), 'data-id="' + id + '"') + '<a class="btn" target="_blank" rel="noopener noreferrer" href="https://wa.me/?text=' + q + '">' + e('whatsapp') + '</a><a class="btn" href="sms:?body=' + q + '">' + e('sms') + '</a></div></div>';
  }

  /* ---- screens ---- */
  var screens = {};

  screens.home = function () {
    return '<section class="hero"><div><h1 tabindex="-1">' + e('homeTitle') + '</h1><p class="lead">' + e('homeLead') + '</p><a class="btn big light" href="#ask">' + e('homeAsk') + '</a><p>' + e('homeAskSub') + '</p></div>' +
      '<ol class="panel">' + [1, 2, 3, 4].map(function (n) { return '<li><span class="dot">' + n + '</span><span>' + e('how' + n) + '</span></li>'; }).join('') + '</ol></section>' +
      '<div class="grid two">' + [['join', 'homeJoin'], ['desk', 'homeDesk']].map(function (x) {
        return '<a class="card linkcard" href="#' + x[0] + '"><span class="row"><strong class="cardtitle">' + e(x[1]) + '</strong><span class="round">' + icon('arrow') + '</span></span><span class="muted">' + e(x[1] + 'Sub') + '</span></a>';
      }).join('') + '</div>';
  };

  screens.ask = function () {
    var a = ui.ask = ui.ask || { step: 1, d: { examType: 'cbse', route: 'own', duration: 180, help: [] }, errors: {} };
    var d = a.d, er = a.errors, body;
    if (a.step === 1) {
      var lv = d.examType === 'cbse' ? opts([10, 12], 'L') : d.examType === 'competitive' ? opts([12, 15, 17], 'Q') : opts(LEVELS.slice(1), 'L');
      body = choices('radio', 'examType', 'qExamType', d.examType, opts(['cbse', 'competitive', 'other'], ''), er) +
        (d.examType === 'cbse' ? choices('radio', 'route', 'qRoute', d.route, opts(['own', 'centre'], ''), er, 'routeHelp') : '') +
        (d.examType === 'competitive' ? '<p class="note">' + e('ownLast') + ' ' + draftTag() + '</p>' : '') +
        choices('radio', 'level', d.examType === 'competitive' ? 'qQual' : 'qLevel', d.level, lv, er) +
        select('subject', 'qSubject', d.subject, opts(SUBJECTS, 's_'), er) + select('language', 'qLanguage', d.language, opts(LANGUAGES, 'l_'), er);
    } else if (a.step === 2) {
      body = text('city', 'qCity', d.city, er, { list: 'cities' }) + cities() + text('date', 'qDate', d.date, er, { type: 'date', min: today() }) +
        choices('radio', 'duration', 'qDuration', d.duration, [90, 120, 150, 180].map(function (m) { return [m, t('hours', { h: m / 60 })]; }), er);
    } else {
      body = choices('checkbox', 'help', 'qHelp', d.help, opts(HELP, '')) + text('terms', 'qTerms', d.terms, er, { help: 'termsHelp' }) +
        tick('minor', 'qMinor', d.minor === undefined ? d.level <= 12 : d.minor) + tick('consent', 'consent', d.consent, er) + '<p class="note">' + e('noName') + '</p>';
    }
    return '<div class="narrow"><h1 tabindex="-1">' + e('askTitle') + '</h1><p class="steps"><span>' + e('stepOf', { n: a.step, total: 3 }) + '</span><progress max="3" value="' + a.step + '" aria-hidden="true"></progress></p>' + errorBox(er) +
      '<form class="card" data-form="ask" novalidate><h2>' + e('step' + a.step) + '</h2>' + body + '<div class="actions">' + (a.step > 1 ? btn('askBack', e('back')) : '') +
      '<button class="btn primary big">' + e(a.step < 3 ? 'next' : 'send') + '</button></div></form></div>';
  };

  screens.mine = function () {
    var list = state.requests.filter(function (r) { return r.mine; });
    return '<div class="row"><h1 tabindex="-1">' + e('mineTitle') + '</h1><a class="btn primary" href="#ask">' + e('mineAdd') + '</a></div>' +
      (list.length ? '<ul class="grid three">' + list.map(function (r) { return reqCard(r, '#exam/' + r.id); }).join('') + '</ul>' : '<p class="card">' + e('mineEmpty') + '</p>');
  };

  screens.exam = function (id) {
    var r = getReq(id);
    if (!r) return missing();
    var p = Core.phase(r), docs = r.docs || {};
    return '<h1 tabindex="-1">' + reqTitle(r) + '</h1><p class="lead">' + esc(r.city) + ', ' + esc(fmtDate(r.date)) + '</p><div class="grid two"><section class="card dark"><p class="huge">' + esc(daysText(r)) + '</p><p class="badges">' +
      badge(t('p_' + p), 'solid') + badge(t(r.backup && r.backup.state === 'confirmed' ? 'backupYes' : 'backupNo'), 'outline') + '</p></section>' +
      '<section class="card blue"><h2>' + e('extra') + '</h2><p class="huge">' + e('extraVal', { m: Core.extraMinutes(r.duration) }) + '</p><p>' + e('extraHelp') + '</p></section></div>' +
      '<section class="card"><h2>' + e('docs') + ' ' + draftTag() + '</h2><ul class="plain">' + DOCS[r.examType].filter(function (k) { return k !== 'annexb' || r.route === 'own'; }).map(function (k) {
        return '<li><label class="tick"><input type="checkbox" data-doc="' + k + '" data-id="' + esc(r.id) + '"' + (docs[k] ? ' checked' : '') + '><span>' + e('doc_' + k) + '</span></label></li>';
      }).join('') + '</ul></section><p><a class="btn" href="#brief/' + esc(r.id) + '">' + e('seeBrief') + '</a></p>';
  };

  screens.join = function () {
    var j = ui.join = ui.join || { d: { studying: true, subjects: [], languages: [], from: today(), to: Core.addDays(today(), 120) }, errors: {} };
    var d = j.d, er = j.errors;
    return '<div class="narrow"><h1 tabindex="-1">' + e('joinTitle') + '</h1><p class="lead">' + e('joinLead') + '</p><p class="note">' + e('joinWhy') + ' ' + draftTag() + '</p>' + errorBox(er) +
      '<form class="card" data-form="join" novalidate>' + text('name', 'qName', d.name, er) + select('level', 'qMyLevel', d.level, opts(LEVELS, 'L'), er) + tick('studying', 'qStudying', d.studying) +
      choices('checkbox', 'subjects', 'qSubjects', d.subjects, opts(SUBJECTS, 's_'), er) + choices('checkbox', 'languages', 'qLanguages', d.languages, opts(LANGUAGES, 'l_'), er) +
      text('city', 'qCity', d.city, er, { list: 'cities' }) + cities() + '<div class="grid two">' + text('from', 'qFrom', d.from, er, { type: 'date' }) + text('to', 'qTo', d.to, er, { type: 'date' }) + '</div>' +
      tick('minor', 'qMinor', d.minor) + '<div id="guardian"' + (d.minor ? '' : ' hidden') + '>' + tick('guardianOk', 'guardianOk', d.guardianOk, er) + '</div>' + tick('promise', 'promise', d.promise, er) +
      '<div class="actions"><button class="btn primary big">' + e('joinSave') + '</button></div></form></div>';
  };

  function record(v) {
    var n = (v.came || 0) + (v.missed || 0);
    return n ? t('record', { c: v.came || 0, n: n }) : t('recordNew');
  }
  function volLine(v) { return e('L' + v.level) + ', ' + esc(v.city) + ', ' + esc(v.languages.map(function (l) { return t('l_' + l); }).join(', ')); }

  screens.desk = function (id) {
    if (id) return deskOne(id);
    var s = Core.stats(state.requests, today());
    var waiting = state.volunteers.filter(function (v) { return !v.vetted; });
    var list = state.requests.slice().sort(function (a, b) {
      return ((a.status === 'closed') - (b.status === 'closed')) || (a.date < b.date ? -1 : a.date > b.date ? 1 : 0);
    });
    return '<h1 tabindex="-1">' + e('deskTitle') + '</h1><dl class="stats">' + [['deskNeed', s.need], ['deskUrgent', s.urgent], ['deskDue', s.due], ['deskReady', s.ready]].map(function (x) {
      return '<div><dt>' + e(x[0]) + '</dt><dd>' + x[1] + '</dd></div>';
    }).join('') + '</dl><section><h2>' + e('deskRequests') + '</h2>' + (list.length ? '<ul class="grid three">' + list.map(function (r) { return reqCard(r, '#desk/' + r.id); }).join('') + '</ul>' : '<p class="card">' + e('mineEmpty') + '</p>') +
      '</section><section class="card"><h2>' + e('toCheck') + '</h2><p class="help">' + e('vetHelp') + '</p>' + (waiting.length ? '<ul class="people">' + waiting.map(function (v) {
        return '<li><span><strong>' + esc(v.name) + '</strong><br><span class="muted">' + volLine(v) + '</span></span>' + btn('vet', e('check') + '<span class="sr">: ' + esc(v.name) + '</span>', 'data-id="' + esc(v.id) + '"') + '</li>';
      }).join('') + '</ul>' : '<p>' + e('checkNone') + '</p>') + '</section>';
  };

  function slotCard(r, slot) {
    var s = r[slot], v = s && getVol(s.id), closed = r.status === 'closed';
    var html = '<section class="card slot"><h2>' + e(slot === 'scribe' ? 'slotScribe' : 'slotBackup') + '</h2>';
    if (!v) return html + '<p class="muted">' + e('empty') + '</p></section>';
    html += '<p class="person"><span class="avatar" aria-hidden="true">' + esc(v.name.charAt(0)) + '</span><span><strong>' + esc(v.name) + '</strong><br><span class="muted">' + esc(record(v)) + '</span></span></p><p class="badges">' +
      badge(t('st_' + s.state), s.state === 'confirmed' ? 'good' : '') + (v.minor ? badge(t('under18')) : '') + (closed ? '' : Core.check(r, v, state.requests).reasons.map(function (x) { return badge(t('x_' + x), 'bad'); }).join('')) + '</p>';
    if (closed) return html + '</section>';
    var at = 'data-slot="' + slot + '"';
    html += '<div class="actions">' + (s.state === 'invited' ? btn('yes', e('saidYes'), at, 'primary') + btn('no', e('saidNo'), at) : btn('no', e('cannot'), at)) + '</div>';
    if (s.state === 'invited') html += messageBox('invite', r, v, slot);
    return html + '</section>';
  }

  function deskOne(id) {
    var r = getReq(id);
    if (!r) return missing();
    var rule = Core.levelRule(r), closed = r.status === 'closed', m = Core.match(r, state.volunteers, state.requests);
    var a = t('L' + Math.max(9, rule.min)), b = t('L' + Math.max(9, rule.max));
    var due = Core.reminders(r, today()).filter(function (x) { return x.state === 'due'; })[0];
    var html = '<h1 tabindex="-1">' + reqTitle(r) + '</h1><p class="lead">' + esc(r.city) + ', ' + esc(fmtDate(r.date)) + '. ' + e('inLang', { lang: t('l_' + r.language) }) + '. ' + e('ref', { id: r.id }) + '</p><p class="badges">' +
      (Core.isUrgent(r, today()) ? badge(t('urgent'), 'bad') : '') + badge(daysText(r)) + badge(t('p_' + Core.phase(r))) + '</p>';

    html += '<div class="grid two">' + slotCard(r, 'scribe') + slotCard(r, 'backup') + '</div>';

    if (r.scribe && r.scribe.state === 'confirmed') {
      html += '<section class="card dark"><h2>' + e('reminders') + '</h2>' + track(r) + (due ? messageBox('remind', r, getVol(r.scribe.id), 'due') + '<div class="actions">' + btn('sent', e('markSent'), 'data-days="' + due.days + '"', 'light') + '</div>' : '') + '</section>' +
        (closed ? '' : '<p><a class="btn primary big" href="#brief/' + esc(r.id) + '">' + e('openBrief') + '</a></p>');
      if (!closed) {
        html += '<section class="card"><h2>' + e('after') + '</h2>' + (r.date > today() ? '<p>' + e('afterLater') + '</p>' :
          '<p id="starq">' + e('stars') + '</p><div class="actions" role="group" aria-labelledby="starq">' + [5, 3, 1].map(function (n) { return btn('came', e('star' + n), 'data-stars="' + n + '"'); }).join('') + '</div><div class="actions">' + btn('missed', e('missed')) + '</div>') + '</section>';
      }
    }

    html += '<section class="card blue"><h2>' + e('whoCan') + ' ' + draftTag() + '</h2><p class="huge">' + (rule.min === rule.max ? e('allowed', { a: a }) : e('allowedTo', { a: a, b: b })) + '</p><p>' + e('r_' + rule.source) + '</p>' + (closed ? '' :
      '<details' + (ui.ruleError ? ' open' : '') + '><summary>' + e('change') + '</summary><form data-form="rule" novalidate><div class="grid two">' + select('min', 'min', ui.ruleError ? ui.ruleError.min : rule.min, opts(LEVELS, 'L')) + select('max', 'max', ui.ruleError ? ui.ruleError.max : rule.max, opts(LEVELS, 'L'), ui.ruleError ? { max: 'badRange' } : null) + '</div><div class="actions"><button class="btn light">' + e('saveRule') + '</button>' +
      (r.override ? btn('ruleReset', e('resetRule')) : '') + '</div></form></details>') + '</section>';

    if (!closed) {
      var slot = !r.scribe ? 'scribe' : !r.backup ? 'backup' : null;
      if (slot) {
        html += '<section class="card"><h2>' + e('offers') + '</h2>' + (m.offers.length ? '<label class="tick"><input type="checkbox" id="noConflict"' + (ui.noConflict === r.id ? ' checked' : '') + '><span>' + e('noConflict') + '</span></label><ul class="people">' + m.offers.map(function (o) {
          var v = getVol(o.id);
          return '<li><span class="person"><span class="avatar" aria-hidden="true">' + esc(v.name.charAt(0)) + '</span><span><strong>' + esc(v.name) + '</strong><br><span class="muted">' + volLine(v) + '<br>' + esc(record(v)) + '</span>' +
            (o.notes.length ? '<span class="badges">' + o.notes.map(function (n) { return badge(t('n_' + n)); }).join('') + '</span>' : '') + '</span></span>' + btn('invite', e(slot === 'scribe' ? 'askScribe' : 'askBackup', { name: v.name }), 'data-id="' + esc(v.id) + '" data-slot="' + slot + '"', 'primary') + '</li>';
        }).join('') + '</ul>' : '<p>' + e('noOffers') + '</p>') + '</section>';
      }
      if (m.rejected.length) html += '<section class="card"><details><summary>' + e('rejected') + ' (' + m.rejected.length + ')</summary><ul class="people">' + m.rejected.map(function (o) {
        return '<li><strong>' + esc(getVol(o.id).name) + '</strong><span class="badges">' + o.reasons.map(function (x) { return badge(t('x_' + x)); }).join('') + '</span></li>';
      }).join('') + '</ul></details></section>';
    }
    return html;
  }

  screens.brief = function (id) {
    var r = getReq(id);
    if (!r) return missing();
    var lang = ui.briefLang || prefs.lang, b = function (k, v) { return esc(tl(lang, k, v)); };
    var li = function (keys) { return '<ul class="rules">' + keys.map(function (k) { return '<li>' + b(k) + '</li>'; }).join('') + '</ul>'; };
    var canCheck = r.status !== 'closed' && r.scribe && r.scribe.state === 'confirmed' && !r.scribe.briefed;
    var quiz = ui.quiz || {};
    return '<div class="narrow"><div class="noprint">' + select('briefLang', 'briefLang', lang, Strings.LANGS.map(function (l) { return [l.code, l.name]; })) + '<div class="actions">' +
      btn('listen', e(ui.speaking ? 'stop' : 'listen'), 'id="listen"') + btn('print', e('print')) + '</div></div><div id="sheet" lang="' + lang + '"><h1 tabindex="-1">' + b('briefTitle') + ' ' + badge(tl(lang, 'draft'), 'draft') + '</h1><p class="lead">' +
      b('s_' + r.subject) + '. ' + esc(r.city) + ', ' + esc(fmtDate(r.date, lang)) + '. ' + b('inLang', { lang: tl(lang, 'l_' + r.language) }) + '. ' + b('extra') + ': ' + b('extraVal', { m: Core.extraMinutes(r.duration) }) + '. ' + b('ref', { id: r.id }) + '.</p>' +
      '<section class="card do"><h2>' + b('briefDo') + '</h2>' + li(['do1', 'do2', 'do3', 'do4', 'do5']) + '</section><section class="card dont"><h2>' + b('briefDont') + '</h2>' + li(['dont1', 'dont2', 'dont3', 'dont4']) + '</section>' +
      '<section class="card"><h2>' + b('briefHow') + '</h2>' + (r.help.length ? li(r.help) : '<p>' + b('briefNone') + '</p>') + (r.terms ? '<h3>' + b('briefTerms') + '</h3><p class="terms">' + esc(r.terms) + '</p>' : '') + '</section>' +
      '<section class="card"><h2>' + b('briefBefore') + '</h2>' + li(['before1', 'before2', 'before3']) + '</section></div>' +
      '<section class="card noprint" lang="' + lang + '"><h2>' + b('quizTitle') + '</h2>' + (canCheck ? '<form data-form="quiz" novalidate>' + ['q1', 'q2', 'q3'].map(function (q, i) {
        var o = i === 1 ? ['b', 'a'] : ['a', 'b'];
        return '<fieldset class="field" id="f-' + q + '" tabindex="-1"><legend>' + b(q) + '</legend><div class="chips">' + o.map(function (x) { return '<label class="chip"><input type="radio" name="' + q + '" value="' + x + '"' + (quiz[q] === x ? ' checked' : '') + '><span>' + b(q + x) + '</span></label>'; }).join('') + '</div></fieldset>';
      }).join('') + '<div class="actions"><button class="btn primary big">' + b('quizDone') + '</button></div></form>' : '<p>' + b(r.scribe && r.scribe.briefed ? 'quizOk' : 'quizLocked') + '</p>') + '</section></div>';
  };

  screens.settings = function () {
    return '<div class="narrow"><h1 tabindex="-1">' + e('setTitle') + '</h1><section class="card">' + choices('radio', 'lang', 'setLang', prefs.lang, Strings.LANGS.map(function (l) { return [l.code, l.name + (l.draft ? ' (DRAFT)' : '')]; })) +
      choices('radio', 'size', 'setSize', prefs.size, opts([1, 2, 3], 'size')) + tick('space', 'setSpace', prefs.space) + '</section><section class="card"><h2>' + e('setData') + '</h2><p>' + e('dataWhere') + '</p><div class="actions">' +
      btn('export', e('export')) + '<label class="btn filebtn">' + e('import') + '<input type="file" id="import" accept="application/json,.json"></label>' + btn('reset', e('reset')) + btn('wipe', e('wipe'), '', 'danger') + '</div></section></div>';
  };

  function missing() { return '<h1 tabindex="-1">' + e('notFound') + '</h1><p><a class="btn" href="#home">' + e('navHome') + '</a></p>'; }

  /* ---- render ---- */
  function route() { return (location.hash.slice(1) || 'home').split('/').map(function (s) { try { return decodeURIComponent(s); } catch (x) { return s; } }); }

  function render(focus) {
    var r = route(), name = Object.prototype.hasOwnProperty.call(screens, r[0]) ? r[0] : 'home';
    var tab = { home: 'home', ask: 'mine', mine: 'mine', exam: 'mine', join: 'join', desk: 'desk', brief: 'desk', settings: 'settings' }[name];
    var root = document.documentElement;
    root.lang = prefs.lang;
    root.dataset.size = prefs.size;
    root.classList.toggle('spaced', !!prefs.space);
    document.getElementById('skip').textContent = t('skip');
    top.innerHTML = '<p class="demo">' + e('demoBar') + (langInfo(prefs.lang).draft ? ' ' + draftTag() : '') + '</p><div class="bar"><a class="brand" href="#home"><img src="icon.svg" alt="" width="44" height="44"><span>' + e('app') + '</span></a><nav aria-label="' + e('navLabel') + '">' +
      [['home', 'navHome'], ['mine', 'navMine'], ['join', 'navJoin'], ['desk', 'navDesk'], ['settings', 'navSettings']].map(function (x) {
        return '<a href="#' + x[0] + '"' + (tab === x[0] ? ' aria-current="page"' : '') + '>' + icon(x[0]) + '<span>' + e(x[1]) + '</span></a>';
      }).join('') + '</nav></div>';
    main.innerHTML = screens[name](r[1]);
    var h = main.querySelector('h1');
    document.title = (name === 'home' ? '' : h.firstChild.textContent.trim() + ' - ') + t('app');
    var target = focus && document.querySelector(focus);
    if (target) target.focus();
    else if (focus) h.focus();
  }

  function stopSpeech() { if (ui.speaking) { ui.speaking = false; speechSynthesis.cancel(); } }
  window.addEventListener('hashchange', function () {
    stopSpeech();
    ui.quiz = null; ui.ruleError = null; ui.briefLang = null;
    render('h1');
    window.scrollTo(0, 0);
  });

  /* ---- actions ---- */
  function onDesk(fn) { var r = getReq(route()[1]); if (r) fn(r); }
  function done(msg, focus) { save(); render(focus || 'h1'); if (msg) toast(msg); }
  var acts = {
    askBack: function (el) { Object.assign(ui.ask.d, readForm(el.form)); ui.ask.step--; ui.ask.errors = {}; render('h1'); },
    vet: function (el) { putVol(Object.assign({}, getVol(el.dataset.id), { vetted: true })); done(); },
    invite: function (el) {
      if (!document.getElementById('noConflict').checked) { toast(t('needConflict')); document.getElementById('noConflict').focus(); return; }
      onDesk(function (r) { putReq(Core.invite(r, getVol(el.dataset.id), el.dataset.slot, state.requests)); ui.noConflict = null; done(t('st_invited')); });
    },
    yes: function (el) { onDesk(function (r) { putReq(Core.accept(r, el.dataset.slot)); done(t('st_confirmed')); }); },
    no: function (el) {
      onDesk(function (r) {
        var n = Core.drop(r, el.dataset.slot);
        putReq(n);
        done(el.dataset.slot === 'scribe' && n.scribe ? t('movedUp', { name: getVol(n.scribe.id).name }) : t('nowOpen'));
      });
    },
    sent: function (el) { onDesk(function (r) { putReq(Core.markSent(r, el.dataset.days)); done(t('rs_sent')); }); },
    came: function (el) { finish(true, +el.dataset.stars); },
    missed: function () { finish(false); },
    ruleReset: function () { onDesk(function (r) { var n = Object.assign({}, r); delete n.override; putReq(n); done(); }); },
    copy: function (el) {
      var box = document.getElementById(el.dataset.id);
      var fail = function () { box.focus(); box.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (x) { /* shown below */ } toast(t(ok ? 'copied' : 'copyFail')); };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(box.value).then(function () { toast(t('copied')); }, fail);
      else fail();
    },
    print: function () { window.print(); },
    listen: function () {
      if (ui.speaking) { stopSpeech(); render('#listen'); return; }
      var info = langInfo(ui.briefLang || prefs.lang), synth = window.speechSynthesis;
      var voice = synth && synth.getVoices().filter(function (v) { return v.lang.slice(0, 2) === info.code; })[0];
      if (!voice) { toast(t('noVoice')); return; }
      // One short utterance per line: long ones are cut off in some browsers.
      var lines = Array.prototype.map.call(document.querySelectorAll('#sheet h1, #sheet h2, #sheet h3, #sheet li, #sheet p'), function (n) { return n.textContent; });
      synth.cancel();
      lines.forEach(function (line, i) {
        var u = new SpeechSynthesisUtterance(line);
        u.voice = voice; u.lang = voice.lang; u.rate = 0.9;
        if (i === lines.length - 1) u.onend = function () { if (ui.speaking) { ui.speaking = false; var b = document.getElementById('listen'); if (b) b.textContent = t('listen'); } };
        synth.speak(u);
      });
      ui.speaking = true;
      render('#listen');
    },
    export: function () {
      var a = document.createElement('a'), url = URL.createObjectURL(new Blob([JSON.stringify(state, null, 1)], { type: 'application/json' }));
      a.href = url; a.download = 'scribe-saathi-' + today() + '.json';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    },
    reset: function () { if (confirm(t('resetAsk'))) { state = Demo(today()); ui = {}; done(t('resetDone')); } },
    wipe: function () { if (confirm(t('wipeAsk'))) { state = { volunteers: [], requests: [], seq: 0, volSeq: 0 }; ui = {}; done(t('wiped')); } }
  };
  function finish(came, stars) {
    onDesk(function (r) {
      var v = getVol(r.scribe.id), out = Core.close(r, v, came, stars);
      putReq(out.request); putVol(out.volunteer);
      done(t('closed', { name: v.name }));
    });
  }
  document.addEventListener('click', function (ev) {
    if (ev.target.closest('#skip')) { ev.preventDefault(); main.focus(); return; }
    var el = ev.target.closest('[data-act]');
    if (!el) return;
    try { acts[el.dataset.act](el); } catch (x) { console.error(x); render('h1'); toast(t('actionFail')); }
  });

  document.addEventListener('change', function (ev) {
    var el = ev.target;
    if (el.name === 'examType') {
      var d = Object.assign(ui.ask.d, readForm(el.form));
      d.level = null; d.route = 'own';
      ui.ask.errors = {};
      render('input[name=examType]:checked');
    } else if (el.id === 'f-minor' && el.form.dataset.form === 'join') document.getElementById('guardian').hidden = !el.checked;
    else if (el.id === 'noConflict') ui.noConflict = el.checked ? route()[1] : null;
    else if (el.dataset.doc) {
      var r = getReq(el.dataset.id), docs = Object.assign({}, r.docs);
      docs[el.dataset.doc] = el.checked;
      putReq(Object.assign({}, r, { docs: docs })); save();
    } else if (el.id === 'f-briefLang') { stopSpeech(); ui.briefLang = el.value || prefs.lang; render('#f-briefLang'); }
    else if (el.id === 'import' && el.files[0]) {
      el.files[0].text().then(function (s) {
        var data = null;
        try { data = JSON.parse(s); } catch (x) { /* shown below */ }
        if (!validState(data)) { toast(t('importBad')); return; }
        state = data; ui = {}; done(t('imported'));
      });
    } else if (route()[0] === 'settings' && ['lang', 'size', 'space'].indexOf(el.name) >= 0) {
      prefs[el.name] = el.name === 'space' ? el.checked : el.name === 'size' ? +el.value : el.value;
      if (!write(PREF, prefs)) toast(t('saveFail'));
      render(el.name === 'space' ? '#f-space' : 'input[name=' + el.name + ']:checked');
    }
  });

  function pick(o, keys) { var r = {}; keys.forEach(function (k) { if (o[k]) r[k] = o[k]; }); return r; }
  // Ids stay unique even after loading an older copy.
  function nextNum(list, seq) { return list.reduce(function (n, x) { return Math.max(n, +String(x.id).replace(/\D/g, '') || 0); }, seq || 0) + 1; }

  var forms = {
    ask: function (d) {
      var a = ui.ask;
      Object.assign(a.d, d);
      a.errors = pick(Core.validateRequest(a.d, today()), [null, ['level', 'subject', 'language'], ['city', 'date'], ['consent']][a.step]);
      if (Object.keys(a.errors).length) { render('#errorbox'); return; }
      if (a.step < 3) { a.step++; render('h1'); return; }
      state.seq = nextNum(state.requests, state.seq);
      var x = a.d, id = 'R-' + state.seq;
      state.requests.push({ id: id, mine: true, examType: x.examType, route: x.examType === 'cbse' ? x.route : 'own', level: x.level, subject: x.subject, language: x.language, city: x.city, date: x.date, duration: x.duration, minor: x.minor, help: x.help || [], terms: x.terms || '',
        status: 'open', scribe: null, backup: null, declined: [], sent: {}, docs: {} });
      ui.ask = null; save();
      location.hash = '#exam/' + id;
      toast(t('saved', { id: id }));
    },
    join: function (d) {
      ui.join.d = d;
      ui.join.errors = Core.validateVolunteer(d);
      if (Object.keys(ui.join.errors).length) { render('#errorbox'); return; }
      state.volSeq = nextNum(state.volunteers, state.volSeq);
      state.volunteers.push({ id: 'V' + ('0' + state.volSeq).slice(-Math.max(2, String(state.volSeq).length)), name: d.name, level: d.level, studying: d.studying, city: d.city, subjects: d.subjects, languages: d.languages, from: d.from, to: d.to, minor: d.minor, guardianOk: d.minor && d.guardianOk, vetted: false, came: 0, missed: 0 });
      ui.join = null; save();
      location.hash = '#home';
      toast(t('joinDone', { name: d.name }));
    },
    rule: function (d) {
      onDesk(function (r) {
        var min = +d.min, max = +d.max;
        ui.ruleError = !min || !max || max < min ? d : null;
        if (ui.ruleError) { render('#f-max'); return; }
        putReq(Object.assign({}, r, { override: { min: min, max: max } }));
        done(t('r_override'));
      });
    },
    quiz: function (d) {
      ui.quiz = d;
      var wrong = Object.keys(ANSWERS).filter(function (q) { return d[q] !== ANSWERS[q]; })[0];
      if (wrong) { document.getElementById('f-' + wrong).focus(); toast(t('quizWrong', { n: wrong.slice(1) })); return; }
      onDesk(function (r) { putReq(Core.setBriefed(r)); done(t('quizOk')); });
    }
  };
  document.addEventListener('submit', function (ev) {
    ev.preventDefault();
    try { forms[ev.target.dataset.form](readForm(ev.target)); } catch (x) { console.error(x); render('h1'); toast(t('actionFail')); }
  });

  render();
  if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) navigator.serviceWorker.register('sw.js').catch(function () { /* the app still works online */ });
})();
