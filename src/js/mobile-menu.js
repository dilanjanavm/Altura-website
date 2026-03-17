document.addEventListener('DOMContentLoaded', () => {
  const headerElement = document.getElementById('header');
  const mobileMenuElement = document.getElementById('header-mobile');
  const toggleButton = document.getElementById('btn-toggle-menu-mobile');
  const closeButton = document.querySelector('.header-mobile .btn-close');

  if (headerElement && mobileMenuElement && toggleButton && closeButton) {
    // Function to open mobile menu
    const openMobileMenu = (e) => {
      // Prevent default behavior and stop propagation
      if (e) {
        e.preventDefault();
      }

      mobileMenuElement.classList.add('active');
      toggleButton.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden'; // Prevent scrolling when menu is open
    };

    // Function to close mobile menu
    const closeMobileMenu = (e) => {
      // Prevent default behavior and stop propagation
      if (e) {
        e.preventDefault();
      }

      mobileMenuElement.classList.remove('active');
      toggleButton.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = ''; // Restore scrolling
    };

    // Event listeners for desktop
    toggleButton.addEventListener('click', openMobileMenu);
    closeButton.addEventListener('click', closeMobileMenu);

    // // Add touch events for mobile - faster response
    // toggleButton.addEventListener('touchstart', openMobileMenu, {
    //   passive: false,
    // });
    // closeButton.addEventListener('touchstart', closeMobileMenu, {
    //   passive: false,
    // });

    // Close menu when clicking/touching a link
    // const mobileMenuLinks = mobileMenuElement.querySelectorAll('a');
    // mobileMenuLinks.forEach((link) => {
    //   link.addEventListener('click', closeMobileMenu);
    //   link.addEventListener('touchstart', closeMobileMenu, { passive: false });
    // });

    // Close menu on escape key press
    document.addEventListener('keydown', (event) => {
      if (
        event.key === 'Escape' &&
        mobileMenuElement.classList.contains('active')
      ) {
        closeMobileMenu();
      }
    });
  }
});
