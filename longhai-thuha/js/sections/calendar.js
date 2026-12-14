import { html, bilingual } from '../utils/html.js';
import { buildMonthGrid, monthName, googleCalendarUrl } from '../utils/date.js';
import { openModal } from '../components/modal.js';
import { rsvpStore } from '../services/storage.js';
import { withBusyButton } from './partials.js';

const WEEKDAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

export function renderCalendar({ calendar, rsvp, decor }) {
  const cells = buildMonthGrid(calendar.year, calendar.month);

  return html`
    <section class="calendar reveal">
      <div class="calendar__frame">
        <img class="calendar__frame-img" src="${decor.calendarFrame}" alt="" aria-hidden="true" loading="lazy" />
        <div class="calendar__card">
          <div class="calendar__month">${monthName(calendar.year, calendar.month)}</div>
          <div class="calendar__weekdays">${WEEKDAYS.map((d) => html`<span>${d}</span>`)}</div>
          <div class="calendar__days">
            ${cells.map((day) =>
              day === calendar.highlightDay
                ? html`<span class="calendar__day is-highlight" aria-label="Ngày cưới ${day}">
                    <svg class="calendar__heart" viewBox="2 3 20 18.35" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>
                    <b>${day}</b>
                  </span>`
                : html`<span class="calendar__day">${day ?? ''}</span>`
            )}
          </div>
        </div>
      </div>

      <a class="link" target="_blank" rel="noopener noreferrer" href="${googleCalendarUrl(calendar.event)}">
        Thêm vào lịch
      </a>

      <button type="button" class="btn btn--primary js-rsvp">${bilingual(rsvp.button, { inline: true })}</button>
      <img class="calendar__barrier" src="${decor.barrier}" alt="" aria-hidden="true" loading="lazy" />
    </section>
  `;
}

function rsvpForm(guestName, existing) {
  return html`
    <form class="form rsvp-form">
      <h2 class="section-title">Xác nhận tham dự</h2>
      <input class="form__input" name="name" required maxlength="200" placeholder="Tên của bạn*" value="${existing?.name ?? guestName}" />
      <div class="form__choices">
        <label><input type="radio" name="attending" value="yes" required ${existing?.attending !== 'no' ? 'checked' : ''} /> Sẽ tham dự</label>
        <label><input type="radio" name="attending" value="no" ${existing?.attending === 'no' ? 'checked' : ''} /> Không thể tham dự</label>
      </div>
      <label class="form__label">Số người
        <input class="form__input" name="guests" type="number" min="1" max="10" value="${existing?.guests ?? 1}" />
      </label>
      <button type="submit" class="btn btn--primary">Gửi</button>
    </form>
  `;
}

export function mountCalendar(root, _config, ctx) {
  root.querySelector('.js-rsvp')?.addEventListener('click', async () => {
    const existing = await rsvpStore.get();
    const dialog = openModal(rsvpForm(ctx.guestName, existing), { className: 'modal--form' });
    dialog.querySelector('form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(e.target));
      data.name = data.name.trim();
      if (data.attending === 'no') data.guests = 0;
      const ok = await withBusyButton(e.target.querySelector('[type="submit"]'), () => rsvpStore.save(data), ctx);
      if (!ok) return;
      ctx.toast(data.attending === 'yes' ? 'Cảm ơn bạn! Hẹn gặp bạn tại tiệc cưới 💚' : 'Cảm ơn bạn đã báo cho chúng tôi 💚');
      dialog.close();
    });
  });
}
