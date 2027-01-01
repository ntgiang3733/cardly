/** Attendance form. Place and number of guests are asked only when the guest is coming. */
{
  const form = $('[data-rsvp-form]');
  const details = $('[data-rsvp-details]');

  const update = () => {
    // Disabled fields are neither validated nor sent.
    details.hidden = details.disabled = form.elements.attend.value === 'no';
  };

  form.addEventListener('change', update);
  connectForm(form, 'rsvp', () => {
    update();
    showToast('Đã gửi xác nhận. Xin cảm ơn Quý khách!');
  });
}
