// import Swiper from 'https://cdn.jsdelivr.net/npm/swiper@12/swiper-bundle.min.mjs';
import Swiper from 'swiper/bundle';
// import Swiper from 'swiper';
// import { Navigation, Pagination, EffectFade } from 'swiper/modules';

new Swiper('#slider-featured-projects', {
  // modules: [Navigation, Pagination, EffectFade],
  lazy: true,
  effect: 'fade',
  autoplay: {
    delay: 3000,
    disableOnInteraction: true,
  },
  // loop: true,
  pauseOnMouseEnter: true,
  pagination: {
    el: '#slider-pagination-featured-projects',
    clickable: true,
    bulletClass: 'slider-pagination-featured-projects-bullet',
    bulletActiveClass: 'slider-pagination-featured-projects-bullet-active',
    renderBullet: function (index, className) {
      return `<div
        class="${className}"
      >
        <div class="bullet-block"></div>
        <div
          class="bullet-text"
        >
          0${index + 1}
        </div>
      </div>`;
      // return '<div class="' + className + '">' + (index + 1) + '</div>';
    },
  },
});

new Swiper('#slider-testimonials', {
  navigation: {
    nextEl: '#slider-testimonials-button-next',
    prevEl: '#slider-testimonials-button-prev',
  },
  pagination: {
    el: '#slider-pagination-testimonials',
    clickable: true,
    bulletClass: 'slider-pagination-testimonials-bullet',
    bulletActiveClass: 'slider-pagination-bullet-active',
    renderBullet: function (index, className) {
      return `
        <button
          data-svg-wrapper
          class="${className} cursor-pointer h-1 transition-all"
          aria-label="Go to testimonial ${index + 1}"
          aria-current="true"
        >
          <span class="sr-only">Testimonial ${index + 1}</span>
        </button>`;
    },
  },
  slidesPerView: 1,
  spaceBetween: 10,
  autoHeight: false,
  breakpoints: {
    1024: {
      slidesPerView: 2,
      spaceBetween: 40,
      autoHeight: false,
    },
  },
});

new Swiper('#slider-recent-works', {
  lazy: true,
  effect: 'fade',
  autoplay: {
    delay: 3000,
    disableOnInteraction: true,
  },
  // loop: true,
  pauseOnMouseEnter: true,
  pagination: {
    el: '#slider-pagination-recent-works',
    clickable: true,
    bulletClass: 'slider-pagination-recent-works-bullet',
    bulletActiveClass: 'slider-pagination-bullet-active',
    renderBullet: function (index, className) {
      return `
        <button
          data-svg-wrapper
          class="${className} cursor-pointer h-1 transition-all"
          aria-label="Go to testimonial ${index + 1}"
          aria-current="true"
        >
          <span class="sr-only">Testimonial ${index + 1}</span>
        </button>`;
    },
  },
});
