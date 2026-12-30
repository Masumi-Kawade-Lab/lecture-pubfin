// 公開用に足した動き：指でのページ送りと、iPhone での音声の準備
(function () {
  const deck = document.getElementById("deck");
  let x = 0, y = 0;
  deck.addEventListener("touchstart", function (e) {
    // 動画の上の指の動きは、動画の操作に使う
    x = e.touches.length === 1 && !e.target.closest("video") ? e.touches[0].clientX : NaN;
    y = e.touches[0].clientY;
  }, { passive: true });
  deck.addEventListener("touchend", function (e) {
    const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y;
    if (!(Math.abs(dx) >= 45) || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    document.getElementById(dx < 0 ? "nextBtn" : "prevBtn").click();
  }, { passive: true });
  // iOS は、操作の中で一度読み込んだ音声だけを、後から続けて再生できる
  document.getElementById("audioBtn").addEventListener("click", function () {
    document.querySelectorAll("audio, video").forEach(function (a) { if (a.paused) a.load(); });
  }, { capture: true, once: true });
})();
