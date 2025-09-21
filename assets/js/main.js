/**
 * Adapted for: Ifedade Adebayo
 * Original template: DevFolio (BootstrapMade)
 * Modified: Sep 2025
 */

(function() {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  mobileNavToggleBtn.addEventListener('click', mobileNavToogle);

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Init typed.js
   */
  const selectTyped = document.querySelector('.typed');
  if (selectTyped) {
    let typed_strings = selectTyped.getAttribute('data-typed-items');
    typed_strings = typed_strings.split(',');
    new Typed('.typed', {
      strings: typed_strings,
      loop: true,
      typeSpeed: 100,
      backSpeed: 50,
      backDelay: 2000
    });
  }

  /**
   * Animate the skills items on reveal
   */
  let skillsAnimation = document.querySelectorAll('.skills-animation');
  skillsAnimation.forEach((item) => {
    new Waypoint({
      element: item,
      offset: '80%',
      handler: function(direction) {
        let progress = item.querySelectorAll('.progress .progress-bar');
        progress.forEach(el => {
          el.style.width = el.getAttribute('aria-valuenow') + '%';
        });
      }
    });
  });

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });

  });

  /**
   * Frequently Asked Questions Toggle
   */
  document.querySelectorAll('.faq-item h3, .faq-item .faq-toggle').forEach((faqItem) => {
    faqItem.addEventListener('click', () => {
      faqItem.parentNode.classList.toggle('faq-active');
    });
  });

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Preview card: when clicking an index thumbnail, show a zoomed preview card
   */
  function initPreviewCard() {
    // Create preview card dynamically if it's not in the DOM
    let previewCard = document.getElementById('preview-card');
    if (!previewCard) {
      previewCard = document.createElement('div');
      previewCard.id = 'preview-card';
      previewCard.className = 'preview-card';
      previewCard.setAttribute('aria-hidden', 'true');
      previewCard.innerHTML = '<button class="close-btn" aria-label="Close preview">&times;</button><img src="" alt="Preview image"><div class="meta"><div class="title">Preview</div><div class="info"></div></div>';
      document.body.appendChild(previewCard);
    }
    const previewImg = previewCard.querySelector('img');
    const closeBtn = previewCard.querySelector('.close-btn');

    function showPreview(src, title) {
      previewImg.src = src;
      previewCard.querySelector('.title').textContent = title || 'Preview';
      previewCard.classList.add('show');
      previewCard.setAttribute('aria-hidden', 'false');
    }

    function hidePreview() {
      previewCard.classList.remove('show');
      previewCard.setAttribute('aria-hidden', 'true');
      // clear src after animation to free memory
      setTimeout(() => previewImg.src = '', 300);
    }

    closeBtn.addEventListener('click', hidePreview);

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') hidePreview();
    });

    // Attach click handlers to index thumbnails
    document.querySelectorAll('#portfolio .portfolio-item img').forEach(img => {
      img.style.cursor = 'zoom-in';
      // ensure we don't double-bind
      img.removeEventListener('click', img._previewClick);
      img._previewClick = (e) => {
        // prefer the larger portfolio file if preview link exists
        const previewLink = img.closest('.portfolio-item')?.querySelector('.preview-link');
        let src = img.getAttribute('src') || img.src;
        if (previewLink && previewLink.getAttribute('href')) {
          src = previewLink.getAttribute('href');
        }
        // Normalize relative URLs to absolute so preview loads reliably
        if (src && src.startsWith('/')) src = window.location.origin + src;
        const title = img.alt || img.getAttribute('title') || (img.closest('.portfolio-item')?.querySelector('h4')?.textContent ?? 'Preview');
        showPreview(src, title);
      };
      img.addEventListener('click', img._previewClick);
    });
  }

  window.addEventListener('load', initPreviewCard);

  // When preview-link inside portfolio-details is clicked, show preview-card
  window.addEventListener('load', function() {
    document.querySelectorAll('.portfolio-details .preview-link').forEach(link => {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        const href = this.getAttribute('href');
        // Find preview-card show function by dispatching a click on a hidden image or re-use existing previewCard logic by creating a temporary Image element
        const tempImg = document.createElement('img');
        tempImg.src = href;
        tempImg.alt = this.closest('.slide-details')?.querySelector('h3')?.textContent || 'Preview';
        // Use the global preview-card if available
        const previewCard = document.getElementById('preview-card');
        if (previewCard) {
          previewCard.querySelector('img').src = href;
          previewCard.querySelector('.title').textContent = tempImg.alt;
          previewCard.classList.add('show');
          previewCard.setAttribute('aria-hidden', 'false');
        }
      });
    });
  });

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

})();