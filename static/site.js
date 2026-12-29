// Site behaviour. Kept in an external file so the CSP can forbid inline scripts.
(function () {
  // ---- menu ----
  var mb = document.getElementById('mb'), nv = document.getElementById('nav');
  if (mb && nv) {
    mb.addEventListener('click', function () {
      var opening = nv.hidden;
      nv.hidden = !opening;
      mb.textContent = opening ? 'CLOSE' : 'MENU';
      mb.setAttribute('aria-expanded', String(opening));
    });
  }

  // ---- contact form (mailto fallback) ----
  var form = document.getElementById('cf');
  if (form && form.dataset.mailto) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var n = form.elements.name.value, m = form.elements.email.value, b = form.elements.message.value;
      location.href = 'mailto:' + form.dataset.mailto +
        '?subject=' + encodeURIComponent('Portfolio message from ' + n) +
        '&body=' + encodeURIComponent(b + '\n\n' + n + ' <' + m + '>');
    });
  }

  // ---- whole-site search (projects + articles) ----
  var toggle = document.getElementById('search-toggle');
  var panel = document.getElementById('site-search-panel');
  var input = document.getElementById('site-search-input');
  var results = document.getElementById('site-search-results');
  var searchStatus = document.getElementById('site-search-status');
  var searchView = document.getElementById('site-search-view');
  var siteContent = document.getElementById('site-content');
  if (toggle && panel && input && results && searchStatus && searchView && siteContent) {
    var searchIndex = null, searchLoad = null, searchTimer = null, requestId = 0;
    var loadSearchIndex = function () {
      if (searchIndex) return Promise.resolve(searchIndex);
      if (!searchLoad) searchLoad = fetch(input.dataset.index, { credentials: 'same-origin' })
        .then(function (r) { return r.ok ? r.json() : Promise.reject(new Error('index unavailable')); })
        .then(function (data) { searchIndex = data; return data; });
      return searchLoad;
    };
    var highlight = function (el, text, terms) {
      el.textContent = '';
      if (!terms.length) { el.textContent = text; return; }
      var rx = new RegExp('(' + terms.map(function (x) { return x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|') + ')', 'gi');
      text.split(rx).forEach(function (part, i) {
        if (i % 2) { var mark = document.createElement('mark'); mark.textContent = part; el.appendChild(mark); }
        else if (part) el.appendChild(document.createTextNode(part));
      });
    };
    var closeSearch = function () {
      panel.hidden = true; searchView.hidden = true; siteContent.hidden = false;
      input.value = ''; results.textContent = ''; searchStatus.textContent = '';
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open site search');
    };
    toggle.addEventListener('click', function () {
      var opening = panel.hidden;
      panel.hidden = !opening;
      searchView.hidden = !opening; siteContent.hidden = opening;
      if (!opening) { input.value = ''; results.textContent = ''; searchStatus.textContent = ''; }
      toggle.setAttribute('aria-expanded', String(opening));
      toggle.setAttribute('aria-label', opening ? 'Close site search' : 'Open site search');
      if (opening) input.focus();
    });
    input.addEventListener('input', function () {
      clearTimeout(searchTimer);
      var id = ++requestId;
      searchTimer = setTimeout(function () {
        var q = input.value.trim(), terms = q.toLowerCase().split(/\s+/).filter(Boolean);
        results.textContent = '';
        if (!terms.length) { searchStatus.textContent = ''; return; }
        searchStatus.textContent = 'SEARCHING…';
        loadSearchIndex().then(function (items) {
          if (id !== requestId) return;
          var matches = items.map(function (item) {
            var fields = [item.t, item.c, item.d, item.b].map(function (x) { return String(x || '').toLowerCase(); });
            var all = terms.every(function (term) { return fields.some(function (field) { return field.indexOf(term) !== -1; }); });
            if (!all) return null;
            var score = terms.reduce(function (n, term) { return n + (fields[0].indexOf(term) >= 0 ? 8 : 0) + (fields[1].indexOf(term) >= 0 ? 4 : 0) + (fields[2].indexOf(term) >= 0 ? 2 : 0) + (fields[3].indexOf(term) >= 0 ? 1 : 0); }, 0);
            var at = item.b ? Math.max(0, item.b.toLowerCase().indexOf(terms[0])) : -1;
            var snippet = at >= 0 ? (at > 42 ? '…' : '') + item.b.slice(Math.max(0, at - 42), at + 118) + '…' : item.d;
            return { item: item, score: score, snippet: snippet };
          }).filter(Boolean).sort(function (a, b) { return b.score - a.score || a.item.t.localeCompare(b.item.t); });
          matches.forEach(function (hit) {
            var a = document.createElement('a'); a.className = 'site-result'; a.href = hit.item.u;
            var kind = document.createElement('span'); kind.className = 'site-result-kind'; kind.textContent = hit.item.k;
            var title = document.createElement('span'); title.className = 'site-result-title'; highlight(title, hit.item.t, terms);
            var category = document.createElement('span'); category.className = 'site-result-category'; highlight(category, hit.item.c, terms);
            var desc = document.createElement('span'); desc.className = 'site-result-desc'; highlight(desc, hit.snippet, terms);
            a.appendChild(kind); if (hit.item.c) a.appendChild(category); a.appendChild(title); a.appendChild(desc); results.appendChild(a);
          });
          searchStatus.textContent = matches.length ? matches.length + (matches.length === 1 ? ' RESULT' : ' RESULTS') : 'NO MATCHES. TRY ANOTHER WORD.';
        }).catch(function () { if (id === requestId) searchStatus.textContent = 'SEARCH IS TEMPORARILY UNAVAILABLE'; });
      }, 100);
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { input.value = ''; results.textContent = ''; searchStatus.textContent = ''; closeSearch(); toggle.focus(); }
    });
    document.addEventListener('click', function (e) { if (!panel.contains(e.target) && !toggle.contains(e.target) && !searchView.contains(e.target)) closeSearch(); });
  }

})();

