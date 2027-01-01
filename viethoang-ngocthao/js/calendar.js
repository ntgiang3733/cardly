/** Renders the month of the ceremony into [data-calendar]. */
{
  const WEEKDAYS = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

  // Taken from the text, not from a Date, so it is the Vietnam date in every time zone.
  const [year, month, weddingDay] = WEDDING.ceremonyAt.slice(0, 10).split('-').map(Number);
  const firstWeekday = new Date(year, month - 1, 1).getDay();
  const daysInMonth = new Date(year, month, 0).getDate();

  const weekdayCells = WEEKDAYS.map((name, weekday) =>
    createElement('span', { className: `calendar__weekday ${weekday === 0 ? 'is-holiday' : ''}` }, name));

  const dayCells = Array.from({ length: daysInMonth }, (_, index) => {
    const day = index + 1;
    const isSunday = (firstWeekday + index) % 7 === 0;
    const cell = createElement('span', { className: 'calendar__day' }, String(day));
    cell.classList.toggle('is-holiday', isSunday || WEDDING.holidays.includes(day));
    cell.classList.toggle('is-wedding-day', day === weddingDay);
    return cell;
  });
  dayCells[0].style.gridColumnStart = firstWeekday + 1;

  $('[data-calendar]').append(...weekdayCells, ...dayCells);
}
