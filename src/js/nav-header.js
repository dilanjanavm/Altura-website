document.addEventListener('DOMContentLoaded', () => {
  const headerElement = document.getElementById('header');
  const isWhiteHeader = headerElement?.classList.contains('is-white');

  if (headerElement) {
    const toggleHeaderScrollerClass = () => {
      const hasScrolledBeyondThreshold = window.scrollY > 300;
      if (hasScrolledBeyondThreshold) {
        headerElement.classList.add('scrolled');
        if (!isWhiteHeader) {
          headerElement.classList.add('is-white');
        }
      } else {
        headerElement.classList.remove('scrolled');
        if (!isWhiteHeader) {
          headerElement.classList.remove('is-white');
        }
      }
    };

    // Initialize on load in case the page starts scrolled
    toggleHeaderScrollerClass();

    // Listen for scroll events
    window.addEventListener('scroll', toggleHeaderScrollerClass, {
      passive: true,
    });
    window.addEventListener('load', toggleHeaderScrollerClass);
  }
});
