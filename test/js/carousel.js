document.addEventListener("DOMContentLoaded", function () {
  if (document.querySelector('.customCarasoul')) {
    const swiper = new Swiper('.customCarasoul', {
      loop: true,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
      },
      speed: 1000,
      effect: 'fade',
      fadeEffect: {
        crossFade: true
      },
      pagination: {
        el: '.custom-carasoul-pagination',
        clickable: true,
      },
    });
  }
});
