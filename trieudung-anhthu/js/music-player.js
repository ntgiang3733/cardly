/** Nhạc nền: tự phát ở tương tác đầu tiên của khách, bật/tắt bằng nút #music-toggle, dừng khi rời tab. */
(function () {
  const PLAYLIST = [
    "assets/music/H.E.R. - Best Part (Lyrics) Ft. Daniel Caesar.mp3",
  ];
  // Trình duyệt chặn tự phát nhạc nên phải chờ một trong các tương tác này.
  const AUTOPLAY_EVENTS = ["touchstart", "mousedown", "wheel"];

  const toggleButton = document.getElementById("music-toggle");
  let trackIndex = 0;
  let isPlaying = false;
  let resumeOnReturn = false;

  const audio = new Audio();
  audio.preload = "none"; // Chỉ tải nhạc khi phát, để ảnh được tải trước.
  audio.src = PLAYLIST[trackIndex];
  audio.loop = PLAYLIST.length === 1;

  function setPlaying(playing) {
    isPlaying = playing;

    const label = playing ? "Tắt nhạc" : "Bật nhạc";
    toggleButton.classList.toggle("playing", playing);
    toggleButton.setAttribute("aria-pressed", String(playing));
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

  function pauseForHidden() {
    if (audio.paused) return;
    resumeOnReturn = true;
    pause();
  }

  function handleVisibilityChange() {
    if (document.hidden) {
      pauseForHidden();
    } else if (resumeOnReturn) {
      resumeOnReturn = false;
      play();
    }
  }

  // Chỉ xảy ra khi có từ 2 bài trở lên (1 bài thì audio.loop = true).
  function playNextTrack() {
    trackIndex = (trackIndex + 1) % PLAYLIST.length;
    audio.src = PLAYLIST[trackIndex];
    play();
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

  toggleButton.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (isPlaying) pause();
    else play();
  });

  document.addEventListener("visibilitychange", handleVisibilityChange);
  // Dự phòng cho Safari iOS và trình duyệt trong app (Zalo, Messenger).
  window.addEventListener("pagehide", pauseForHidden);

  waitForGesture();
})();
