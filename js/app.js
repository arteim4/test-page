const reviewSlider = new Swiper('.review__slider', {
  pagination: {
    el: '.review__pagination',
  },

  slidesPerView: 1,
  spaceBetween: 15,

        breakpoints: {
        768: {
          slidesPerView: 2,
          spaceBetween: 30,
        },
      },
});

const headerToggle = document.querySelector('.header__toggle');
const headerNav = document.querySelector('.header__nav');

headerToggle.addEventListener('click', () => {
  headerNav.classList.toggle('active');
});

const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 0) {
    header.classList.add('active');
  } else {
    header.classList.remove('active');
  }
});

