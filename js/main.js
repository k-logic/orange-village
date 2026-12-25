document.addEventListener('DOMContentLoaded', function () {
  // Shared header & mobile nav
  var currentPage = location.pathname.split('/').pop() || 'index.html';
  var navItems = [
    { href: 'index.html', label: 'ホーム', labelMobile: 'ホーム' },
    { href: 'information.html', label: '宿泊案内', labelMobile: '宿泊案内' },
    { href: 'bbq.html', label: 'BBQ', labelMobile: 'BBQ' },
    { href: 'tennis.html', label: 'テニス', labelMobile: 'テニス' },
    { href: 'price.html', label: '料金', labelMobile: '料金' },
    { href: 'tax.html', label: '宿泊税', labelMobile: '宿泊税' },
    { href: 'access.html', label: 'アクセス', labelMobile: 'アクセス' },
    { href: 'contact.html', label: 'ご予約', labelMobile: 'ご予約・お問い合わせ' }
  ];

  var headerEl = document.getElementById('shared-header');
  if (headerEl) {
    var headerLinks = navItems.map(function (item) {
      var cls = item.href === currentPage ? ' class="active"' : '';
      return '<li><a href="' + item.href + '"' + cls + '>' + item.label + '</a></li>';
    }).join('');

    headerEl.innerHTML = '<div class="header__inner">'
      + '<a href="index.html" class="header__logo">'
      + '<img src="./img/01/title.png" alt="オレンヂビラ湯河原">'
      + '</a>'
      + '<nav class="header__nav"><ul>' + headerLinks + '</ul></nav>'
      + '<button class="hamburger" aria-label="メニュー">'
      + '<span></span><span></span><span></span>'
      + '</button>'
      + '</div>';
  }

  var navEl = document.getElementById('shared-nav');
  if (navEl) {
    var mobileLinks = navItems.map(function (item) {
      return '<li><a href="' + item.href + '">' + item.labelMobile + '</a></li>';
    }).join('');
    navEl.innerHTML = '<ul>' + mobileLinks + '</ul>';
  }

  // Hamburger menu toggle
  var hamburger = document.querySelector('.hamburger');
  var navOverlay = document.querySelector('.nav-overlay');

  if (hamburger && navOverlay) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('active');
      navOverlay.classList.toggle('active');
      document.body.style.overflow = navOverlay.classList.contains('active') ? 'hidden' : '';
    });

    navOverlay.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('active');
        navOverlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // Snow (hero section only — winter)
  // Soft white flakes that fall and sway. Pure CSS visuals; JS only seeds
  // per-flake randomness (size, sway, speed) so the snowfall looks natural.
  var heroEl = document.querySelector('.hero');
  if (heroEl) {
    var snowCount = 40;
    for (var i = 0; i < snowCount; i++) {
      var flake = document.createElement('span');
      var size = (3 + Math.random() * 5).toFixed(1) + 'px';
      var duration = 8 + Math.random() * 10;
      flake.className = 'snowflake';
      flake.style.left = Math.random() * 100 + '%';
      flake.style.width = size;
      flake.style.height = size;
      flake.style.setProperty('--snow-drift', (Math.random() * 120 - 60).toFixed(0) + 'px');
      flake.style.setProperty('--snow-opacity', (0.5 + Math.random() * 0.5).toFixed(2));
      flake.style.animationDuration = duration.toFixed(1) + 's';
      // Negative delay starts each flake mid-fall, so the hero is already
      // snowing on load instead of every flake dropping in from the top at once.
      flake.style.animationDelay = '-' + (Math.random() * duration).toFixed(1) + 's';
      heroEl.appendChild(flake);
    }
  }

  // Shared CTA
  var ctaEl = document.getElementById('shared-cta');
  if (ctaEl) {
    ctaEl.innerHTML = '<div class="container">'
      + '<div><h2>ご予約はお電話で</h2>'
      + '<p>ご宿泊もバーベキューも、お気軽にお問い合わせください。</p></div>'
      + '<div><a href="tel:0465-63-1622" class="cta__tel">0465-63-1622</a>'
      + '<a href="contact.html" class="link">ご予約・お問い合わせについて</a></div>'
      + '</div>';
  }

  // Date-based content switch (2026/3/28~)
  var switchDate = new Date(2026, 2, 28); // month is 0-indexed: 2 = March
  if (new Date() >= switchDate) {
    var priceOld = document.getElementById('price-old');
    var priceNew = document.getElementById('price-new');
    if (priceOld) priceOld.style.display = 'none';
    if (priceNew) priceNew.style.display = '';

    var newsPrice = document.getElementById('news-price-update');
    if (newsPrice) newsPrice.style.display = '';
  }

  // Scroll animation
  var fadeEls = document.querySelectorAll('.fade-in');
  if (fadeEls.length > 0 && 'IntersectionObserver' in window) {
    // 既に画面内にある要素はすぐ表示
    fadeEls.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        el.classList.add('is-visible');
      }
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });

    fadeEls.forEach(function (el) {
      if (!el.classList.contains('is-visible')) {
        observer.observe(el);
      }
    });
  }

  // Shared footer
  var footerEl = document.getElementById('shared-footer');
  if (footerEl) {
    footerEl.innerHTML = '<div class="footer__inner">'
      + '<div class="footer__top">'
      + '<div class="footer__info">'
      + '<h3>オレンヂビラ湯河原</h3>'
      + '<p><i class="fas fa-map-marker-alt"></i> 〒259-0312 神奈川県足柄下郡湯河原町吉浜1905</p>'
      + '<p class="phone"><i class="fas fa-phone-alt"></i> TEL: 0465-63-1622</p>'
      + '<p class="phone-note"><i class="far fa-clock"></i> 受付時間｜09:00〜17:00</p>'
      + '</div>'
      + '<nav class="footer__nav">'
      + '<ul>'
      + '<li><a href="index.html">ホーム</a></li>'
      + '<li><a href="information.html">宿泊案内</a></li>'
      + '<li><a href="price.html">料金</a></li>'
      + '<li><a href="bbq.html">バーベキュー</a></li>'
      + '<li><a href="tennis.html">テニス</a></li>'
      + '<li><a href="access.html">アクセス</a></li>'
      + '<li><a href="contact.html">ご予約・お問い合わせ</a></li>'
      + '<li><a href="tax.html">宿泊税について</a></li>'
      + '</ul>'
      + '<ul class="footer__external">'
      + '<li><a href="https://www.yugawara.or.jp/sightseeing/" target="_blank" rel="noopener">湯河原の観光情報</a></li>'
      + '<li><a href="https://www.manazuru.net/" target="_blank" rel="noopener">真鶴の観光情報</a></li>'
      + '</ul>'
      + '</nav>'
      + '</div>'
      + '<div class="footer__bottom">'
      // End year follows the current date so the notice never goes stale.
      + 'Copyright &copy; 2023-' + new Date().getFullYear() + ' orange-villa All Rights Reserved.'
      + '<a href="credits.html">写真クレジット</a>'
      + '</div>'
      + '</div>';
  }

  // Floating buttons appear after scrolling, so they never cover the first screen
  var floatingBtns = document.querySelector('.floating-btns');
  if (floatingBtns) {
    var toggleFloatingBtns = function () {
      floatingBtns.classList.toggle('is-visible', window.scrollY > 300);
    };
    window.addEventListener('scroll', toggleFloatingBtns, { passive: true });
    toggleFloatingBtns();
  }

  // Scroll to top
  var btnTop = document.querySelector('.btn-top');
  if (btnTop) {
    btnTop.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});
