/* Made-up demo people. Dates move with today, so the demo never goes stale. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./core.js'));
  else root.Demo = factory(root.Core);
})(typeof self !== 'undefined' ? self : this, function (Core) {
  'use strict';
  return function seed(today) {
    var d = function (n) { return Core.addDays(today, n); };
    function vol(id, name, level, city, subjects, languages, more) {
      return Object.assign({
        id: id, name: name, level: level, studying: true, city: city, subjects: subjects, languages: languages,
        from: d(-30), to: d(120), minor: level <= 12, guardianOk: level <= 12, vetted: true, came: 0, missed: 0
      }, more);
    }
    function req(id, examType, level, subject, language, city, days, more) {
      return Object.assign({
        id: id, examType: examType, route: 'own', level: level, subject: subject, language: language, city: city,
        date: d(days), duration: 180, minor: level <= 12, help: ['slow', 'repeat'], terms: '',
        status: 'open', scribe: null, backup: null, declined: [], sent: {}, docs: {}
      }, more);
    }
    return {
      volunteers: [
        vol('V01', 'Asha', 9, 'Pune', ['maths', 'science', 'english'], ['en', 'hi', 'mr'], { came: 4 }),
        vol('V02', 'Ravi', 9, 'Pune', ['maths', 'social'], ['hi', 'mr'], { came: 1 }),
        vol('V03', 'Meera', 11, 'Pune', ['physics', 'maths', 'english'], ['en', 'hi'], { came: 6, missed: 1 }),
        vol('V04', 'Imran', 14, 'Pune', ['maths', 'science'], ['en', 'hi'], { came: 9 }),
        vol('V05', 'Kavya', 11, 'Bengaluru', ['accounts', 'economics', 'english'], ['en', 'kn'], { came: 3 }),
        vol('V06', 'Joseph', 11, 'Bengaluru', ['accounts', 'maths'], ['en', 'ta'], { came: 2, missed: 2 }),
        vol('V07', 'Fatima', 9, 'Pune', ['maths', 'hindi'], ['hi', 'ur'], { vetted: false }),
        vol('V08', 'Devika', 10, 'Bengaluru', ['physics', 'chemistry', 'maths'], ['en', 'kn'], { came: 2 }),
        vol('V09', 'Sanjay', 11, 'Pune', ['english', 'social'], ['en', 'mr'], { came: 1 })
      ],
      requests: [
        req('R-101', 'cbse', 10, 'maths', 'hi', 'Pune', 24, { mine: true, terms: 'x², √, sin θ, cos θ', help: ['slow', 'repeat', 'spell'] }),
        req('R-102', 'cbse', 12, 'accounts', 'en', 'Bengaluru', 9),
        req('R-103', 'cbse', 12, 'english', 'en', 'Pune', 7, {
          scribe: { id: 'V03', state: 'confirmed', briefed: false },
          backup: { id: 'V09', state: 'confirmed', briefed: false }
        }),
        req('R-104', 'competitive', 12, 'physics', 'en', 'Bengaluru', 40, { minor: false })
      ],
      seq: 104, volSeq: 9
    };
  };
});
