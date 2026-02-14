class ShiniqueEsthetics {
  startX = 0;
  deltaX = 0;
  isDraging = false;
  
  constructor () {
    if (document.body.offsetWidth >= 480 && document.body.offsetWidth < 960) {
      this.currentIndexReviewsCarousel = 0;
      this.endingIndexReviewsCarousel = [...document.querySelectorAll('[data-js-reviews-item]')].length - (document.querySelector('[data-js-reviews-frame]').offsetWidth / document.querySelector('[data-js-reviews-item]').offsetWidth);

      this.#createMiniButtonsReviewsCarousel(this.endingIndexReviewsCarousel + 1);
    }

    if (document.body.offsetWidth >= 960 && document.body.offsetWidth < 1470) {
      this.currentIndexReviewsCarousel = 0;
      this.endingIndexReviewsCarousel = Math.ceil([...document.querySelectorAll('[data-js-reviews-item]')].length / 2) - (document.querySelector('[data-js-reviews-frame]').offsetWidth / document.querySelector('[data-js-reviews-item]').offsetWidth);

      this.#createMiniButtonsReviewsCarousel(this.endingIndexReviewsCarousel + 1);
    }

    if (document.body.offsetWidth >= 1470) {
      this.currentIndexReviewsCarousel = 0;
      this.endingIndexReviewsCarousel = Math.ceil([...document.querySelectorAll('[data-js-reviews-item]')].length / 2) - (document.querySelector('[data-js-reviews-frame]').offsetWidth / document.querySelector('[data-js-reviews-item]').offsetWidth);

      this.#createMiniButtonsReviewsCarousel(this.endingIndexReviewsCarousel + 1);
    }

    this.bindEvents();
  }

  onMobile(e) {
    if (e.matches) {
      this.currentIndexReviewsCarousel = 0;
      this.endingIndexReviewsCarousel = [...document.querySelectorAll('[data-js-reviews-item]')].length - (document.querySelector('[data-js-reviews-frame]').offsetWidth / document.querySelector('[data-js-reviews-item]').offsetWidth);

      this.#createMiniButtonsReviewsCarousel(this.endingIndexReviewsCarousel + 1);

      this.#moveReviewsCarousel(
        document.querySelector('[data-js-reviews-list]'),
        document.querySelector('[data-js-reviews-item]').offsetWidth,
        this.currentIndexReviewsCarousel,
      );

      
    }
  }

  onTablet (e) {
    if (e.matches) {
      this.currentIndexReviewsCarousel = 0;
      this.endingIndexReviewsCarousel = Math.ceil([...document.querySelectorAll('[data-js-reviews-item]')].length / 2) - (document.querySelector('[data-js-reviews-frame]').offsetWidth / document.querySelector('[data-js-reviews-item]').offsetWidth);

      this.#createMiniButtonsReviewsCarousel(this.endingIndexReviewsCarousel + 1);

      this.#moveReviewsCarousel(
        document.querySelector('[data-js-reviews-list]'),
        document.querySelector('[data-js-reviews-item]').offsetWidth,
        this.currentIndexReviewsCarousel,
      );

      
    }
  }

  onDesktop(e) {
    if (e.matches) {
      this.currentIndexReviewsCarousel = 0;
      this.endingIndexReviewsCarousel = Math.ceil([...document.querySelectorAll('[data-js-reviews-item]')].length / 2) - (document.querySelector('[data-js-reviews-frame]').offsetWidth / document.querySelector('[data-js-reviews-item]').offsetWidth);

      this.#createMiniButtonsReviewsCarousel(this.endingIndexReviewsCarousel + 1);

      this.#moveReviewsCarousel(
        document.querySelector('[data-js-reviews-list]'),
        document.querySelector('[data-js-reviews-item]').offsetWidth,
        this.currentIndexReviewsCarousel,
      );

      
    }
  }

  onClick(e) {
    if (e.target.matches('[data-js-button-open-close-menu]')) {
      document.querySelector('[data-js-html]').classList.toggle('page--hidden');
      document.querySelector('[data-js-burger-menu]').classList.toggle('page__burger-menu--open');
    }

    if (e.target.matches('[data-js-burger-menu-link]') || e.target.matches('[data-js-burger-menu-top-button]')) {
      document.querySelector('[data-js-html]').classList.remove('page--hidden');
      document.querySelector('[data-js-burger-menu]').classList.remove('page__burger-menu--open');
    }

    //HEADER NAV SERVICES DROPDOWN
    if (e.target.matches('[data-js-header-services-dropdown-button]') && e.target.closest('[data-js-header-navigation-item]')) {
      if (e.target.closest('[data-js-header-navigation-item]').querySelector('[data-js-header-services-dropdown-icon]').classList.contains('icon--services-link-icon-open')) {
        e.target.closest('[data-js-header-navigation-item]').querySelector('[data-js-header-services-dropdown-icon]').classList.remove('icon--services-link-icon-open');
        e.target.closest('[data-js-header-navigation-item]').querySelector('[data-js-header-services-dropdown-icon]').classList.add('icon--services-link-icon-close');
        e.target.closest('[data-js-header-navigation-item]').querySelector('[data-js-header-services-droplist]').classList.toggle('navigation__dropdown--active');
      } else {
        e.target.closest('[data-js-header-navigation-item]').querySelector('[data-js-header-services-dropdown-icon]').classList.remove('icon--services-link-icon-close');
        e.target.closest('[data-js-header-navigation-item]').querySelector('[data-js-header-services-dropdown-icon]').classList.add('icon--services-link-icon-open');
        e.target.closest('[data-js-header-navigation-item]').querySelector('[data-js-header-services-droplist]').classList.toggle('navigation__dropdown--active');
      }
    }

    if (e.target.matches('[data-js-header-dropdown-link]') && e.target.closest('[data-js-header-navigation-item]')) {
      e.target.closest('[data-js-header-navigation-item]').querySelector('[data-js-header-services-dropdown-icon]').classList.remove('icon--services-link-icon-open');
      e.target.closest('[data-js-header-navigation-item]').querySelector('[data-js-header-services-dropdown-icon]').classList.add('icon--services-link-icon-close');
      e.target.closest('[data-js-header-navigation-item]').querySelector('[data-js-header-services-droplist]').classList.remove('navigation__dropdown--active');
    }


    //FOOTER NAV SERVICES DROPDOWN

    if (e.target.matches('[data-js-footer-services-dropdown-button]') && e.target.closest('[data-js-footer-navigation-item]')) {
      if (e.target.closest('[data-js-footer-navigation-item]').querySelector('[data-js-footer-services-dropdown-icon]').classList.contains('icon--services-link-icon-open')) {
        e.target.closest('[data-js-footer-navigation-item]').querySelector('[data-js-footer-services-dropdown-icon]').classList.remove('icon--services-link-icon-open');
        e.target.closest('[data-js-footer-navigation-item]').querySelector('[data-js-footer-services-dropdown-icon]').classList.add('icon--services-link-icon-close');
        e.target.closest('[data-js-footer-navigation-item]').querySelector('[data-js-footer-services-droplist]').classList.toggle('navigation__dropdown--active');
      } else {
        e.target.closest('[data-js-footer-navigation-item]').querySelector('[data-js-footer-services-dropdown-icon]').classList.remove('icon--services-link-icon-close');
        e.target.closest('[data-js-footer-navigation-item]').querySelector('[data-js-footer-services-dropdown-icon]').classList.add('icon--services-link-icon-open');
        e.target.closest('[data-js-footer-navigation-item]').querySelector('[data-js-footer-services-droplist]').classList.toggle('navigation__dropdown--active');
      }
    }

    if (e.target.matches('[data-js-footer-dropdown-link]') && e.target.closest('[data-js-footer-navigation-item]')) {
      e.target.closest('[data-js-footer-navigation-item]').querySelector('[data-js-footer-services-dropdown-icon]').classList.remove('icon--services-link-icon-open');
      e.target.closest('[data-js-footer-navigation-item]').querySelector('[data-js-footer-services-dropdown-icon]').classList.add('icon--services-link-icon-close');
      e.target.closest('[data-js-footer-navigation-item]').querySelector('[data-js-footer-services-droplist]').classList.remove('navigation__dropdown--active');
    }

    //BURGER NAV SERVICES DROPDOWN

    if (e.target.matches('[data-js-burger-services-dropdown-button]') && e.target.closest('[data-js-burger-navigation-item]')) {
      if (e.target.closest('[data-js-burger-navigation-item]').querySelector('[data-js-burger-services-dropdown-icon]').classList.contains('icon--services-link-icon-open')) {
        e.target.closest('[data-js-burger-navigation-item]').querySelector('[data-js-burger-services-dropdown-icon]').classList.remove('icon--services-link-icon-open');
        e.target.closest('[data-js-burger-navigation-item]').querySelector('[data-js-burger-services-dropdown-icon]').classList.add('icon--services-link-icon-close');
        e.target.closest('[data-js-burger-navigation-item]').querySelector('[data-js-burger-services-droplist]').classList.toggle('navigation__dropdown--active');
      } else {
        e.target.closest('[data-js-burger-navigation-item]').querySelector('[data-js-burger-services-dropdown-icon]').classList.remove('icon--services-link-icon-close');
        e.target.closest('[data-js-burger-navigation-item]').querySelector('[data-js-burger-services-dropdown-icon]').classList.add('icon--services-link-icon-open');
        e.target.closest('[data-js-burger-navigation-item]').querySelector('[data-js-burger-services-droplist]').classList.toggle('navigation__dropdown--active');
      }
    }

    if (e.target.matches('[data-js-burger-dropdown-link]') && e.target.closest('[data-js-burger-navigation-item]')) {
      e.target.closest('[data-js-burger-navigation-item]').querySelector('[data-js-burger-services-dropdown-icon]').classList.remove('icon--services-link-icon-open');
      e.target.closest('[data-js-burger-navigation-item]').querySelector('[data-js-burger-services-dropdown-icon]').classList.add('icon--services-link-icon-close');
      e.target.closest('[data-js-burger-navigation-item]').querySelector('[data-js-burger-services-droplist]').classList.remove('navigation__dropdown--active');

      document.querySelector('[data-js-html]').classList.remove('page--hidden');
      document.querySelector('[data-js-burger-menu]').classList.remove('page__burger-menu--open');
    }

    //HEADER FORM SERVICE DROPDOWN
    if (e.target.matches('[data-js-field-service-button-header]') && e.target.closest('[data-js-field-service-header]')) {
      if (e.target.classList.contains('icon--selected-arrow-close')) {
        e.target.classList.remove('icon--selected-arrow-close');
        e.target.classList.add('icon--selected-arrow-open');

        e.target.closest('[data-js-field-service-header]').querySelector('[data-js-field-service-droplist-header]').classList.toggle('input-container__services-drop-list--active');
      } else {
        e.target.classList.remove('icon--selected-arrow-open');
        e.target.classList.add('icon--selected-arrow-close');

        e.target.closest('[data-js-field-service-header]').querySelector('[data-js-field-service-droplist-header]').classList.toggle('input-container__services-drop-list--active');
      }
    }

    if (e.target.matches('[data-js-field-service-droplist-link]') && e.target.closest('[data-js-field-service-header]')) {
      e.target.closest('[data-js-field-service-header]').querySelector('[data-js-service-field-header]').setAttribute('value', e.target.innerText);
      e.target.closest('[data-js-field-service-header]').querySelector('[data-js-field-service-droplist-header]').classList.remove('input-container__services-drop-list--active');
      e.target.closest('[data-js-field-service-header]').querySelector('[data-js-field-service-button-header]').classList.remove('icon--selected-arrow-close');
      e.target.closest('[data-js-field-service-header]').querySelector('[data-js-field-service-button-header]').classList.add('icon--selected-arrow-open');
    }

    //CONTACTS FORM SERVICE DROPDOWN
    if (e.target.matches('[data-js-field-service-button-contacts]') && e.target.closest('[data-js-field-service-contacts]')) {
      if (e.target.classList.contains('icon--selected-arrow-close')) {
        e.target.classList.remove('icon--selected-arrow-close');
        e.target.classList.add('icon--selected-arrow-open');

        e.target.closest('[data-js-field-service-contacts]').querySelector('[data-js-field-service-droplist-contacts]').classList.toggle('input-container__services-drop-list--active');
      } else {
        e.target.classList.remove('icon--selected-arrow-open');
        e.target.classList.add('icon--selected-arrow-close');

        e.target.closest('[data-js-field-service-contacts]').querySelector('[data-js-field-service-droplist-contacts]').classList.toggle('input-container__services-drop-list--active');
      }
    }

    if (e.target.matches('[data-js-field-service-droplist-link-contacts]') && e.target.closest('[data-js-field-service-contacts]')) {
      e.target.closest('[data-js-field-service-contacts]').querySelector('[data-js-service-field-contacts]').setAttribute('value', e.target.innerText);
      e.target.closest('[data-js-field-service-contacts]').querySelector('[data-js-field-service-droplist-contacts]').classList.remove('input-container__services-drop-list--active');
      e.target.closest('[data-js-field-service-contacts]').querySelector('[data-js-field-service-button-contacts]').classList.remove('icon--selected-arrow-close');
      e.target.closest('[data-js-field-service-contacts]').querySelector('[data-js-field-service-button-contacts]').classList.add('icon--selected-arrow-open');
    }

    //REVIEWS CAROUSEL BUTTON
    if ((e.target.matches('[data-js-reviews-carousel-left-button]') || e.target.matches('[data-js-reviews-carousel-left-icon]')) && e.target.closest('[data-js-reviews]')) {
      if (this.currentIndexReviewsCarousel === 0) return;

      this.currentIndexReviewsCarousel--;

      [...e.target.closest('[data-js-reviews]').querySelectorAll('[data-js-mini-button-reviews-carousel]')].forEach(button => button.classList.remove('reviews__mini-carousel-button--active'));
      [...e.target.closest('[data-js-reviews]').querySelectorAll('[data-js-mini-button-reviews-carousel]')].forEach((button, index) => {
        if (index === this.currentIndexReviewsCarousel) {
          button.classList.add('reviews__mini-carousel-button--active');
        }
      });

      this.#moveReviewsCarousel(
        e.target.closest('[data-js-reviews]').querySelector('[data-js-reviews-list]'),
        e.target.closest('[data-js-reviews]').querySelector('[data-js-reviews-item]').offsetWidth,
        this.currentIndexReviewsCarousel,
      );
    }

    if ((e.target.matches('[data-js-reviews-carousel-right-button]') || e.target.matches('[data-js-reviews-carousel-right-icon]')) && e.target.closest('[data-js-reviews]')) {
      if (this.currentIndexReviewsCarousel === this.endingIndexReviewsCarousel) return;

      this.currentIndexReviewsCarousel++;

      [...e.target.closest('[data-js-reviews]').querySelectorAll('[data-js-mini-button-reviews-carousel]')].forEach(button => button.classList.remove('reviews__mini-carousel-button--active'));
      [...e.target.closest('[data-js-reviews]').querySelectorAll('[data-js-mini-button-reviews-carousel]')].forEach((button, index) => {
        if (index === this.currentIndexReviewsCarousel) {
          button.classList.add('reviews__mini-carousel-button--active');
        }
      });

      this.#moveReviewsCarousel(
        e.target.closest('[data-js-reviews]').querySelector('[data-js-reviews-list]'),
        e.target.closest('[data-js-reviews]').querySelector('[data-js-reviews-item]').offsetWidth,
        this.currentIndexReviewsCarousel,
      );
    }

    if (e.target.matches('[data-js-mini-button-reviews-carousel]') && e.target.closest('[data-js-reviews]')) {
      [...e.target.closest('[data-js-reviews]').querySelectorAll('[data-js-mini-button-reviews-carousel]')].forEach(button => button.classList.remove('reviews__mini-carousel-button--active'));

      e.target.classList.add('reviews__mini-carousel-button--active');

      this.currentIndexReviewsCarousel = [...e.target.closest('[data-js-reviews]').querySelectorAll('[data-js-mini-button-reviews-carousel]')].findIndex(button => button.classList.contains('reviews__mini-carousel-button--active'));

      this.#moveReviewsCarousel(
        e.target.closest('[data-js-reviews]').querySelector('[data-js-reviews-list]'),
        e.target.closest('[data-js-reviews]').querySelector('[data-js-reviews-item]').offsetWidth,
        this.currentIndexReviewsCarousel,
      );
    }
  }

  onTouchStart (e) {
    if (e.target.closest('[data-js-reviews-list]')) {
      this.startX = e.touches[0].clientX;
      this.isDraging = true;
      e.target.closest('[data-js-reviews-list]').style.transition = 'none';
    }
  }

  onTouchMove (e) {
    if (e.target.closest('[data-js-reviews-list]')) {
      if (!this.isDraging) return;

      let moveX = e.touches[0].clientX;
      this.deltaX = moveX - this.startX;

      let translate = -this.currentIndexReviewsCarousel * e.target.closest('[data-js-reviews-list]').querySelector('[data-js-reviews-item]').offsetWidth + this.deltaX;

      e.target.closest('[data-js-reviews-list]').style.transform = `translateX(${translate}px)`;
    }
  }

  onTouchEnd (e) {
    if (e.target.closest('[data-js-reviews-list]')) {
      this.isDraging = false;
      e.target.closest('[data-js-reviews-list]').style.transition = 'transform 0.3s ease';

      if (Math.abs(this.deltaX) > 50) {
        if (this.deltaX < 0 && this.currentIndexReviewsCarousel < this.endingIndexReviewsCarousel) {
          this.currentIndexReviewsCarousel++;
        }

        if (this.deltaX > 0 && this.currentIndexReviewsCarousel > 0) {
          this.currentIndexReviewsCarousel--;
        }
      }

      [...document.querySelectorAll('[data-js-mini-button-reviews-carousel]')].forEach(button => button.classList.remove('reviews__mini-carousel-button--active'));
      [...document.querySelectorAll('[data-js-mini-button-reviews-carousel]')].forEach((button, index) => {
        if (index === this.currentIndexReviewsCarousel) {
          button.classList.add('reviews__mini-carousel-button--active');
        }
      });

      this.#moveReviewsCarousel(
        e.target.closest('[data-js-reviews-list]'),
        e.target.closest('[data-js-reviews-list]').querySelector('[data-js-reviews-item]').offsetWidth,
        this.currentIndexReviewsCarousel,
      );
    }
  }

  animationHeaderRunLineIteration () {
    let copyHeaderItem = [...document.querySelectorAll('[data-js-run-rine-header-item]')][0].cloneNode(true);
    [...document.querySelectorAll('[data-js-run-rine-header-item]')][0].remove();

    document.querySelector('[data-js-run-rine-header-list]').append(copyHeaderItem);
  }

  animationBurgerMenuRunLineIteration () {
    let copyBurgerMenuItem = [...document.querySelectorAll('[data-js-run-rine-burger-menu-item]')][0].cloneNode(true);
    [...document.querySelectorAll('[data-js-run-rine-burger-menu-item]')][0].remove();

    document.querySelector('[data-js-run-rine-burger-menu-list]').append(copyBurgerMenuItem);
  }

  #createMiniButtonsReviewsCarousel (countButtons) {
    [...document.querySelectorAll('[data-js-mini-button-reviews-carousel]')].forEach(button => button.remove());

    [...Array(countButtons)].map((_, i) => ++i).forEach((_, index) => {
      let button = document.createElement('button');
      button.type = 'button';
      button.className = (index === 0)
        ? 'reviews__mini-carousel-button reviews__mini-carousel-button--active'
        : 'reviews__mini-carousel-button';
      button.dataset.jsMiniButtonReviewsCarousel = '';

      document.querySelector('[data-js-mini-buttons-reviews-carousel-container]').append(button);
    })
  }

  #moveReviewsCarousel(list, itemWidth, currentIndex) {
    list.style.transform = `translateX(-${itemWidth * currentIndex}px)`;
  }

  bindEvents() {
    document.addEventListener('click', (e) => this.onClick(e));
    document.addEventListener('touchstart', (e) => this.onTouchStart(e), {passive: false});
    document.addEventListener('touchmove', (e) => this.onTouchMove(e), {passive: false});
    document.addEventListener('touchend', (e) => this.onTouchEnd(e), {passive: false});
    document.querySelector('[data-js-run-rine-header-list]').addEventListener('animationiteration', () => this.animationHeaderRunLineIteration());
    document.querySelector('[data-js-run-rine-burger-menu-list]').addEventListener('animationiteration', () => this.animationBurgerMenuRunLineIteration());

    window.matchMedia('(min-width: 480px) and (max-width: 959px)').addEventListener('change', (e) => this.onMobile(e));
    window.matchMedia('(min-width: 960px) and (max-width: 1469px)').addEventListener('change', (e) => this.onTablet(e));
    window.matchMedia('(min-width: 1470px)').addEventListener('change', (e) => this.onDesktop(e));
  }
}

new ShiniqueEsthetics();