// INTERCEPTOR GLOBAL - BLOQUEIA TODOS OS CHECKOUTS ANTIGOS
console.log('🔐 INTERCEPTOR GLOBAL ATIVO - Bloqueando checkout antigo');

// Bloquear mudança de rota/hash
const originalPushState = window.history.pushState;
const originalReplaceState = window.history.replaceState;

window.history.pushState = function(...args) {
  const url = args[2];
  if (url && (url.includes('/checkout') || url.includes('/pagamento'))) {
    console.log('🚫 BLOQUEADO - pushState para:', url);
    return false;
  }
  return originalPushState.apply(this, args);
};

window.history.replaceState = function(...args) {
  const url = args[2];
  if (url && (url.includes('/checkout') || url.includes('/pagamento'))) {
    console.log('🚫 BLOQUEADO - replaceState para:', url);
    return false;
  }
  return originalReplaceState.apply(this, args);
};

// Interceptar TODOS os links
document.addEventListener('click', (e) => {
  const href = e.target.href || e.target.getAttribute('href') || '';
  const link = e.target.closest('a');
  
  if (link && (link.href.includes('/checkout') || link.href.includes('/pagamento'))) {
    console.log('🚫 BLOQUEADO - Clique em link checkout:', link.href);
    e.preventDefault();
    e.stopPropagation();
    return false;
  }
}, true);

// Bloquear navegação por tecla
document.addEventListener('keydown', (e) => {
  if (window.location.pathname.includes('checkout') || window.location.pathname.includes('pagamento')) {
    e.preventDefault();
  }
}, true);

// Monitorar mudanças de hash
window.addEventListener('hashchange', (e) => {
  if (window.location.hash.includes('checkout') || window.location.hash.includes('pagamento')) {
    console.log('🚫 BLOQUEADO - Hash changed para:', window.location.hash);
    window.history.back();
  }
});

// Interceptar window.location
const locationHandler = {
  set(target, prop, value) {
    if (prop === 'href' && value && (value.includes('/checkout') || value.includes('/pagamento'))) {
      console.log('🚫 BLOQUEADO - location.href:', value);
      // Redirect to Alpheno instead
      const color = getColor();
      const alphenoUrl = {
        'branco': 'https://pay.lojasalpheno.shop/checkout/purge/branco,
        'rosa-marrom': 'https://pay.lojasalpheno.shop/checkout/purge/rosa-marrom,
        'rosa-amarelo': 'https://pay.lojasalpheno.shop/checkout/purge/rosa-amarelo,
        'azul-preto': 'https://pay.lojasalpheno.shop/checkout/purge/azul-preto,
        'laranja-preto': 'https://pay.lojasalpheno.shop/checkout/purge/laranja-preto,
        'vermelho-preto': 'https://pay.lojasalpheno.shop/checkout/purge/vermelho-preto,
        'preto': 'https://pay.lojasalpheno.shop/checkout/purge/preto,
        'purple': 'https://pay.lojasalpheno.shop/checkout/purge/purple
      }[color] || 'https://pay.lojasalpheno.shop/checkout/purge/branco;
      return Reflect.set(target, prop, alphenoUrl);
    }
    if (prop === 'pathname' && value && (value.includes('/checkout') || value.includes('/pagamento'))) {
      console.log('🚫 BLOQUEADO - location.pathname:', value);
      return false;
    }
    return Reflect.set(target, prop, value);
  }
};

try { window.location = new Proxy(window.location, locationHandler); } catch(e) {}

function getColor() {
  const img = document.querySelector('img[src*="nike-tn"]');
  if (!img?.src) return 'branco';
  const src = img.src.toLowerCase();
  if (src.includes('rosa-marrom')) return 'rosa-marrom';
  if (src.includes('colorido')) return 'rosa-amarelo';
  if (src.includes('azul-preto')) return 'azul-preto';
  if (src.includes('laranja-preto')) return 'laranja-preto';
  if (src.includes('vermelho-preto')) return 'vermelho-preto';
  if (src.includes('preto')) return 'preto';
  if (src.includes('branco')) return 'branco';
  if (src.includes('586c6c4d') || src.includes('purple')) return 'purple';
  return 'branco';
}

console.log('✅ INTERCEPTOR ATIVO');
