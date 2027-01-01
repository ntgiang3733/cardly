/** Gift accounts: one tab per family, one card per account. */
{
  const tabs = $('[data-account-tabs]');
  const list = $('[data-account-list]');

  function createAccountCard({ name, bank, number }) {
    return createElement('article', { className: 'carousel__slide account' },
      createElement('h3', {}, name),
      createElement('p', { className: 'account__number' },
        `${bank} ${number}`,
        createElement('button', {
          type: 'button',
          onclick: () => copyText(`${bank} ${number}`, 'Đã sao chép số tài khoản.'),
        }, createElement('img', { src: 'assets/icons/copy.svg', alt: 'Sao chép số tài khoản' }))));
  }

  function showGroup(selectedIndex) {
    $$('button', tabs).forEach((tab, index) => tab.setAttribute('aria-pressed', index === selectedIndex));
    list.replaceChildren(...WEDDING.accountGroups[selectedIndex].accounts.map(createAccountCard));
    list.scrollLeft = 0;
  }

  tabs.append(...WEDDING.accountGroups.map(({ title }, index) =>
    createElement('button', { type: 'button', onclick: () => showGroup(index) }, title)));

  showGroup(0);
  createCarousel(list);
}
