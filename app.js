/* ============================================================
   Dr. Omid Majidian — Urology Education Hub
   App logic: language switching, rendering, filtering, reader
   ============================================================ */

(function () {
  'use strict';

  var LANG_KEY = 'om_lang';

  var ICONS = {
    prostate: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="11" r="8"/><circle cx="12" cy="11" r="3.4"/><path d="M12 17.5V21"/></svg>',
    stones: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6.5 12 3l4 3.5-4 3.5-4-3.5Z"/><path d="m5 14.5 3-2.2 3 2.2-3 2.2-3-2.2Z"/><path d="m13 14.5 3-2.2 3 2.2-3 2.2-3-2.2Z"/><path d="m8.5 20 2.5-1.8 2.5 1.8L11 21.8 8.5 20Z"/></svg>',
    cancers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 5 6v5.2c0 4.5 3 8 7 9.8 4-1.8 7-5.3 7-9.8V6l-7-3Z"/><path d="M12 8.5v7M8.5 12h7"/></svg>',
    infections: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><path d="M12 2.5V7M12 17v4.5M2.5 12H7M17 12h4.5M5.3 5.3l3.1 3.1M15.6 15.6l3.1 3.1M18.7 5.3l-3.1 3.1M8.4 15.6l-3.1 3.1"/><circle cx="10.4" cy="11" r=".7" fill="currentColor"/><circle cx="13.6" cy="13" r=".7" fill="currentColor"/></svg>',
    mens: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="14" r="6"/><path d="M14.4 9.6 20 4M15 4h5v5"/></svg>',
    surgery: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20c2-1 3-2 4.2-4.2L16.5 5.2a2.1 2.1 0 0 1 3 3L9 16.4C7.6 17.8 6.2 19 4 20Z"/><path d="m13.8 8.2 2.2 2.2"/></svg>',
    pediatric: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="7.5" r="3"/><path d="M5.5 20.5c.5-4.2 2.8-6.6 6.5-6.6s6 2.4 6.5 6.6"/></svg>',
    symptoms: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h4l2-5.5 4 11 2-5.5h6"/></svg>',
    arrow: '<svg class="icon-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    share: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.3 1.3M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.3-1.3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  var state = {
    lang: 'fa',
    articles: Array.isArray(window.URO_ARTICLES) ? window.URO_ARTICLES : [],
    categories: Array.isArray(window.URO_CATEGORIES) ? window.URO_CATEGORIES : [],
    list: { cat: 'all', q: '' }
  };

  /* ---------------- helpers ---------------- */

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  function toFa(str) {
    var map = { '0': '۰', '1': '۱', '2': '۲', '3': '۳', '4': '۴', '5': '۵', '6': '۶', '7': '۷', '8': '۸', '9': '۹' };
    return String(str).replace(/[0-9]/g, function (d) { return map[d]; });
  }

  function num(n) { return state.lang === 'fa' ? toFa(n) : String(n); }

  function tr(fa, en) { return state.lang === 'fa' ? fa : en; }

  function getLang() {
    try {
      var saved = localStorage.getItem(LANG_KEY);
      if (saved === 'fa' || saved === 'en') return saved;
    } catch (e) {}
    return 'fa';
  }

  function saveLang(lang) {
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
  }

  function categoryById(id) {
    for (var i = 0; i < state.categories.length; i++) {
      if (state.categories[i].id === id) return state.categories[i];
    }
    return null;
  }

  function catName(id) {
    var c = categoryById(id);
    return c ? c.name[state.lang] : '';
  }

  function findArticle(slug) {
    for (var i = 0; i < state.articles.length; i++) {
      if (state.articles[i].slug === slug) return state.articles[i];
    }
    return null;
  }

  function sortArticles(list) {
    return list.slice().sort(function (a, b) {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return 0;
    });
  }

  function articleCard(article) {
    var lang = state.lang;
    var cat = categoryById(article.category);
    var icon = cat ? (ICONS[cat.icon] || ICONS.prostate) : ICONS.prostate;
    return (
      '<article class="article-card reveal">' +
        '<a class="card-link" href="article.html?slug=' + encodeURIComponent(article.slug) + '">' +
          '<span class="cat-tag"><span class="cat-ic" aria-hidden="true">' + icon + '</span>' + (cat ? cat.name[lang] : '') + '</span>' +
          '<h3>' + article.title[lang] + '</h3>' +
          '<p>' + article.excerpt[lang] + '</p>' +
          '<div class="card-foot">' +
            '<span class="meta-dot">' + num(article.read) + ' ' + tr('دقیقه مطالعه', 'min read') + '</span>' +
            '<span class="read-more">' + tr('خواندن مقاله', 'Read article') + ' ' + ICONS.arrow + '</span>' +
          '</div>' +
        '</a>' +
      '</article>'
    );
  }

  /* ---------------- language ---------------- */

  function applyStaticLanguage(lang) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';

    $all('[data-fa]').forEach(function (el) {
      var val = el.getAttribute(lang === 'fa' ? 'data-fa' : 'data-en');
      if (val !== null) el.textContent = val;
    });

    $all('[data-fa-ph]').forEach(function (el) {
      var val = el.getAttribute(lang === 'fa' ? 'data-fa-ph' : 'data-en-ph');
      if (val !== null) el.setAttribute('placeholder', val);
    });

    $all('.lang-switch [data-lang]').forEach(function (btn) {
      var active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function setLanguage(lang) {
    if (lang !== 'fa' && lang !== 'en') return;
    state.lang = lang;
    saveLang(lang);
    applyStaticLanguage(lang);
    renderPage();
  }

  function bindLanguage() {
    $all('.lang-switch [data-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setLanguage(btn.getAttribute('data-lang'));
      });
    });
  }

  /* ---------------- shared UI ---------------- */

  function setupHeader() {
    var header = $('#siteHeader');
    if (header) {
      var onScroll = function () {
        header.classList.toggle('scrolled', window.scrollY > 8);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    var menuBtn = $('#menuBtn');
    var mobNav = $('#mobileNav');
    if (menuBtn && mobNav) {
      var close = function () {
        header.classList.remove('menu-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      };
      menuBtn.addEventListener('click', function () {
        var open = header.classList.toggle('menu-open');
        menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      $all('a', mobNav).forEach(function (a) { a.addEventListener('click', close); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
      document.addEventListener('click', function (e) {
        if (!header.contains(e.target)) close();
      });
    }
  }

  var revealObserver = null;
  function setupReveal() {
    var els = $all('.reveal:not(.in)');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    }
    els.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------------- home ---------------- */

  function renderHome() {
    var lang = state.lang;

    var topicGrid = $('#topicGrid');
    if (topicGrid) {
      topicGrid.innerHTML = state.categories.map(function (cat) {
        var count = state.articles.filter(function (a) { return a.category === cat.id; }).length;
        return (
          '<a class="topic-card reveal" href="articles.html?cat=' + encodeURIComponent(cat.id) + '">' +
            '<span class="topic-icon" aria-hidden="true">' + (ICONS[cat.icon] || ICONS.prostate) + '</span>' +
            '<h3>' + cat.name[lang] + '</h3>' +
            '<p>' + cat.desc[lang] + '</p>' +
            '<span class="topic-foot"><span>' + num(count) + ' ' + tr('مقاله', count === 1 ? 'article' : 'articles') + '</span>' + ICONS.arrow + '</span>' +
          '</a>'
        );
      }).join('');
    }

    var featuredGrid = $('#featuredGrid');
    if (featuredGrid) {
      var featured = sortArticles(state.articles).filter(function (a) { return a.featured; });
      if (!featured.length) featured = sortArticles(state.articles).slice(0, 6);
      featuredGrid.innerHTML = featured.map(articleCard).join('');
    }

    document.title = tr('دکتر امید مجیدیان | مرکز آموزش سلامت اورولوژی', 'Dr. Omid Majidian | Urology Education Hub');
    setupReveal();
  }

  /* ---------------- articles listing ---------------- */

  function currentListState() {
    if (state._listInit) return state.list;
    state._listInit = true;
    var params = new URLSearchParams(window.location.search);
    var cat = params.get('cat');
    if (cat && categoryById(cat)) state.list.cat = cat;
    return state.list;
  }

  function renderChips() {
    var wrap = $('#categoryChips');
    if (!wrap) return;
    var lang = state.lang;
    var list = currentListState();

    var chips = [
      '<button type="button" class="chip-btn' + (list.cat === 'all' ? ' active' : '') + '" data-cat="all" aria-pressed="' + (list.cat === 'all') + '">' +
        tr('همه', 'All') + ' <span class="chip-count">' + num(state.articles.length) + '</span></button>'
    ];
    state.categories.forEach(function (cat) {
      var count = state.articles.filter(function (a) { return a.category === cat.id; }).length;
      chips.push(
        '<button type="button" class="chip-btn' + (list.cat === cat.id ? ' active' : '') + '" data-cat="' + cat.id + '" aria-pressed="' + (list.cat === cat.id) + '">' +
          cat.name[lang] + ' <span class="chip-count">' + num(count) + '</span></button>'
      );
    });
    wrap.innerHTML = chips.join('');
  }

  function filteredArticles() {
    var list = currentListState();
    var q = (list.q || '').trim().toLowerCase();
    return sortArticles(state.articles).filter(function (a) {
      if (list.cat !== 'all' && a.category !== list.cat) return false;
      if (!q) return true;
      var hay = [
        a.title.fa, a.title.en, a.excerpt.fa, a.excerpt.en,
        catName(a.category)
      ].join(' ').toLowerCase();
      return hay.indexOf(q) !== -1;
    });
  }

  function renderList() {
    var grid = $('#articlesGrid');
    var empty = $('#emptyState');
    var countEl = $('#resultCount');
    if (!grid) return;

    var items = filteredArticles();
    grid.innerHTML = items.map(articleCard).join('');
    if (empty) empty.hidden = items.length !== 0;
    if (countEl) {
      countEl.textContent = state.lang === 'fa'
        ? num(items.length) + ' مقاله یافت شد'
        : (items.length === 1 ? '1 article found' : items.length + ' articles found');
    }
    setupReveal();
  }

  function bindListControls() {
    var search = $('#articleSearch');
    var chips = $('#categoryChips');

    if (chips) {
      chips.addEventListener('click', function (e) {
        var btn = e.target.closest ? e.target.closest('.chip-btn') : null;
        if (!btn) return;
        currentListState().cat = btn.getAttribute('data-cat') || 'all';
        renderChips();
        renderList();
      });
    }

    if (search) {
      search.value = currentListState().q || '';
      search.addEventListener('input', function () {
        currentListState().q = search.value;
        renderList();
      });
    }
  }

  function renderArticlesPage() {
    renderChips();
    renderList();
    document.title = tr('مقالات آموزشی اورولوژی | دکتر امید مجیدیان', 'Urology Articles | Dr. Omid Majidian');
  }

  /* ---------------- article reader ---------------- */

  function renderArticlePage() {
    var root = $('#articleRoot');
    if (!root) return;

    var params = new URLSearchParams(window.location.search);
    var slug = params.get('slug');
    var article = slug ? findArticle(slug) : null;
    var lang = state.lang;

    var progress = $('#readingProgress');

    if (!article) {
      if (progress) progress.style.width = '0';
      var crumbMissing = $('#crumbTitle');
      if (crumbMissing) crumbMissing.textContent = tr('مقاله یافت نشد', 'Article not found');
      root.innerHTML =
        '<div class="not-found">' +
          '<h1>' + tr('مقاله مورد نظر پیدا نشد', 'Article not found') + '</h1>' +
          '<p>' + tr('ممکن است این مقاله حذف شده یا نشانی آن تغییر کرده باشد.', 'This article may have been removed or the link may be incorrect.') + '</p>' +
          '<a class="btn btn-primary" href="articles.html">' + tr('مشاهده همه مقالات', 'Browse all articles') + '</a>' +
        '</div>';
      document.title = tr('مقاله یافت نشد | دکتر امید مجیدیان', 'Article not found | Dr. Omid Majidian');
      return;
    }

    var cat = categoryById(article.category);
    var catIcon = cat ? (ICONS[cat.icon] || ICONS.prostate) : ICONS.prostate;
    var bodyHtml = article.body[lang];
    var takeaways = article.takeaways[lang];
    var faqs = article.faq[lang];

    $('#crumbTitle').textContent = article.title[lang];
    document.title = article.title[lang] + tr(' | دکتر امید مجیدیان', ' | Dr. Omid Majidian');

    var metaDesc = $('#metaDescription');
    if (metaDesc) metaDesc.setAttribute('content', article.excerpt[lang]);

    var related = state.articles.filter(function (a) {
      return a.category === article.category && a.slug !== article.slug;
    });
    if (related.length < 3) {
      state.articles.forEach(function (a) {
        if (related.length < 3 && a.slug !== article.slug && related.indexOf(a) === -1) related.push(a);
      });
    }
    related = related.slice(0, 3);

    root.innerHTML =
      '<header class="article-head">' +
        '<a class="cat-tag cat-tag-lg" href="articles.html?cat=' + encodeURIComponent(article.category) + '">' +
          '<span class="cat-ic" aria-hidden="true">' + catIcon + '</span>' + (cat ? cat.name[lang] : '') +
        '</a>' +
        '<h1>' + article.title[lang] + '</h1>' +
        '<p class="article-excerpt">' + article.excerpt[lang] + '</p>' +
        '<div class="article-meta">' +
          '<span class="meta-item"><strong>' + tr('نویسنده', 'Author') + ':</strong> ' + tr('دکتر امید مجیدیان', 'Dr. Omid Majidian') + '</span>' +
          '<span class="meta-item"><strong>' + tr('آخرین بازبینی', 'Last reviewed') + ':</strong> ' + article.date[lang] + '</span>' +
          '<span class="meta-item"><strong>' + tr('زمان مطالعه', 'Reading time') + ':</strong> ' + num(article.read) + ' ' + tr('دقیقه', 'min') + '</span>' +
          '<button class="share-btn" id="shareBtn" type="button">' + ICONS.share + '<span>' + tr('کپی لینک مقاله', 'Copy link') + '</span></button>' +
        '</div>' +
      '</header>' +

      '<div class="article-layout">' +
        '<aside class="article-aside">' +
          '<div class="takeaways">' +
            '<h2>' + tr('نکته‌های کلیدی', 'Key takeaways') + '</h2>' +
            '<ul>' + takeaways.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>' +
          '</div>' +
          '<nav class="toc" aria-label="' + tr('فهرست مطالب', 'Table of contents') + '">' +
            '<h3>' + tr('در این مقاله می‌خوانید', 'In this article') + '</h3>' +
            '<ol id="tocList"></ol>' +
          '</nav>' +
        '</aside>' +

        '<div class="article-main">' +
          '<div class="article-body" id="articleBody">' + bodyHtml + '</div>' +

          '<section class="faq-section">' +
            '<h2>' + tr('پرسش‌های رایج', 'Frequently asked questions') + '</h2>' +
            faqs.map(function (f) {
              return '<details class="faq-item"><summary>' + f.q + '</summary><div class="faq-answer"><p>' + f.a + '</p></div></details>';
            }).join('') +
          '</section>' +

          '<div class="disclaimer">' +
            '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 8v5M12 16.2v.2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
            '<p>' + tr(
              'این مطلب صرفاً برای آموزش عمومی تهیه شده و جایگزین ویزیت، تشخیص یا درمان پزشکی نیست. در صورت داشتن علائم نگران‌کننده با پزشک خود مشورت کنید.',
              'This article is for general education only and does not replace a medical consultation, diagnosis or treatment. If you have concerning symptoms, please see a doctor.'
            ) + '</p>' +
          '</div>' +

          '<div class="article-cta">' +
            '<div>' +
              '<h3>' + tr('سؤالی درباره علائم خود دارید؟', 'Have questions about your symptoms?') + '</h3>' +
              '<p>' + tr('برای ارزیابی حضوری و مشاوره تخصصی می‌توانید نوبت بگیرید.', 'Book an in-person visit for a personalized assessment.') + '</p>' +
            '</div>' +
            '<a class="btn btn-primary" href="https://doctoreto.com/doctor/dr-omid-majidian/MzKPAN" target="_blank" rel="noopener">' +
              tr('رزرو نوبت در دکترتو', 'Book via Doctoreto') + ' ' + ICONS.arrow +
            '</a>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<section class="related-section">' +
        '<h2>' + tr('مطالب مرتبط', 'Related articles') + '</h2>' +
        '<div class="article-grid">' + related.map(articleCard).join('') + '</div>' +
      '</section>';

    buildToc();
    bindShare();
    setupReadingProgress();
    setupReveal();
  }

  function buildToc() {
    var body = $('#articleBody');
    var toc = $('#tocList');
    if (!body || !toc) return;
    var headings = $all('h2', body);
    if (!headings.length) {
      var nav = toc.closest ? toc.closest('.toc') : null;
      if (nav) nav.style.display = 'none';
      return;
    }
    toc.innerHTML = headings.map(function (h, i) {
      var id = 'sec-' + (i + 1);
      h.id = id;
      return '<li><a href="#' + id + '">' + h.textContent + '</a></li>';
    }).join('');

    $all('a', toc).forEach(function (a) {
      a.addEventListener('click', function (e) {
        var target = document.getElementById(a.getAttribute('href').slice(1));
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (history.replaceState) {
          try { history.replaceState(null, '', '#' + target.id); } catch (err) {}
        }
      });
    });
  }

  function bindShare() {
    var btn = $('#shareBtn');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var label = btn.querySelector('span');
      var original = label.textContent;
      var done = function () {
        label.textContent = tr('لینک کپی شد ✓', 'Link copied ✓');
        setTimeout(function () { label.textContent = original; }, 2200);
      };
      var url = window.location.href;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done, function () { fallbackCopy(url, done); });
      } else {
        fallbackCopy(url, done);
      }
    });
  }

  function fallbackCopy(text, cb) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      cb();
    } catch (e) {}
  }

  function setupReadingProgress() {
    var bar = $('#readingProgress');
    var body = $('#articleBody');
    if (!bar || !body) return;

    var onScroll = function () {
      var rect = body.getBoundingClientRect();
      var start = rect.top + window.scrollY - 140;
      var total = rect.height - window.innerHeight + 240;
      var pct = 0;
      if (total > 0) {
        pct = Math.max(0, Math.min(1, (window.scrollY - start) / total));
      }
      bar.style.width = (pct * 100).toFixed(2) + '%';
    };
    bar.style.width = '0';
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
  }

  /* ---------------- boot ---------------- */

  function renderPage() {
    var page = document.body.getAttribute('data-page');
    if (page === 'home') renderHome();
    else if (page === 'articles') renderArticlesPage();
    else if (page === 'article') renderArticlePage();
    setupReveal();
  }

  function init() {
    state.lang = getLang();
    try {
      var qlang = new URLSearchParams(window.location.search).get('lang');
      if (qlang === 'fa' || qlang === 'en') {
        state.lang = qlang;
        saveLang(qlang);
      }
    } catch (e) {}
    applyStaticLanguage(state.lang);
    bindLanguage();
    setupHeader();
    setupReveal();

    var page = document.body.getAttribute('data-page');
    if (page === 'articles') bindListControls();

    renderPage();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
