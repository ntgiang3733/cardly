/** Đóng/mở popup. Nút mở khai báo data-popup="id popup"; code khác gọi window.openPopup(id). */
(function () {
  const backdrop = document.getElementById("popup-backdrop");

  function close() {
    document.querySelector(".popup.is-open")?.classList.remove("is-open");
    backdrop.hidden = true;
    document.body.style.overflow = "";
  }

  window.openPopup = function (id) {
    close();
    document.getElementById(id).classList.add("is-open");
    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
  };

  document.querySelectorAll("[data-popup]").forEach((trigger) => {
    const open = () => window.openPopup(trigger.dataset.popup);
    trigger.addEventListener("click", open);
    trigger.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      open();
    });
  });

  document
    .querySelectorAll(".popup__close")
    .forEach((button) => button.addEventListener("click", close));
  backdrop.addEventListener("click", close);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });
})();
