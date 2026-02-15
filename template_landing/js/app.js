// Hero slider simple JS
window.addEventListener("DOMContentLoaded", function () {
  var images = document.querySelectorAll(".hero-slider .hero-image");
  if (!images.length) return;
  var current = 0;
  images[current].classList.add("active");
  setInterval(function () {
    images[current].classList.remove("active");
    current = (current + 1) % images.length;
    images[current].classList.add("active");
  }, 3500);
});
