/** Điền tên khách mời từ link ?to=Tên (tạo ở trang get-links) vào thiệp và ô tên của form. */
(function () {
  const MAX_LENGTH = 60;
  const MIN_FONT_SIZE = 26;

  const element = document.getElementById("guest-name");
  const guest = (new URLSearchParams(location.search).get("to") || "")
    .trim()
    .slice(0, MAX_LENGTH);

  if (!guest) return; // Giữ lời mời chung có sẵn trong index.html.

  element.textContent = guest;
  document.getElementById("rsvp-form").elements.name.value = guest;

  /** Thu nhỏ chữ cho vừa một dòng; vẫn không vừa thì cho xuống dòng. */
  function fit() {
    let size = parseFloat(getComputedStyle(element).fontSize);
    while (element.scrollWidth > element.clientWidth && size > MIN_FONT_SIZE) {
      size -= 1;
      element.style.fontSize = `${size}px`;
    }
    element.classList.toggle("is-long", element.scrollWidth > element.clientWidth);
  }

  document.fonts.load('40px "1FTV VIP Monsieur La Doulaise"', guest).then(fit, fit);
})();
