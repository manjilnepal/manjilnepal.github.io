// Miscellaneous page: fills the "Next up" line under the deadlines entry
// from window.DEADLINES (miscellaneous/deadlines/deadlines.js).
// Dates only, no countdowns, to match the deadlines page. If the data is
// missing or nothing is upcoming, the line stays hidden.
(function () {
  var data = window.DEADLINES;
  var box = document.getElementById('misc-next');
  var list = document.getElementById('misc-next-list');
  if (!data || !box || !list) return;

  var SHOW = 3;
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var DATE_RE = /^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2}))?/;
  var now = Date.now();
  var thisYear = new Date(now).getFullYear();

  // Same rules as assets/js/deadlines.js: "AoE" = UTC-12, "UTC+5:30" etc.
  function tzOffsetMin(tz) {
    if (!tz || tz === 'UTC' || tz === 'GMT') return 0;
    if (tz === 'AoE') return -720;
    var m = /^UTC([+-])(\d{1,2})(?::(\d{2}))?$/.exec(tz);
    if (!m) return 0;
    var mins = parseInt(m[2], 10) * 60 + parseInt(m[3] || '0', 10);
    return m[1] === '-' ? -mins : mins;
  }

  var upcoming = [];
  (data.areas || []).forEach(function (area) {
    (area.confs || []).forEach(function (conf) {
      (conf.deadlines || []).forEach(function (d) {
        var m = DATE_RE.exec(d.paper || '');
        if (!m) return;
        var t = Date.UTC(+m[1], +m[2] - 1, +m[3], +(m[4] || 23), +(m[5] || 59)) -
          tzOffsetMin(conf.tz) * 6e4;
        if (t <= now) return;
        upcoming.push({
          t: t,
          name: conf.name + ' ' + conf.year + (d.label ? ' (' + d.label + ')' : ''),
          date: MONTHS[+m[2] - 1] + ' ' + (+m[3]) + (+m[1] !== thisYear ? ', ' + m[1] : '')
        });
      });
    });
  });

  // A venue listed under several areas appears once.
  upcoming.sort(function (a, b) { return a.t - b.t; });
  var seen = {};
  upcoming = upcoming.filter(function (u) {
    if (seen[u.name]) return false;
    seen[u.name] = true;
    return true;
  }).slice(0, SHOW);
  if (!upcoming.length) return;

  list.textContent = upcoming.map(function (u) {
    return u.name + ' (' + u.date + ')';
  }).join(', ');
  box.hidden = false;
})();
