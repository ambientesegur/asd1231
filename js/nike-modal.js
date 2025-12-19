// Lightweight Nike Modal Replacement
(function() {
  let lastCheck = 0;
  
  function replaceNikeText() {
    const now = Date.now();
    if (now - lastCheck < 500) return; // Throttle to every 500ms
    lastCheck = now;

    // Replace text content
    document.querySelectorAll('*').forEach(el => {
      if (el.childNodes.length === 1 && el.childNodes[0].nodeType === 3) {
        const text = el.textContent;
        if (text.includes('JBL Official Store')) {
          el.textContent = text.replace('JBL Official Store', 'Nike Official Store');
          el.style.color = '#ff6b00';
          el.style.fontWeight = '700';
        } else if (text.includes('JBL') && text.length < 50) {
          el.textContent = text.replace(/JBL/g, 'Nike');
        }
      }
    });
  }

  // Run only on click or dialog open
  document.addEventListener('click', replaceNikeText, true);
  
  // Check once on load
  setTimeout(replaceNikeText, 1000);
})();