// ---- jump path scroll-spy ----
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('.jump-path a[data-jump]'));
  if (!links.length) return;
  var sections = links.map(function (a) { return document.getElementById(a.dataset.jump); }).filter(Boolean);
  var setActive = function () {
    var current = sections[0];
    sections.forEach(function (sec) { if (sec.getBoundingClientRect().top <= innerHeight * 0.45) current = sec; });
    links.forEach(function (a) {
      var on = current && a.dataset.jump === current.id;
      a.classList.toggle('active', !!on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  };
  links.forEach(function (a) {
    a.addEventListener('click', function () {
      links.forEach(function (x) { x.classList.toggle('active', x === a); });
    });
  });
  addEventListener('hashchange', function () { setTimeout(setActive, 50); });
  var ticking = false;
  addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(function () { setActive(); ticking = false; }); }
  }, { passive: true });
  addEventListener('resize', setActive);
  setActive();

  // ---- visitor count (once per session; hidden if service is down) ----
  // Offset for visitors before this counter existed: display reads 267 at
  // total_hits 13, and real increments add on top from there.
  var VISITOR_OFFSET = 254;
  var vc = document.getElementById('visitor-count');
  if (vc) {
    var showCount = function (n) {
      if (typeof n === 'number' && isFinite(n) && n > 0) {
        vc.textContent = 'VISITORS ' + (n + VISITOR_OFFSET).toLocaleString('en-US');
        vc.hidden = false;
      }
    };
    var cached = null;
    try { cached = sessionStorage.getItem('visitor-count-v3'); } catch (e) {}
    if (cached) showCount(parseInt(cached, 10));
    else {
      fetch('/api/visitors/', { credentials: 'omit' })
        .then(function (r) { return r.ok ? r.json() : Promise.reject(new Error('counter unavailable')); })
        .catch(function () {
          return fetch('https://hitscounter.dev/api/hit?output=json&url=' + encodeURIComponent('https://0x4rc4n3.vercel.app'), { credentials: 'omit' })
            .then(function (r) { return r.ok ? r.json() : Promise.reject(new Error('counter unavailable')); });
        })
        .then(function (d) {
          showCount(d && d.total_hits);
          try { sessionStorage.setItem('visitor-count-v3', String(d.total_hits)); } catch (e) {}
        })
        .catch(function () { /* stay hidden, no fake count */ });
    }
  }
})();

// ---- header/footer heights -> CSS vars (jump path centres between them) ----
(function () {
  var header = document.querySelector('header');
  var footer = document.querySelector('footer');
  var setVars = function () {
    if (header) document.documentElement.style.setProperty('--header-h', header.offsetHeight + 'px');
    if (footer) document.documentElement.style.setProperty('--footer-h', footer.offsetHeight + 'px');
  };
  setVars();
  addEventListener('resize', setVars);
  if (window.ResizeObserver) {
    var ro = new ResizeObserver(setVars);
    if (header) ro.observe(header);
    if (footer) ro.observe(footer);
  }
})();
