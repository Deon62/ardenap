// Ardena Platforms Africa: navigation, scroll motion and forms. Same behaviour as oryne.org.
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Mobile menu ---------- */
  var wrap = document.querySelector('.nav-wrap');
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('mobile-menu');
  function setOpen(open) {
    if (!wrap || !menu || !toggle) return;
    wrap.classList.toggle('is-open', open);
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (toggle) toggle.addEventListener('click', function () { setOpen(!wrap.classList.contains('is-open')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  window.matchMedia('(min-width: 1024px)').addEventListener('change', function (e) { if (e.matches) setOpen(false); });
  if (menu) menu.querySelectorAll('a[href^="/"]').forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });

  // Mobile quick bar appears once the visitor scrolls past the first screen.
  var bar = document.querySelector('.mobile-bar');
  if (bar) {
    var onScroll = function () { bar.classList.toggle('is-shown', window.scrollY > window.innerHeight * 0.6); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Scroll motion ---------- */
  // 1. Headlines: wrap each word so it can rise out of a mask.
  document.querySelectorAll('main h1, main .h2, main .display').forEach(function (h) {
    if (h.children.length) return; // only plain-text headings
    var words = h.textContent.trim().split(/\s+/);
    h.setAttribute('aria-label', h.textContent.trim());
    h.textContent = '';
    words.forEach(function (word, i) {
      var w = document.createElement('span');
      w.className = 'w';
      w.setAttribute('aria-hidden', 'true');
      var inner = document.createElement('span');
      inner.textContent = word;
      inner.style.setProperty('--i', i);
      w.appendChild(inner);
      h.appendChild(w);
      if (i < words.length - 1) h.appendChild(document.createTextNode(' '));
    });
    h.classList.add('split');
    h.classList.remove('reveal');
  });

  // 2. Strong rules draw in.
  document.querySelectorAll('.index, .columns, .spec, .faq, .steps-list, .facts, .hero-foot, .detail, .timeline, .people').forEach(function (el) {
    el.classList.add('draw');
  });

  // 3. Lists and columns arrive one item after another.
  document.querySelectorAll('.index, .columns, .plans, .facts, .faq, .spec, .steps-list, .detail-grid, .timeline, .people').forEach(function (el) {
    el.classList.add('stagger');
    el.classList.remove('reveal');
    Array.prototype.forEach.call(el.children, function (child, i) { child.style.setProperty('--i', i % 8); });
  });

  var watched = document.querySelectorAll('.reveal, .split, .draw, .stagger, .facts');
  function show(el) {
    el.classList.add('is-visible');
    if (el.classList.contains('stagger')) {
      // Once everything has arrived, hover effects respond without the entrance delay.
      setTimeout(function () { el.classList.add('is-done'); }, 1400 + Math.min(el.children.length, 8) * 70);
    }
    if (el.classList.contains('facts')) countUp(el);
  }
  if (reduced || !('IntersectionObserver' in window)) {
    watched.forEach(show);
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { show(entry.target); io.unobserve(entry.target); }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    watched.forEach(function (el) { io.observe(el); });
  }

  // 4. Whole-number figures count up once (years and decimals are left alone).
  function countUp(el) {
    if (el.dataset.counted) return;
    el.dataset.counted = '1';
    el.querySelectorAll('strong').forEach(function (n) {
      var m = n.textContent.match(/^(\d{1,3})([^\d.]*)$/);
      if (!m || reduced) return;
      var target = +m[1], suffix = m[2], start = null;
      function step(t) {
        if (!start) start = t;
        var p = Math.min((t - start) / 1200, 1);
        n.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  /* ---------- Multi-step forms ---------- */
  document.querySelectorAll('form.js-steps').forEach(function (form) {
    var steps = form.querySelectorAll('.step');
    var total = steps.length, cur = 0;
    var actions = form.querySelector('.actions');
    var submit = actions.querySelector('button[type="submit"]');

    var progress = document.createElement('div');
    progress.className = 'progress';
    var list = document.createElement('ol');
    steps.forEach(function (st) {
      var li = document.createElement('li');
      li.textContent = st.getAttribute('data-title');
      list.appendChild(li);
    });
    var count = document.createElement('p');
    count.className = 'progress-count';
    count.setAttribute('aria-live', 'polite');
    progress.appendChild(count);
    progress.appendChild(list);
    form.insertBefore(progress, steps[0]);

    var back = document.createElement('button');
    back.type = 'button'; back.className = 'btn btn-line'; back.textContent = 'Back';
    var next = document.createElement('button');
    next.type = 'button'; next.className = 'btn btn-cta'; next.textContent = 'Continue';
    actions.insertBefore(back, submit);
    actions.insertBefore(next, submit);

    function chipError(group, msg) {
      var err = group.parentNode.querySelector('.chip-err');
      if (!msg) { if (err) err.remove(); return; }
      if (!err) { err = document.createElement('p'); err.className = 'chip-err'; err.setAttribute('role', 'alert'); group.parentNode.appendChild(err); }
      err.textContent = msg;
    }
    form.querySelectorAll('.chips[data-required]').forEach(function (g) {
      g.addEventListener('change', function () { chipError(g, ''); });
    });

    function valid(i) {
      var ok = true;
      steps[i].querySelectorAll('.chips[data-required]').forEach(function (g) {
        if (!g.querySelector('input:checked')) { chipError(g, g.getAttribute('data-required')); if (ok) g.querySelector('input').focus(); ok = false; }
      });
      if (!ok) return false;
      var fields = steps[i].querySelectorAll('input, select, textarea');
      for (var k = 0; k < fields.length; k++) {
        if (!fields[k].checkValidity()) { fields[k].reportValidity(); return false; }
      }
      return true;
    }

    function go(i, focus) {
      cur = i;
      steps.forEach(function (st, k) { st.hidden = k !== i; });
      Array.prototype.forEach.call(list.children, function (li, k) {
        li.className = k < i ? 'done' : k === i ? 'current' : '';
        if (k === i) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
      });
      count.textContent = 'Step ' + (i + 1) + ' of ' + total + ': ' + steps[i].getAttribute('data-title');
      back.hidden = i === 0;
      next.hidden = i === total - 1;
      submit.hidden = i !== total - 1;
      if (focus) {
        var top = form.getBoundingClientRect().top;
        if (top < 80) window.scrollBy({ top: top - 100, behavior: reduced ? 'auto' : 'smooth' });
        var first = steps[i].querySelector('input:not([type="hidden"]), textarea, select');
        if (first) first.focus({ preventScroll: true });
      }
    }
    next.addEventListener('click', function () { if (valid(cur)) go(cur + 1, true); });
    back.addEventListener('click', function () { go(cur - 1, true); });
    // Enter moves forward instead of submitting early.
    form.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA' && e.target.tagName !== 'BUTTON' && cur < total - 1) {
        e.preventDefault(); if (valid(cur)) go(cur + 1, true);
      }
    });
    form.addEventListener('submit', function (e) {
      if (cur < total - 1 || !valid(cur)) { e.preventDefault(); e.stopImmediatePropagation(); }
    });
    go(0, false);
  });

  /* ---------- Book a call: Cal.com pop-up, loaded on first click ---------- */
  var CAL_LINK = 'ardena-hbvq43/30min', CAL_NS = '30min';
  function loadCal() {
    if (window.Cal) return;
    (function (C, A, L) { var p = function (a, ar) { a.q.push(ar); }; var d = C.document; C.Cal = C.Cal || function () { var cal = C.Cal; var ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement('script')).src = A; cal.loaded = true; } if (ar[0] === L) { var api = function () { p(api, arguments); }; var namespace = ar[1]; api.q = api.q || []; if (typeof namespace === 'string') { cal.ns[namespace] = cal.ns[namespace] || api; p(cal.ns[namespace], ar); p(cal, ['initNamespace', namespace]); } else p(cal, ar); return; } p(cal, ar); }; })(window, 'https://app.cal.com/embed/embed.js', 'init');
    window.Cal('init', CAL_NS, { origin: 'https://app.cal.com' });
    window.Cal.ns[CAL_NS]('ui', { layout: 'month_view', hideEventTypeDetails: false, cssVarsPerTheme: { light: { 'cal-brand': '#007aff' }, dark: { 'cal-brand': '#007aff' } } });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-book]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button > 0) return;
    e.preventDefault();
    var menu = document.querySelector('.mobile-menu.is-open');
    if (menu) { var t = document.querySelector('.nav-toggle'); if (t) t.click(); }
    loadCal();
    window.Cal.ns[CAL_NS]('modal', { calLink: CAL_LINK, config: { layout: 'month_view' } });
  });

  /* ---------- Forms to Formspree ---------- */
  document.querySelectorAll('form.js-form').forEach(function (form) {
    var status = form.querySelector('.form-status');
    var button = form.querySelector('button[type="submit"]');
    var label = button.textContent;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      button.disabled = true;
      button.textContent = 'Sending…';
      status.className = 'form-status';
      status.textContent = '';
      // Multiple choices (checkbox chips) are sent as one comma-separated value.
      var data = new FormData(form), body = new FormData();
      data.forEach(function (v, k) { if (!body.has(k)) body.append(k, data.getAll(k).join(', ')); });
      var req = { method: 'POST', body: body, headers: { Accept: 'application/json' } };
      // The Early Partners form goes to the Aip pipeline in opabackend as JSON.
      if (form.getAttribute('data-api') === 'aip-enquiry') {
        var g = function (k) { return (body.get(k) || '').trim(); };
        var extra = [['Country of residence', g('country')], ['Interest', g('interest')]]
          .filter(function (x) { return x[1]; }).map(function (x) { return x[0] + ': ' + x[1]; }).join(String.fromCharCode(10));
        req.headers['Content-Type'] = 'application/json';
        req.body = JSON.stringify({
          name: g('full_name'), email: g('email'), phone: g('phone') || null,
          organisation: g('organisation') || null, investor_type: g('investor_category') || null,
          amount_band: g('discussion_range') || null,
          message: (extra ? extra + String.fromCharCode(10, 10) : '') + g('message'),
          website: g('_gotcha') || null
        });
      }
      fetch(form.action, req)
        .then(function (res) {
          return res.json().catch(function () { return {}; }).then(function (d) { return { ok: res.ok, status: res.status, data: d }; });
        })
        .then(function (r) {
          if (!r.ok) {
            var d = r.data || {};
            var msg = d.errors ? d.errors.map(function (x) { return x.message; }).join(' ')
              : typeof d.detail === 'string' ? d.detail
              : Array.isArray(d.detail) ? 'Please check the details you entered.' : '';
            if (r.status === 429) msg = 'Too many attempts from this connection.';
            throw new Error(msg || 'Something went wrong.');
          }
          var done = document.createElement('div');
          done.className = 'form-done';
          done.setAttribute('role', 'status');
          var h = document.createElement('h3');
          h.textContent = form.getAttribute('data-success') || 'Thank you. Your message is on its way.';
          done.appendChild(h);
          if (form.getAttribute('data-detail')) {
            var detail = document.createElement('p');
            detail.textContent = form.getAttribute('data-detail');
            done.appendChild(detail);
          }
          var p = document.createElement('p');
          p.innerHTML = 'If it is urgent, write to <a class="link" href="mailto:info@ardena.co.ke">info@ardena.co.ke</a>.';
          done.appendChild(p);
          done.tabIndex = -1;
          form.replaceWith(done);
          done.focus({ preventScroll: true });
        })
        .catch(function (err) {
          status.className = 'form-status err';
          status.textContent = err.message + ' Please try again, or email info@ardena.co.ke.';
          button.disabled = false;
          button.textContent = label;
        });
    });
  });
})();
