// Fix Review Profile Images
(function() {
  const reviewImages = {
    1: 'https://marketplacenik.lovable.app/assets/review-profile-1-BXM-iyaP.jpg',
    2: 'https://marketplacenik.lovable.app/assets/review-profile-2-CPHO2E74.jpg',
    3: 'https://marketplacenik.lovable.app/assets/review-profile-3-DIYsgiJG.jpg',
    4: 'https://marketplacenik.lovable.app/assets/review-profile-4-CeGu1IFj.jpg'
  };

  function fixReviewImages() {
    const allImages = document.querySelectorAll('img');
    let reviewCount = 0;

    allImages.forEach(img => {
      const src = (img.src || '').toLowerCase();
      const alt = (img.alt || '').toLowerCase();

      // Find review profile images by src pattern
      if (src.includes('review-profile')) {
        reviewCount++;
        if (reviewCount <= 4 && reviewImages[reviewCount]) {
          img.src = reviewImages[reviewCount];
          img.alt = `Review Profile ${reviewCount}`;
        }
      }
    });
  }

  // Run when page loads
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      setTimeout(fixReviewImages, 500);
    });
  } else {
    setTimeout(fixReviewImages, 500);
  }

  // Also watch for changes
  new MutationObserver(fixReviewImages).observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['src']
  });
})();
