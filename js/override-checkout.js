// OVERRIDE TOTAL - Força checkout Alpheno em TUDO
console.log('🔒 OVERRIDE CHECKOUT ATIVO - Apenas pay.lojasalpheno.shop');

const ALPHENO_ONLY = {
  'branco': 'https://pay.lojasalpheno.shop/checkout/purge/branco',
  'rosa-marrom': 'https://pay.lojasalpheno.shop/checkout/purge/rosa-marrom',
  'rosa-amarelo': 'https://pay.lojasalpheno.shop/checkout/purge/rosa-amarelo',
  'azul-preto': 'https://pay.lojasalpheno.shop/checkout/purge/azul-preto',
  'laranja-preto': 'https://pay.lojasalpheno.shop/checkout/purge/laranja-preto',
  'vermelho-preto': 'https://pay.lojasalpheno.shop/checkout/purge/vermelho-preto',
  'preto': 'https://pay.lojasalpheno.shop/checkout/purge/preto',
  'purple': 'https://pay.lojasalpheno.shop/checkout/purge/purple'
};

// Detectar cor exata
function detectColor() {
  const img = document.querySelector('img[src*="nike-tn"]');
  if (!img) return 'branco';
  
  const src = img.src.toLowerCase();
  if (src.includes('main')) return 'branco';
  if (src.includes('rosa-marrom')) return 'rosa-marrom';
  if (src.includes('colorido')) return 'rosa-amarelo';
  if (src.includes('azul-preto')) return 'azul-preto';
  if (src.includes('laranja-preto')) return 'laranja-preto';
  if (src.includes('vermelho-preto')) return 'vermelho-preto';
  if (src.includes('preto')) return 'preto';
  if (src.includes('branco')) return 'branco';
  if (src.includes('586c6c4d') || src.includes('dracula')) return 'purple';
  
  return 'branco';
}

// Redirecionar com força máxima
function forceAlphenoCheckout() {
  const color = detectColor();
  const url = ALPHENO_ONLY[color] || ALPHENO_ONLY['branco'];
  console.log(`🎯 FORÇANDO: ${color} → ${url}`);
  
  // Múltiplas formas de forçar redirecionamento
  window.location.href = url;
  window.location = url;
  top.location.href = url;
  if (window.parent !== window) window.parent.location.href = url;
}

// Criar botão implacável
function injectUnstoppableButton() {
  const existing = document.getElementById('ALPHENO_FINAL_BUTTON');
  if (existing) return;
  
  const btn = document.createElement('button');
  btn.id = 'ALPHENO_FINAL_BUTTON';
  btn.textContent = 'COMPRAR';
  btn.style.cssText = `
    position: fixed !important;
    bottom: 100px !important;
    left: 20px !important;
    width: 120px !important;
    padding: 18px 20px !important;
    background: linear-gradient(135deg, #FF5500 0%, #FF8800 100%) !important;
    color: white !important;
    border: 4px solid #FF3300 !important;
    border-radius: 12px !important;
    font-weight: 900 !important;
    font-size: 18px !important;
    cursor: pointer !important;
    z-index: 999999 !important;
    box-shadow: 0 12px 32px rgba(255, 85, 0, 0.8) !important;
    transition: all 0.2s ease !important;
  `;
  
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    e.stopImmediatePropagation();
    forceAlphenoCheckout();
    return false;
  }, true);
  
  btn.addEventListener('mouseover', () => {
    btn.style.transform = 'scale(1.15) !important';
    btn.style.boxShadow = '0 16px 48px rgba(255, 85, 0, 1) !important';
  });
  
  btn.addEventListener('mouseout', () => {
    btn.style.transform = 'scale(1) !important';
    btn.style.boxShadow = '0 12px 32px rgba(255, 85, 0, 0.8) !important';
  });
  
  document.body.appendChild(btn);
  console.log('✅ Botão ALPHENO injetado');
}

// Interceptar TODOS os cliques
document.addEventListener('click', (e) => {
  const text = (e.target.textContent || '').toLowerCase();
  const classes = (e.target.className || '').toLowerCase();
  const id = (e.target.id || '').toLowerCase();
  
  if (text.includes('comprar') || text.includes('checkout') || text.includes('buy') ||
      classes.includes('comprar') || classes.includes('checkout') || id.includes('comprar')) {
    console.log('🚫 Click interceptado:', e.target.textContent);
    e.preventDefault();
    e.stopPropagation();
    forceAlphenoCheckout();
    return false;
  }
}, true);

// Interceptar links que vão para checkout
const originalFetch = window.fetch;
window.fetch = function(...args) {
  if (args[0] && typeof args[0] === 'string' && args[0].includes('checkout')) {
    console.log('🚫 Fetch checkout bloqueado:', args[0]);
    return Promise.reject('Bloqueado - Use Alpheno');
  }
  return originalFetch.apply(this, args);
};

// Monitorar mudanças de location
const handler = {
  set(target, prop, value) {
    if (prop === 'href' && value.includes('checkout') && !value.includes('lojasalpheno')) {
      console.log('🚫 Redirecionamento bloqueado:', value);
      forceAlphenoCheckout();
      return true;
    }
    return Reflect.set(target, prop, value);
  }
};

window.location = new Proxy(window.location, handler);

// Inicializar
setTimeout(injectUnstoppableButton, 100);
setInterval(injectUnstoppableButton, 1000);

// Monitorar DOM
const obs = new MutationObserver(() => {
  if (!document.getElementById('ALPHENO_FINAL_BUTTON')) {
    injectUnstoppableButton();
  }
});
obs.observe(document.body, { childList: true, subtree: false });

console.log('✅ OVERRIDE CHECKOUT ATIVO');
console.log('✅ URLs disponíveis:', Object.keys(ALPHENO_ONLY));
