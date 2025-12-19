// Nike Store - Direct Style Injection
(function() {
  function applyNikeMode() {
    const tabs = document.querySelectorAll('[role="tab"]');
    const isStoreTab = Array.from(tabs).some(tab => {
      const text = (tab.textContent || '').toLowerCase();
      return (text.includes('loja') || text.includes('store')) && tab.getAttribute('aria-selected') === 'true';
    });

    if (isStoreTab) {
      document.body.style.background = 'linear-gradient(135deg, #000 0%, #1a1a1a 100%)';
      document.body.style.color = 'white';
      document.querySelectorAll('*').forEach(el => {
        if (getComputedStyle(el).color !== 'white') {
          el.style.color = 'white !important';
        }
      });
      document.querySelectorAll('button').forEach(btn => {
        btn.style.background = 'linear-gradient(135deg, #ff6b00, #ff8c00)';
        btn.style.color = 'white';
        btn.style.border = 'none';
      });
    } else {
      document.body.style.background = '';
      document.body.style.color = '';
    }
  }

  // Check on load
  setTimeout(applyNikeMode, 1000);

  // Monitor clicks
  document.addEventListener('click', () => setTimeout(applyNikeMode, 200));
  document.addEventListener('keydown', () => setTimeout(applyNikeMode, 200));

  // Continuous check
  setInterval(applyNikeMode, 500);
})();
