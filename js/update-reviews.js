// Update review profile images
(function() {
  function updateReviewImages() {
    const reviewUrls = [
      'https://marketplacenik.lovable.app/assets/review-profile-1-BXM-iyaP.jpg',
      'https://marketplacenik.lovable.app/assets/review-profile-2-CPHO2E74.jpg',
      'https://marketplacenik.lovable.app/assets/review-profile-3-DIYsgiJG.jpg',
      'https://marketplacenik.lovable.app/assets/review-profile-4-CeGu1IFj.jpg',
      'https://http2.mlstatic.com/D_NQ_NP_2X_777409-MLA100056443549_122025-F.webp'
    ];

    // Find all img tags and get their indexes
    const allImages = Array.from(document.querySelectorAll('img'));
    let reviewCount = 0;

    // Look through images for ones that might be review avatars
    allImages.forEach(img => {
      const src = (img.src || '').toLowerCase();
      
      // Check if image looks like a review profile image
      if ((src.includes('review-profile') || src.includes('avatar') || src.includes('profile-')) && reviewCount < 5) {
        img.src = reviewUrls[reviewCount];
        img.style.objectFit = 'cover';
        reviewCount++;
      }
    });

    // If still not enough, look for images inside review containers
    if (reviewCount < 5) {
      const reviewContainers = document.querySelectorAll('[class*="review"], [class*="comment"], [class*="rating"]');
      reviewContainers.forEach(container => {
        if (reviewCount >= 5) return;
        
        const img = container.querySelector('img');
        if (img && reviewCount < 5) {
          const src = (img.src || '').toLowerCase();
          if (!src.includes('star') && !src.includes('icon')) {
            img.src = reviewUrls[reviewCount];
            img.style.objectFit = 'cover';
            reviewCount++;
          }
        }
      });
    }
  }

  // Run multiple times to ensure images load
  setTimeout(updateReviewImages, 500);
  setTimeout(updateReviewImages, 1500);
  setTimeout(updateReviewImages, 3000);
})();
