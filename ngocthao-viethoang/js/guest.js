/** Personal links from get-links/: ?to=<name> greets the guest and fills in the name fields. */
{
  const name = (new URLSearchParams(location.search).get('to') ?? '').trim().slice(0, 60);

  if (name) {
    const greeting = $('[data-guest-name]');
    greeting.textContent = name;
    greeting.hidden = false;

    // The default value, so the name is still there after the form is reset.
    $$('form [name="name"]').forEach((input) => { input.defaultValue = name; });
  }
}
