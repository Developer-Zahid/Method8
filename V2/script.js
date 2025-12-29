/* Utility Functions */
function loadScript(src, options, onloadCallback) {
  const script = document.createElement("script");
  script.src = src;
  if (options) Object.keys(options).forEach((key) => script.setAttribute(key, options[key]));
  if (onloadCallback) script.onload = onloadCallback;
  document.head.appendChild(script);
}
function loadStylesheet(href, options) {
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = href;
  if (options) Object.keys(options).forEach((key) => link.setAttribute(key, options[key]));
  document.head.prepend(link);
}
function matchMediaQuery(breakpointString, parameterCallback) {
  if (window.matchMedia(breakpointString).matches) {
    return parameterCallback();
  }
}
function getFluidSize(minSize, maxSize, currentW = window.innerWidth, minW = 375, maxW = 1440) {
  if (currentW <= minW) return minSize;
  if (currentW >= maxW) return maxSize;
  const slope = (maxSize - minSize) / (maxW - minW);
  const fluidValue = minSize + (currentW - minW) * slope;
  return fluidValue;
}

window.Webflow ||= [];
window.Webflow.push(function () {
  // Start
  console.log("Webflow Init");

  /* Navbar Functions */
  const $navbar = $('[data-target="navbar"]');
  const $megamenu = $('[data-target="navbar-megamenu"]');
  const $megamenuOriginalParent = $megamenu.parent();

  $('[data-trigger="toggle-navbar-nav"]').on("click", function () {
    $navbar.toggleClass("cc-open");
  });

  $('[data-trigger="navbar-elements-close"]').on("click", function () {
    $navbar.removeClass("cc-open cc-megamenu-open");
  });

  $('[data-trigger="toggle-navbar-megamenu"]').on("click", function () {
    $navbar.addClass("cc-megamenu-open");
  });

  $('[data-trigger="navbar-megamenu-close"], [data-trigger="toggle-navbar-nav"]').on("click", function () {
    $navbar.removeClass("cc-megamenu-open");
  });

  const toggleMegaMenu = () => {
    if ($(window).width() < 992) {
      $megamenu.appendTo(".navbar_wrapper");
    } else {
      $megamenu.appendTo($megamenuOriginalParent);
    }
  };
  toggleMegaMenu();
  let windowResizeTimeout;
  $(window).on("resize", function () {
    clearTimeout(windowResizeTimeout);
    windowResizeTimeout = setTimeout(toggleMegaMenu, 200);
  });

  const handleNavbarScroll = () => {
    requestAnimationFrame(() => {
      const scrollTop = $(window).scrollTop();
      $navbar.toggleClass("cc-sticky", scrollTop > 50);
    });
  };
  $(window).on("scroll", handleNavbarScroll);

  // Set Current Year Function
  $("#currentYear").text(new Date().getFullYear());

  // Banner Infinite Text Spinner Functions
  if ($('[data-text-slider="slider"]').length > 0) {
    let textSliderSlides = document.querySelectorAll('[data-text-slider="slide"]');
    let textSliderDuration = 0.6;
    let textSliderPause = 2;
    let numberOfTextSliderSlide = textSliderSlides.length;
    let textSliderStagger = textSliderDuration + textSliderPause;
    let repeatDelay = textSliderStagger * (numberOfTextSliderSlide - 1) + textSliderPause;
    let textSliderAnimationTimeline = gsap.timeline({ repeat: -1 });
    function updateParentWidth() {
      gsap.to('[data-text-slider="slider"]', {
        // width: this._pt.t.clientWidth,
        width: this.targets()[0].clientWidth,
      });
    }
    gsap.set('[data-text-slider="slide"] ~ [data-text-slider="slide"]', {
      autoAlpha: 1,
    });
    function textSliderAnimationInit() {
      textSliderAnimationTimeline
        .from(textSliderSlides, {
          yPercent: 50,
          duration: textSliderDuration,
          opacity: 0,
          filter: "blur(10px)",
          stagger: {
            each: textSliderStagger,
            repeat: -1,
            repeatDelay: repeatDelay,
            onStart: updateParentWidth,
            onRepeat: updateParentWidth,
          },
        })
        .to(
          textSliderSlides,
          {
            yPercent: -60,
            duration: textSliderDuration,
            opacity: 0,
            filter: "blur(10px)",
            stagger: {
              each: textSliderStagger,
              repeat: -1,
              repeatDelay: repeatDelay,
            },
          },
          textSliderStagger
        );
    }
    textSliderAnimationInit();
  }

  // Lazy Load SwiperJS Functions
  function loadSwiperJSFunctions() {
    loadStylesheet("https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css", { crossorigin: "anonymous", referrerpolicy: "no-referrer" });
    loadScript("https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js", { defer: true, crossorigin: "anonymous" }, function () {
      /* Home Solutions Slider Functions */
      if ($('[data-slider="home-solutions"]').length > 0) {
        console.log("Home Solutions Slider Code Init");
        new Swiper('[data-slider="home-solutions"]', {
          slidesPerView: "auto",
        });
      }

      /* Usecase Slider Functions */
      if ($('[data-slider="usecase"]').length > 0) {
        console.log("Usecase Slider Code Init");
        new Swiper('[data-slider="usecase"]', {
          slidesPerView: 1,
          autoHeight: true,
          spaceBetween: getFluidSize(20, 32),
          navigation: {
            prevEl: '[data-slider-arrow="prev"]',
            nextEl: '[data-slider-arrow="next"]',
          },
          breakpoints: {
            650: {
              slidesPerView: 2,
            },
            992: {
              slidesPerView: 3,
            },
          },
        });
      }

      /* Usecase Details Slider Functions */
      if ($('[data-slider="usecase-details"]').length > 0) {
        console.log("Usecase Details Slider Code Init");
        new Swiper('[data-slider="usecase-details"]', {
          slidesPerView: "auto",
          spaceBetween: getFluidSize(20, 30),
        });
      }

      /* Approach Slider Functions */
      if ($('[data-slider="approach"]').length > 0) {
        console.log("Approach Slider Code Init");
        new Swiper('[data-slider="approach"]', {
          slidesPerView: 1,
          spaceBetween: 16,
          pagination: {
            el: '[data-slider-pagination="approach"]',
            clickable: true,
          },
          breakpoints: {
            700: {
              slidesPerView: 2,
            },
            992: {
              slidesPerView: 3,
            },
          },
        });
      }
    });
  }
  if ($(".swiper").length > 0) {
    loadSwiperJSFunctions();
  }

  // FAQ Card Functions
  if ($('[data-faq="list"]').length > 0) {
    $('[data-faq="list"] [data-faq="listitem"]:first-of-type [data-faq="card"]').addClass("cc-active");
    $('[data-faq="list"] [data-faq="listitem"]:not(:first-of-type) [data-faq="body"]').hide();
    $('[data-faq="toggler"]').on("click", function () {
      const $currentFAQListElement = $(this).closest('[data-faq="list"]');
      const $currentParentElement = $(this).closest('[data-faq="card"]');
      function hideAllFaq() {
        $currentFAQListElement.find('[data-faq="card"]').removeClass("cc-active");
        $currentFAQListElement.find('[data-faq="body"]').slideUp();
      }
      if (!$currentParentElement.hasClass("cc-active")) {
        hideAllFaq();
        $currentParentElement.addClass("cc-active");
        $currentParentElement.find('[data-faq="body"]').slideDown();
      } else {
        // hideAllFaq();
        return;
      }
    });
    console.log("FAQ Code Init");
  }

  // Remove Empty Elements From Richtext Functions
  if ($(".w-richtext").length > 0) {
    $(".w-richtext > p, .w-richtext > p *").each(function () {
      if ($(this).text().trim().length < 2) $(this).remove();
    });
  }

  // Tabs Functions
  if ($('[data-toggle="tab"]').length > 0) {
    const setScrollIntoView = (currentTab) => {
      currentTab.scrollIntoView({
        behavior: "smooth",
        inline: "center",
      });
    };

    const updateURL = (tabId) => {
      const url = new URL(window.location);
      url.searchParams.set("open_tab", tabId);
      window.history.pushState({}, "", url);
    };
    const currentURLParams = new URLSearchParams(window.location.search);
    const openTabIdFromUrl = currentURLParams.get("open_tab");
    if (openTabIdFromUrl) {
      const targetTabLink = $(`[data-tab-id="${openTabIdFromUrl}"]`);
      // Only proceed if the tab specified in the URL actually exists on the page
      if (targetTabLink.length > 0) {
        const tabsComponent = targetTabLink.closest(".w-tabs");
        tabsComponent.find(".w-tab-link").each(function () {
          $(this).removeClass("w--current").attr({
            "aria-selected": "false",
            tabindex: "-1",
          });
        });
        tabsComponent.find(".w-tab-pane").removeClass("w--tab-active");
        targetTabLink
          .addClass("w--current")
          .attr({
            "aria-selected": "true",
          })
          .removeAttr("tabindex");
        const targetPaneName = targetTabLink.data("w-tab");
        tabsComponent.find(`.w-tab-pane[data-w-tab="${targetPaneName}"]`).addClass("w--tab-active");
        setScrollIntoView(targetTabLink.get(0));
        setTimeout(() => {
          const header = $(".solutions-tabs");
          if (header.length) {
            $("html, body").animate({ scrollTop: header.offset().top - 100 }, 800);
          }
        }, 400);
      }
    }
    $('[data-toggle="tab"]').on("click", function () {
      const currentClickedTab = $(this);
      updateURL(currentClickedTab.data("tab-id"));
      setScrollIntoView(currentClickedTab.get(0));
    });
    console.log("Tabs Code Init");
  }

  if ($(".solution-faq-card_richtext").length > 0) {
    $(".solution-faq-card_richtext *")
      .contents()
      .filter(function () {
        return this.nodeType === 3 && this.nodeValue.includes("©");
      })
      .each(function () {
        const updatedText = this.nodeValue.replace(/©/g, "<sup>©</sup>");
        $(this).replaceWith(updatedText);
      });
    console.log("© Position Fix Code Init");
  }

  // Tabs Change via Next Button Functions
  const $audienceTabLinks = $(".audience-tabs .w-tab-link");
  if ($audienceTabLinks.length > 0) {
    $('[data-trigger="audience-tabs"]').on("click", function () {
      const nextIndex = ($audienceTabLinks.filter(".w--current").index() + 1) % $audienceTabLinks.length;
      $audienceTabLinks.eq(nextIndex).trigger("click");
    });
    console.log("Next Button Trigger Tabs Code Init");
  }

  // End
});
