/** Updates the [data-countdown] fields every second until the ceremony starts. */
// Functions in this block are arrow functions: Safari on iOS 16 loses the block's constants inside function declarations.
{
  const SECOND = 1000;
  const MINUTE = 60 * SECOND;
  const HOUR = 60 * MINUTE;
  const DAY = 24 * HOUR;

  const ceremonyTime = new Date(WEDDING.ceremonyAt).getTime();
  const field = (name) => $(`[data-countdown='${name}']`);
  const twoDigits = (number) => String(number).padStart(2, '0');

  const update = () => {
    const remaining = Math.max(0, ceremonyTime - Date.now());

    field('days').textContent = Math.floor(remaining / DAY);
    field('hours').textContent = twoDigits(Math.floor((remaining % DAY) / HOUR));
    field('minutes').textContent = twoDigits(Math.floor((remaining % HOUR) / MINUTE));
    field('seconds').textContent = twoDigits(Math.floor((remaining % MINUTE) / SECOND));

    if (remaining === 0) clearInterval(timer);
  };

  const timer = setInterval(update, SECOND);
  update();
}
