/** Guestbook: lists the wishes from the Google Sheet and sends new ones. */
// Functions in this block are arrow functions: Safari on iOS 16 loses the block's constants inside function declarations.
{
  const list = $('[data-guestbook]');
  const status = $('[data-guestbook-status]');

  const createEntry = ({ name, date, message }) =>
    createElement('li', { className: 'guestbook__entry' },
      createElement('header', {},
        createElement('h3', {}, name),
        createElement('time', {}, date)),
      createElement('p', {}, message));

  const showStatus = (text) => {
    status.textContent = text;
    status.hidden = !text;
  };

  sheet.wishes()
    .then((wishes) => {
      list.replaceChildren(...wishes.map(createEntry));
      showStatus(wishes.length ? '' : 'Hãy là người đầu tiên gửi lời chúc nhé!');
    })
    .catch((error) => {
      console.error(error);
      showStatus('Chưa tải được lời chúc.');
    });

  connectForm($('[data-wish-form]'), 'wish', ({ name, message }) => {
    const date = new Date().toLocaleDateString('en-GB', { timeZone: 'Asia/Ho_Chi_Minh' }).replaceAll('/', '.');
    list.prepend(createEntry({ name, date, message }));
    list.scrollTop = 0;
    showStatus('');
    showToast('Đã gửi lời chúc. Xin cảm ơn!');
  });
}
