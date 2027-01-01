// The 3D scene at the top of the home page.
// It is a short silent film (made in 3D beforehand), so phones only play a video and stay fast.
// The page shows a still picture first. If the film cannot play, the finished still picture stays.
(function () {
  'use strict';
  var box = document.querySelector('[data-scene]');
  if (!box) return;
  var LOOP = 4.6;                 // after the opening, the film repeats from this second
  var html = document.documentElement;
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches; // visitor asked for less movement
  var saver = navigator.connection && navigator.connection.saveData; // visitor is saving data
  function still() { box.classList.remove('is-playing'); box.classList.add('is-still'); }
  if (calm || saver) { still(); return; }

  var film = document.createElement('video');
  film.muted = true; film.playsInline = true; film.preload = 'auto';
  film.setAttribute('muted', ''); film.setAttribute('playsinline', '');
  film.setAttribute('aria-hidden', 'true'); film.tabIndex = -1;
  var type = film.canPlayType('video/webm; codecs="vp9"') ? 'webm' : 'mp4';
  var seen = true, from = 0;

  function play() {
    var p = film.play();
    if (p && p.catch) p.catch(function (e) { if (e.name !== 'AbortError') still(); }); // for example iPhone low power mode
  }
  function pick(start) {          // dark and light pages each have their own film
    from = start;
    film.src = 'assets/video/symbiux-' + (html.getAttribute('data-theme') === 'light' ? 'light' : 'dark') + '.' + type;
    if (seen) play();
  }
  film.addEventListener('loadedmetadata', function () { if (from) film.currentTime = from; });
  film.addEventListener('playing', function () { box.classList.remove('is-still'); box.classList.add('is-playing'); });
  film.addEventListener('ended', function () { film.currentTime = LOOP; if (seen) play(); });
  film.addEventListener('error', still);

  // Stop while the scene is off screen, to save battery.
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) {
      seen = e[0].isIntersecting;
      if (!film.src) return;
      if (seen) play(); else film.pause();
    }).observe(box);
  }
  new MutationObserver(function () { if (film.src) { still(); pick(LOOP); } })
    .observe(html, { attributes: true, attributeFilter: ['data-theme'] });

  function begin() { box.appendChild(film); pick(0); }
  if (document.readyState === 'complete') begin(); else addEventListener('load', begin); // the page itself loads first
})();
