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
  
  if (document.querySelector('.layoutSwiper')) {
    const layoutSwiper = new Swiper('.layoutSwiper', {
      loop: false,
      speed: 800,
      effect: 'fade',
      fadeEffect: {
        crossFade: true
      },
      navigation: {
        nextEl: '.layout-next',
        prevEl: '.layout-prev',
      },
      on: {
        slideChange: function () {
          const currentSlide = this.realIndex + 1;
          document.querySelector('.current-layout-num').textContent = currentSlide.toString().padStart(2, '0');
        }
      }
    });
  }
});
