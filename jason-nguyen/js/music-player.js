/** Nhạc nền: tự phát ở tương tác đầu tiên của khách, bật/tắt bằng nút #music-toggle. */
(function () {
  const PLAYLIST = [
    "audio/marry-you.mp3",
  ];
  const VOLUME = 0.65;
  // Trình duyệt chặn tự phát nhạc nên phải chờ một trong các tương tác này.
  const AUTOPLAY_EVENTS = ["click", "wheel", "scroll", "mousemove", "touchstart", "touchmove"];

  const toggleButton = document.getElementById("music-toggle");
  let trackIndex = 0;
  let isPlaying = false;
  let resumeOnReturn = false;

  const audio = new Audio(PLAYLIST[trackIndex]);
  audio.preload = "auto";
  audio.volume = VOLUME;
  audio.loop = PLAYLIST.length === 1;

  function setPlaying(playing) {
    isPlaying = playing;

    toggleButton.classList.toggle("playing", playing);
    toggleButton.setAttribute("aria-pressed", String(playing));
    updateLabel();
  }

  function updateLabel() {
    const [on, off] =
      document.documentElement.lang === "en"
        ? ["Play music", "Mute music"]
        : ["Bật nhạc", "Tắt nhạc"];
    const label = isPlaying ? off : on;
    toggleButton.setAttribute("aria-label", label);
    toggleButton.title = label;
  }

  async function play() {
    try {
      await audio.play();
      setPlaying(true);
      stopWaitingForGesture();
    } catch (error) {
      console.debug("Audio play blocked:", error);
    }
  }

  function pause() {
    audio.pause();
    setPlaying(false);
  }

  // Chỉ xảy ra khi có từ 2 bài trở lên (1 bài thì audio.loop = true).
  function playNextTrack() {
    trackIndex = (trackIndex + 1) % PLAYLIST.length;
    audio.src = PLAYLIST[trackIndex];
    play();
  }

  // Rời tab / thu nhỏ trình duyệt / khóa màn hình thì tắt nhạc, quay lại thì phát tiếp.
  function handleVisibilityChange() {
    if (document.hidden) {
      resumeOnReturn = isPlaying;
      if (isPlaying) pause();
    } else if (resumeOnReturn) {
      resumeOnReturn = false;
      play();
    }
  }

  function handleFirstGesture(event) {
    // Chạm vào nút nhạc thì để sự kiện click của nút xử lý.
    if (!toggleButton.contains(event.target)) play();
  }

  function waitForGesture() {
    AUTOPLAY_EVENTS.forEach((name) =>
      document.addEventListener(name, handleFirstGesture, { passive: true })
    );
  }

  function stopWaitingForGesture() {
    AUTOPLAY_EVENTS.forEach((name) =>
      document.removeEventListener(name, handleFirstGesture)
    );
  }

  audio.addEventListener("ended", playNextTrack);
  document.addEventListener("visibilitychange", handleVisibilityChange);

  toggleButton.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (isPlaying) pause();
    else play();
  });

  document.addEventListener("languagechange", updateLabel);
  updateLabel();
  waitForGesture();
})();
