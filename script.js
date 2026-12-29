(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Reveal on scroll
  var items = document.querySelectorAll('.rv');
  if (!('IntersectionObserver' in window) || reduce) {
    for (var i = 0; i < items.length; i++) items[i].classList.add('in');
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  }

  // Header background + reading rule
  var header = document.querySelector('.top');
  var rule = document.getElementById('rule');
  var ticking = false;
  var ticking2 = false;

  function paint() {
    var y = window.scrollY || document.documentElement.scrollTop;
    header.classList.toggle('solid', y > 24);
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var p = h > 0 ? Math.min(1, Math.max(0, y / h)) : 0;
    rule.style.transform = 'scaleX(' + p + ')';
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(paint);
  }, { passive: true });

  // Light parallax on the two full-bleed plates, desktop only
  var plates = Array.prototype.slice.call(document.querySelectorAll('.plate img'));
  var wide = window.matchMedia('(min-width: 760px)');

  function parallax() {
    if (!wide.matches || reduce) {
      plates.forEach(function (img) { img.style.transform = ''; });
      return;
    }
    var vh = window.innerHeight;
    plates.forEach(function (img) {
      var box = img.parentNode.getBoundingClientRect();
      if (box.bottom < 0 || box.top > vh) return;
      var p = (box.top + box.height / 2 - vh / 2) / vh;
      img.style.transform = 'translate3d(0,' + (p * -26).toFixed(2) + 'px,0) scale(1.06)';
    });
  }

  if (!reduce) {
    window.addEventListener('scroll', function () {
      if (ticking2) return;
      ticking2 = true;
      window.requestAnimationFrame(function () { parallax(); ticking2 = false; });
    }, { passive: true });
    window.addEventListener('resize', parallax);
    parallax();
  }

  paint();
})();
