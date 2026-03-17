/**
 * Video Background Enhancement Script
 *
 * This script improves the performance and user experience of background videos by:
 * 1. Ensuring videos only play when visible in the viewport
 * 2. Pausing videos when not visible to save resources
 * 3. Handling responsive behavior for different devices
 * 4. Providing fallback for browsers that don't support autoplay
 * 5. Using extracted first frame as fallback when video fails to load
 */

document.addEventListener('DOMContentLoaded', () => {
  const videoBackgrounds = document.querySelectorAll('.video-background');

  if (!videoBackgrounds.length) return;

  // Check if browser supports autoplay
  const autoplaySupported = 'autoplay' in document.createElement('video');

  // IntersectionObserver to detect when videos are visible
  const videoObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target;

        // Play video when visible, pause when not visible
        if (entry.isIntersecting) {
          if (autoplaySupported) {
            // Try to play and handle any autoplay restrictions
            const playPromise = video.play();

            if (playPromise !== undefined) {
              playPromise.catch((error) => {
                // Auto-play was prevented, show poster image instead
                console.log('Autoplay prevented:', error);
                // Add a class to parent to show fallback image more prominently
                video
                  .closest('.video-container')
                  .classList.add('video-fallback');
              });
            }
          }
        } else {
          // Only pause if the video is actually playing
          if (!video.paused) {
            video.pause();
          }
        }
      });
    },
    {
      threshold: 0.1, // Trigger when at least 10% of the video is visible
    }
  );

  // Observe all video backgrounds
  videoBackgrounds.forEach((video) => {
    videoObserver.observe(video);

    // Add event listeners for video loading
    video.addEventListener('loadeddata', () => {
      video.closest('.video-container').classList.add('video-loaded');
    });

    // Handle video errors
    video.addEventListener('error', (e) => {
      console.log('Video error:', e);
      const container = video.closest('.video-container');
      container.classList.add('video-error');

      // Ensure fallback image is visible
      const fallbackImg = video.querySelector('img');
      if (fallbackImg) {
        // Make sure the fallback image is visible
        fallbackImg.style.display = 'block';
        fallbackImg.style.zIndex = '1';

        // Use the appropriate fallback image based on screen size
        const isMobile = window.innerWidth < 768;
        if (isMobile) {
          const mobileSrc = fallbackImg.getAttribute('data-mobile-src');
          if (mobileSrc) {
            fallbackImg.src = mobileSrc;
            fallbackImg.srcset = `${mobileSrc} 1x, ${mobileSrc} 2x`;
          }
        }
      }
    });
  });

  // Add responsive behavior for mobile devices
  const handleResize = () => {
    const isMobile = window.innerWidth < 768;

    videoBackgrounds.forEach((video) => {
      // Adjust video positioning based on screen size
      if (isMobile) {
        video.closest('.video-container').classList.add('mobile-view');

        // Switch to mobile poster if available
        const mobilePoster = video.getAttribute('data-mobile-poster');
        if (mobilePoster && video.poster !== mobilePoster) {
          video.poster = mobilePoster;
        }

        // Update fallback image source for mobile if available
        const fallbackImg = video.querySelector('img');
        if (fallbackImg) {
          const mobileSrc = fallbackImg.getAttribute('data-mobile-src');
          if (mobileSrc && fallbackImg.src !== mobileSrc) {
            fallbackImg.src = mobileSrc;
            fallbackImg.srcset = `${mobileSrc} 1x, ${mobileSrc} 2x`;
          }
        }
      } else {
        video.closest('.video-container').classList.remove('mobile-view');

        // Switch back to standard poster
        const standardPoster = video.getAttribute('poster');
        const mobilePoster = video.getAttribute('data-mobile-poster');
        if (mobilePoster && video.poster === mobilePoster && standardPoster) {
          video.poster = standardPoster;
        }

        // Update fallback image source back to standard if needed
        const fallbackImg = video.querySelector('img');
        if (fallbackImg) {
          const standardSrc = fallbackImg.getAttribute('src');
          const mobileSrc = fallbackImg.getAttribute('data-mobile-src');
          if (mobileSrc && fallbackImg.src === mobileSrc && standardSrc) {
            fallbackImg.src = standardSrc;
            fallbackImg.srcset = `${standardSrc} 1x, ${standardSrc} 2x`;
          }
        }
      }
    });
  };

  // Initial call and add resize listener
  handleResize();
  window.addEventListener('resize', handleResize);
});
