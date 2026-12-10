(function () {
  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('nav-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
    });
    menu.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        menu.classList.remove('open');
        toggle.setAttribute('aria-expanded', false);
      }
    });
  }

  // Reveal on scroll
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });

  // Animated counters
  function count(el) {
    var target = +el.dataset.count, suffix = el.dataset.suffix || '';
    if (reduce) { el.textContent = target + suffix; return; }
    var start = null, dur = 1600;
    function step(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var cio = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { count(en.target); cio.unobserve(en.target); }
    });
  }, { threshold: 0.6 });
  document.querySelectorAll('.stat-num').forEach(function (el) { cio.observe(el); });

  // Contact form: validate, then open WhatsApp with the message
  var PHONE = "9779803399933";          // WhatsApp number (country code, no +)
  var form = document.getElementById("contact-form");
  if (form) {
    var status = document.getElementById("form-status");

    var getData = function () {
      return {
        name: form.elements["name"].value.trim(),
        phone: form.elements["phone"].value.trim(),
        message: form.elements["message"].value.trim()
      };
    };

    var valid = function (d) {
      if (!d.name || !d.phone || !d.message) {
        if (status) status.textContent = "Please fill in your name, phone number and message.";
        return false;
      }
      if (status) status.textContent = "";
      return true;
    };

    var body = function (d) {
      return "Name: " + d.name + "\nPhone: " + d.phone + "\n\n" + d.message;
    };

    var sendWhatsApp = function () {
      var d = getData();
      if (!valid(d)) return;
      window.open("https://wa.me/" + PHONE + "?text=" + encodeURIComponent(body(d)), "_blank", "noopener");
    };

    var wa = document.getElementById("send-wa");
    if (wa) wa.addEventListener("click", sendWhatsApp);

    // Pressing Enter in a field uses WhatsApp
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      sendWhatsApp();
    });
  }
})();

