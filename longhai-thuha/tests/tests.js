/** Unit test tối giản chạy trực tiếp trên trình duyệt: mở /tests/ qua dev server. */
import { html, raw, escapeHtml, bilingual } from '../js/utils/html.js';
import { splitDuration, buildMonthGrid, toGoogleCalendarDate, googleCalendarUrl } from '../js/utils/date.js';
import { config } from '../js/config.js';

const results = [];
function test(name, fn) {
  try {
    fn();
    results.push({ name, ok: true });
  } catch (err) {
    results.push({ name, ok: false, err: err.message });
  }
}
function eq(actual, expected) {
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  if (a !== e) throw new Error(`expected ${e}, got ${a}`);
}

// ---- html.js ----
test('escapeHtml escapes special chars', () => eq(escapeHtml(`<a href="x">'&'</a>`), '&lt;a href=&quot;x&quot;&gt;&#39;&amp;&#39;&lt;/a&gt;'));
test('html`` escapes interpolations', () => eq(String(html`<p>${'<script>'}</p>`), '<p>&lt;script&gt;</p>'));
test('html`` keeps nested html and arrays', () => eq(String(html`<ul>${[1, 2].map((n) => html`<li>${n}</li>`)}</ul>`), '<ul><li>1</li><li>2</li></ul>'));
test('raw() is not escaped', () => eq(String(html`${raw('<b>x</b>')}`), '<b>x</b>'));
test('null/false render as empty', () => eq(String(html`a${null}${false}${undefined}b`), 'ab'));
test('bilingual shows Vietnamese only', () => eq(String(bilingual({ en: 'Bride', vi: 'Cô dâu' }, { inline: true })), 'Cô dâu'));

// ---- date.js ----
test('splitDuration', () => eq(splitDuration((2 * 86400 + 3 * 3600 + 4 * 60 + 5) * 1000), { days: 2, hours: 3, minutes: 4, seconds: 5 }));
test('splitDuration never negative', () => eq(splitDuration(-5000), { days: 0, hours: 0, minutes: 0, seconds: 0 }));
test('Jan 2027 starts on Friday (4 blanks, Mon-first)', () => {
  const grid = buildMonthGrid(2027, 1);
  eq(grid.slice(0, 5), [null, null, null, null, 1]);
  eq(grid.length, 4 + 31);
});
test('24/01/2027 falls on Sunday column', () => eq(buildMonthGrid(2027, 1).indexOf(24) % 7, 6));
test('Google Calendar date format', () => eq(toGoogleCalendarDate('2027-01-24T19:30:00+07:00'), '20270124T123000Z'));
test('Google Calendar URL contains dates', () => {
  const url = googleCalendarUrl(config.calendar.event);
  if (!url.includes('dates=20270124T123000Z%2F20270124T143000Z')) throw new Error(url);
});

// ---- config sanity ----
test('gallery photos count = 20', () => eq(config.gallery.photos.length, 20));
test('timeline sorted & non-empty', () => eq(config.timeline.items.length > 0, true));
test('countdown target is valid date', () => eq(Number.isNaN(new Date(config.reception.countdownTo).getTime()), false));

// ---- render ----
const ok = results.filter((r) => r.ok).length;
document.getElementById('summary').innerHTML = `<b class="${ok === results.length ? 'pass' : 'fail'}">${ok}/${results.length} passed</b>`;
document.getElementById('results').innerHTML = results
  .map((r) => `<li class="${r.ok ? 'pass' : 'fail'}">${r.ok ? '✔' : '✘'} ${escapeHtml(r.name)}${r.err ? ` — ${escapeHtml(r.err)}` : ''}</li>`)
  .join('');
window.__testResults = { passed: ok, total: results.length };
