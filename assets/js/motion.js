// 시스템에서 '동작 줄이기'를 켠 방문자에게는 자동 재생 대신 재생 버튼을 보여줍니다.
if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll("video[autoplay]").forEach(function (v) {
    v.removeAttribute("autoplay"); v.pause(); v.controls = true;
  });
}
