(() => {
  const STORAGE_KEY = 'locava-analytics-consent';
  const docGAId = document.documentElement?.dataset?.gaId || null;
  const GA_ID = window.LOCAVA_GA_ID || docGAId || null;

  const consent = localStorage.getItem(STORAGE_KEY);
  if (consent === 'accepted') {
    loadAnalytics(GA_ID);
    return;
  }
  if (consent === 'declined' || !document.body) {
    return;
  }

  const banner = document.createElement('div');
  banner.className = 'analytics-consent';
  banner.innerHTML = `
    <p>We use privacy-friendly analytics to understand traffic. OK to enable cookies?</p>
    <div class="analytics-consent__actions">
      <button type="button" data-analytics-accept>Allow</button>
      <button type="button" data-analytics-decline>No thanks</button>
    </div>
  `;

  styleBanner(banner);
  document.body.appendChild(banner);

  banner.querySelector('[data-analytics-accept]')?.addEventListener('click', () => {
    localStorage.setItem(STORAGE_KEY, 'accepted');
    banner.remove();
    loadAnalytics(GA_ID);
  });

  banner.querySelector('[data-analytics-decline]')?.addEventListener('click', () => {
    localStorage.setItem(STORAGE_KEY, 'declined');
    banner.remove();
  });

  function loadAnalytics(id) {
    if (!id || window.__locavaAnalyticsLoaded) return;
    window.__locavaAnalyticsLoaded = true;
    window.dataLayer = window.dataLayer || [];
    function gtag(){window.dataLayer.push(arguments);}
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', id, { anonymize_ip: true });

    const script = document.createElement('script');
    script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
    script.async = true;
    document.head.appendChild(script);
  }

  function styleBanner(el) {
    el.style.position = 'fixed';
    el.style.bottom = '16px';
    el.style.right = '16px';
    el.style.maxWidth = '320px';
    el.style.padding = '16px';
    el.style.borderRadius = '12px';
    el.style.background = 'rgba(0,0,0,0.9)';
    el.style.color = '#fff';
    el.style.zIndex = '9999';
    el.style.boxShadow = '0 10px 30px rgba(0,0,0,0.25)';
    el.style.fontSize = '0.9rem';
    el.style.lineHeight = '1.4';

    const actions = el.querySelector('.analytics-consent__actions');
    if (actions) {
      actions.style.display = 'flex';
      actions.style.gap = '8px';
      actions.style.marginTop = '12px';
    }

    el.querySelectorAll('button').forEach((btn) => {
      btn.style.flex = '1';
      btn.style.border = 'none';
      btn.style.borderRadius = '999px';
      btn.style.padding = '10px 0';
      btn.style.cursor = 'pointer';
      btn.style.fontWeight = '600';
    });

    const accept = el.querySelector('[data-analytics-accept]');
    const decline = el.querySelector('[data-analytics-decline]');
    if (accept) {
      accept.style.background = '#ff6b00';
      accept.style.color = '#fff';
    }
    if (decline) {
      decline.style.background = 'rgba(255,255,255,0.15)';
      decline.style.color = '#fff';
    }
  }
})();
