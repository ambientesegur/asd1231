// Fix Store Modal - Replace JBL with Nike only
(function() {
  function fixStoreModal() {
    // Find the modal dialog
    const modal = document.querySelector('[role="dialog"]');
    if (!modal) return;

    // Look for JBL logo image inside modal
    const modalImages = modal.querySelectorAll('img');
    modalImages.forEach(img => {
      const src = (img.src || '').toLowerCase();
      const alt = (img.alt || '').toLowerCase();
      
      if (src.includes('jbl') || alt.includes('jbl') || alt.includes('logo')) {
        // Hide the JBL image
        img.style.display = 'none';
        img.style.visibility = 'hidden';
        img.style.width = '0';
        img.style.height = '0';
        
        // Check if replacement already exists
        if (!img.parentElement?.querySelector('.nike-logo-replacement')) {
          // Create Nike logo container
          const nikeLogoDiv = document.createElement('div');
          nikeLogoDiv.className = 'nike-logo-replacement';
          nikeLogoDiv.style.cssText = `
            display: flex;
            align-items: center;
            justify-content: center;
            width: 120px;
            height: 120px;
            background: #ffffff;
            border-radius: 12px;
            border: 2px solid #000000;
            padding: 10px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          `;
          
          // Nike logo image
          const nikeImg = document.createElement('img');
          nikeImg.src = 'https://static.vecteezy.com/ti/vetor-gratis/p1/10994236-nike-logotipo-branco-com-nome-design-de-roupas-icone-abstrato-futebol-ilustracaoial-com-fundo-preto-gratis-vetor.jpg';
          nikeImg.style.cssText = `
            width: 100%;
            height: 100%;
            object-fit: contain;
          `;
          nikeLogoDiv.appendChild(nikeImg);
          
          img.parentElement?.insertBefore(nikeLogoDiv, img);
        }
      }
    });

    // Replace all JBL text with Nike in modal
    const allElements = modal.querySelectorAll('*');
    allElements.forEach(el => {
      // Only process text nodes
      if (el.childNodes.length > 0) {
        el.childNodes.forEach(node => {
          if (node.nodeType === 3) { // Text node
            if (node.textContent.includes('JBL')) {
              node.textContent = node.textContent.replace(/JBL/g, 'Nike');
            }
          }
        });
      }
    });

    // Style Nike Official Store title
    const storeTitle = Array.from(modal.querySelectorAll('*')).find(el => 
      el.textContent?.includes('Nike Official Store')
    );
    if (storeTitle) {
      storeTitle.style.color = '#000000';
      storeTitle.style.fontWeight = '900';
    }

    // Update modal border/styling to Nike colors
    modal.style.borderColor = '#000000';
  }

  // Monitor when modals open/appear
  const observer = new MutationObserver(() => {
    const modal = document.querySelector('[role="dialog"]');
    if (modal && modal.style.display !== 'none') {
      setTimeout(fixStoreModal, 100);
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['style', 'src']
  });

  // Also try on click
  document.addEventListener('click', () => {
    setTimeout(fixStoreModal, 200);
  });

  // Initial check
  setTimeout(fixStoreModal, 1000);
})();
