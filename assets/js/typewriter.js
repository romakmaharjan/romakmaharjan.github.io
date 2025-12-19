document.addEventListener('DOMContentLoaded', function () {
  new TypeIt('#profession', {
    strings: ['IT Enthusiast'],
    speed: 100,
    breakLines: false,
    autoStart: true,
    loop: true,
  }).go();
});
