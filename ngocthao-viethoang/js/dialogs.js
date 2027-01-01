/** Fills the dialogs and wires [data-open-dialog] / [data-close-dialog] buttons. */
{
  const createContact = ({ role, name, phone }) =>
    createElement('p', { className: 'contact' },
      createElement('span', { className: 'contact__role' }, role),
      name,
      createElement('a', { href: `tel:${phone}` }, 'Gọi'),
      createElement('a', { href: `sms:${phone}` }, 'Nhắn tin'));

  $('[data-contacts]').append(...WEDDING.contacts.map(({ title, people }) =>
    createElement('section', { className: 'contact-group' },
      createElement('h3', {}, title),
      ...people.map(createContact))));

  $('[data-interview]').append(...WEDDING.interview.map(({ question, answer }) =>
    createElement('section', { className: 'interview-item' },
      createElement('h3', {}, question),
      createElement('p', {}, answer))));

  $$('[data-open-dialog]').forEach((button) => {
    button.addEventListener('click', () => $(`#${button.dataset.openDialog}`).showModal());
  });

  $$('dialog').forEach((dialog) => {
    dialog.addEventListener('click', (event) => {
      // The dialog itself is the target only for its backdrop and its own padding.
      if (event.target === dialog || event.target.closest('[data-close-dialog]')) dialog.close();
    });
  });
}
