/** Chạy hiệu ứng xuất hiện khi khách cuộn tới từng phần tử. */
(function () {
  if (!("IntersectionObserver" in window)) return; // Trình duyệt cũ: hiện luôn, không hiệu ứng.

  const elements = document.querySelectorAll(".ladi-animation");

  const observer = new IntersectionObserver((entries) => {
    entries
      .filter((entry) => entry.isIntersecting)
      .forEach(({ target }) => {
        target.classList.replace("ladi-animation-hidden", "ladi-animation");
        observer.unobserve(target);
      });
  });

  elements.forEach((element) => {
    element.classList.replace("ladi-animation", "ladi-animation-hidden");
    observer.observe(element);
  });
})();
