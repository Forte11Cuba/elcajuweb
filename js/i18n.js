(function () {
  var translations = {
    es: {
      nav_features: 'Características',
      nav_screenshots: 'Capturas',
      nav_how: 'Cómo funciona',
      nav_download: 'Descargar',
      hero_title_1: 'Tu Wallet de Cashu',
      hero_title_2: 'Bitcoin privado, incluso sin internet',
      hero_subtitle: 'Guarda, envía y recibe valor sin vigilancia, sin KYC y sin depender de una conexión constante.',
      hero_cta: 'Descargar App',
      hero_github: 'GitHub',
      features_title: 'Características',
      feat_privacy_title: 'Privacidad',
      feat_privacy_text: 'Tu dinero no deja rastro. Nadie puede ver qué pagas ni a quién.',
      feat_offline_title: 'Offline',
      feat_offline_text: 'Paga y recibe valor incluso sin internet. Ideal para contextos inestables.',
      feat_multimint_title: 'Multi-mint',
      feat_multimint_text: 'No dependes de un solo proveedor. Más resiliencia, menos riesgo.',
      feat_lightning_title: 'Lightning',
      feat_lightning_text: 'Entra y sale Bitcoin al instante, con fees mínimos.',
      screenshots_title: 'Capturas de pantalla',
      how_title: 'Cómo funciona',
      step1_title: 'Crea tu wallet',
      step1_text: '12 palabras. Sin cuentas. Sin correos. Sin permisos.',
      step2_title: 'Deposita Bitcoin',
      step2_text: 'Deposita Bitcoin vía Lightning al instante.',
      step3_title: 'Paga en privado',
      step3_text: 'Comparte ecash como si fuera efectivo digital.',
      download_title: 'Descarga ElCaju',
      download_subtitle: 'Bitcoin que nadie puede rastrear',
      download_btn: 'Descarga directa',
      download_versions: 'Otras versiones',
      download_zapstore: 'Zapstore - Próximamente',
      badge_nokyc: 'Sin KYC',
      badge_opensource: 'Open Source',
      dev_title: 'Desarrollado por',
      footer_copy: 'Hecho con 🧡',
      footer_context: 'Pensado para contextos adversos'
    },
    en: {
      nav_features: 'Features',
      nav_screenshots: 'Screenshots',
      nav_how: 'How it works',
      nav_download: 'Download',
      hero_title_1: 'Your Cashu Wallet',
      hero_title_2: 'Private Bitcoin, even offline',
      hero_subtitle: 'Store, send and receive value without surveillance, without KYC and without relying on a constant connection.',
      hero_cta: 'Download App',
      hero_github: 'GitHub',
      features_title: 'Features',
      feat_privacy_title: 'Privacy',
      feat_privacy_text: 'Your money leaves no trace. Nobody can see what you pay or to whom.',
      feat_offline_title: 'Offline',
      feat_offline_text: 'Pay and receive value even without internet. Perfect for unstable contexts.',
      feat_multimint_title: 'Multi-mint',
      feat_multimint_text: 'Don\'t depend on a single provider. More resilience, less risk.',
      feat_lightning_title: 'Lightning',
      feat_lightning_text: 'Bitcoin in and out instantly, with minimal fees.',
      screenshots_title: 'Screenshots',
      how_title: 'How it works',
      step1_title: 'Create your wallet',
      step1_text: '12 words. No accounts. No emails. No permissions.',
      step2_title: 'Deposit Bitcoin',
      step2_text: 'Deposit Bitcoin via Lightning instantly.',
      step3_title: 'Pay privately',
      step3_text: 'Share ecash like digital cash.',
      download_title: 'Download ElCaju',
      download_subtitle: 'Bitcoin that nobody can trace',
      download_btn: 'Direct download',
      download_versions: 'Other versions',
      download_zapstore: 'Zapstore - Coming soon',
      badge_nokyc: 'No KYC',
      badge_opensource: 'Open Source',
      dev_title: 'Developed by',
      footer_copy: 'Made with 🧡',
      footer_context: 'Built for adverse contexts'
    }
  };

  var loadingMessages = {
    es: [
      'Cifra tus monedas...',
      'Prepara tus ecash tokens...',
      'Conecta con un Mint...',
      'Privacidad por defecto.',
      'Firma tokens ciegamente...',
      'Go full Calle...',
      'Cashu + Bitchat = Privacidad + Libertad'
    ],
    en: [
      'Encrypt your coins...',
      'Prepare your ecash tokens...',
      'Connect to a Mint...',
      'Privacy by default.',
      'Blind sign tokens...',
      'Go full Calle...',
      'Cashu + Bitchat = Privacy + Freedom'
    ]
  };

  var currentLang = 'es';
  var toggleBtn = document.getElementById('lang-toggle');
  var flagSpan = document.getElementById('lang-flag');
  var heroLoading = document.getElementById('hero-loading');

  function applyLang(lang) {
    var elements = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < elements.length; i++) {
      var key = elements[i].getAttribute('data-i18n');
      if (translations[lang][key]) {
        elements[i].textContent = translations[lang][key];
      }
    }
    document.documentElement.lang = lang;
    flagSpan.textContent = lang === 'es' ? 'EN' : 'ES';
    currentLang = lang;
  }

  toggleBtn.addEventListener('click', function () {
    applyLang(currentLang === 'es' ? 'en' : 'es');
  });

  // Rotating loading messages
  var msgIndex = 0;
  setInterval(function () {
    var msgs = loadingMessages[currentLang];
    msgIndex = (msgIndex + 1) % msgs.length;
    heroLoading.style.opacity = '0';
    setTimeout(function () {
      heroLoading.textContent = msgs[msgIndex];
      heroLoading.style.opacity = '0.85';
    }, 300);
  }, 2500);

  // Close mobile menu on link click
  var navLinks = document.querySelectorAll('.nav__link');
  var navCheckbox = document.getElementById('nav-toggle');
  for (var i = 0; i < navLinks.length; i++) {
    navLinks[i].addEventListener('click', function () {
      navCheckbox.checked = false;
    });
  }

  // Lightbox
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxClose = document.getElementById('lightbox-close');
  var mockups = document.querySelectorAll('[data-lightbox]');

  for (var i = 0; i < mockups.length; i++) {
    mockups[i].addEventListener('click', function () {
      var img = this.querySelector('img');
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add('lightbox--open');
    });
  }

  lightboxClose.addEventListener('click', function () {
    lightbox.classList.remove('lightbox--open');
  });

  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) {
      lightbox.classList.remove('lightbox--open');
    }
  });
})();
