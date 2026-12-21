(function () {
  // Mobiel menu
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Menu sluiten' : 'Menu openen');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Tabs (per groep)
  Array.prototype.forEach.call(document.querySelectorAll('[role="tablist"]'), function (list) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
    function select(tab) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { select(tab); });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (next) { e.preventDefault(); select(next); next.focus(); }
      });
    });
  });

  // Rekensom
  var prijs = document.getElementById('prijs');
  var pakket = document.getElementById('pakket');
  var nl = function (n, d) { return n.toLocaleString('nl-NL', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); };
  function calc() {
    var p = Number(prijs.value);
    var k = Number(pakket.value);
    var totaal = Math.ceil(k / p);
    var perWeek = totaal / 13;
    document.getElementById('prijs-out').textContent = '€' + p;
    document.getElementById('pakket-out').textContent = (k > 3500 ? 'Groei, €' : 'Basis, €') + nl(k);
    pakket.setAttribute('aria-valuetext', (k > 3500 ? 'Online Groei, €' : 'Online Basis, €') + nl(k));
    document.getElementById('uren-totaal').textContent = nl(totaal);
    document.getElementById('uren-week').textContent = nl(Math.round(perWeek));
    document.getElementById('per-baan').textContent = nl(perWeek / 5, 1);
  }
  if (prijs && pakket) {
    prijs.addEventListener('input', calc);
    pakket.addEventListener('input', calc);
    calc();
  }

  // Secties zacht laten verschijnen
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && 'IntersectionObserver' in window) {
    var els = document.querySelectorAll('.stat, .quote, .card, .steps li, .channel, .plan, .phone-wrap, .rival, .pillar, .day, .flow-step');
    els.forEach(function (el) { el.classList.add('reveal'); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  }
})();
