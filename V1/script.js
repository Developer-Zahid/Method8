/* Utility Functions */
function loadScript(src, options, onloadCallback) {
  const script = document.createElement("script");
  script.src = src;
  if (options)
    Object.keys(options).forEach((key) =>
      script.setAttribute(key, options[key])
    );
  if (onloadCallback) script.onload = onloadCallback;
  document.head.appendChild(script);
}
function loadStylesheet(href, options) {
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = href;
  if (options)
    Object.keys(options).forEach((key) => link.setAttribute(key, options[key]));
  document.head.prepend(link);
}
function matchMediaQuery(breakpointString, parameterCallback) {
  if (window.matchMedia(breakpointString).matches) {
    return parameterCallback();
  }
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

  $(
    '[data-trigger="navbar-megamenu-close"], [data-trigger="toggle-navbar-nav"]'
  ).on("click", function () {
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

  // Banner Infinite Text Spinner Functions
  if ($('[data-text-slider="slider"]').length > 0) {
    let textSliderSlides = document.querySelectorAll(
      '[data-text-slider="slide"]'
    );
    let textSliderDuration = 0.6;
    let textSliderPause = 2;
    let numberOfTextSliderSlide = textSliderSlides.length;
    let textSliderStagger = textSliderDuration + textSliderPause;
    let repeatDelay =
      textSliderStagger * (numberOfTextSliderSlide - 1) + textSliderPause;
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
    loadStylesheet(
      "https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css",
      { crossorigin: "anonymous", referrerpolicy: "no-referrer" }
    );
    loadScript(
      "https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js",
      { defer: true, crossorigin: "anonymous" },
      function () {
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
            slidesPerView: "auto",
            spaceBetween: 16,
            navigation: {
              prevEl: '[data-slider-arrow="prev"]',
              nextEl: '[data-slider-arrow="next"]',
            },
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
      }
    );
  }
  if ($(".swiper").length > 0) {
    loadSwiperJSFunctions();
  }

  // Dynamic FAQ SVG Arrow & FAQ Card Functions
  if ($('[data-dynamic-svg="container"]').length > 0) {
    console.log("Dynamic FAQ SVG Arrow & FAQ Card Code Init");
    const dynamicArrowContainer = $('[data-dynamic-svg="container"]').get(0);
    const dynamicArrowPointA = $('[data-dynamic-svg="point-a"]').get(0);
    const dynamicArrowPointB = $('[data-dynamic-svg="point-b"]').get(0);
    const dynamicArrowElement = $('[data-dynamic-svg="arrow"]');
    const dynamicArrowOriginalStart = { x: 83, y: 371 };
    const dynamicArrowOriginalEnd = { x: 80, y: 7 };
    const dynamicArrowOriginalDx =
      dynamicArrowOriginalEnd.x - dynamicArrowOriginalStart.x;
    const dynamicArrowOriginalDy =
      dynamicArrowOriginalEnd.y - dynamicArrowOriginalStart.y;
    const dynamicArrowOriginalLength = Math.sqrt(
      dynamicArrowOriginalDx * dynamicArrowOriginalDx +
        dynamicArrowOriginalDy * dynamicArrowOriginalDy
    );
    const dynamicArrowOriginalAngle =
      Math.atan2(dynamicArrowOriginalDy, dynamicArrowOriginalDx) *
      (180 / Math.PI);
    function getCenter(element) {
      const currentRect = element.getBoundingClientRect();
      const dynamicArrowContainerRect =
        dynamicArrowContainer.getBoundingClientRect();
      return {
        x:
          currentRect.left -
          dynamicArrowContainerRect.left +
          currentRect.width / 2,
        y:
          currentRect.top -
          dynamicArrowContainerRect.top +
          currentRect.height / 2,
      };
    }
    function updateDynamicSVGArrow() {
      const dynamicArrowCurrentTargetStart = getCenter(dynamicArrowPointA);
      const dynamicArrowCurrentTargetEnd = getCenter(dynamicArrowPointB);
      const dynamicArrowCurrentTargetDx =
        dynamicArrowCurrentTargetEnd.x - dynamicArrowCurrentTargetStart.x;
      const dynamicArrowCurrentTargetDy =
        dynamicArrowCurrentTargetEnd.y - dynamicArrowCurrentTargetStart.y;
      const dynamicArrowCurrentTargetLength = Math.sqrt(
        dynamicArrowCurrentTargetDx * dynamicArrowCurrentTargetDx +
          dynamicArrowCurrentTargetDy * dynamicArrowCurrentTargetDy
      );
      const dynamicArrowCurrentTargetAngle =
        Math.atan2(dynamicArrowCurrentTargetDy, dynamicArrowCurrentTargetDx) *
        (180 / Math.PI);
      const dynamicArrowCurrentScale =
        dynamicArrowCurrentTargetLength / dynamicArrowOriginalLength;
      const dynamicArrowCurrentRotation =
        dynamicArrowCurrentTargetAngle - dynamicArrowOriginalAngle;
      const dynamicArrowCurrentTransform =
        `translate(${dynamicArrowCurrentTargetStart.x}, ${dynamicArrowCurrentTargetStart.y}) ` +
        `rotate(${dynamicArrowCurrentRotation}) ` +
        `scale(${dynamicArrowCurrentScale}) ` +
        `translate(${-dynamicArrowOriginalStart.x}, ${-dynamicArrowOriginalStart.y})`;
      dynamicArrowElement.attr("transform", dynamicArrowCurrentTransform);
    }

    // FAQ Code
    $(
      '[data-faq="list"] [data-faq="item"]:first-of-type [data-faq="card"]'
    ).addClass("active");
    $(
      '[data-faq="list"] [data-faq="item"]:not(:first-of-type) [data-faq="body"]'
    ).hide();
    $('[data-faq="toggler"]').on("click", function () {
      const $currentFAQListElement = $(this).closest('[data-faq="list"]');
      const $currentParentElement = $(this).closest('[data-faq="card"]');
      function hideAllFaq() {
        $currentFAQListElement.find('[data-faq="card"]').removeClass("active");
        $currentFAQListElement.find('[data-faq="body"]').slideUp();
      }
      if (!$currentParentElement.hasClass("active")) {
        hideAllFaq();
        $currentParentElement.addClass("active");
        $currentParentElement.find('[data-faq="body"]').slideDown({
          progress: updateDynamicSVGArrow,
        });
      } else {
        return;
      }
    });

    updateDynamicSVGArrow();
    window.addEventListener("load", updateDynamicSVGArrow);
    window.addEventListener("resize", updateDynamicSVGArrow);
    $(".section-faq_arrow").css("opacity", 1);
  }

  // FAQ Card Functions
  if (
    $('[data-faq="list"]').length > 0 &&
    $('[data-dynamic-svg="container"]').length == 0
  ) {
    console.log("FAQ Code Init");
    $(
      '[data-faq="list"] [data-faq="item"]:first-of-type [data-faq="card"]'
    ).addClass("active");
    $(
      '[data-faq="list"] [data-faq="item"]:not(:first-of-type) [data-faq="body"]'
    ).hide();
    $('[data-faq="toggler"]').on("click", function () {
      const $currentFAQListElement = $(this).closest('[data-faq="list"]');
      const $currentParentElement = $(this).closest('[data-faq="card"]');
      function hideAllFaq() {
        $currentFAQListElement.find('[data-faq="card"]').removeClass("active");
        $currentFAQListElement.find('[data-faq="body"]').slideUp();
      }
      if (!$currentParentElement.hasClass("active")) {
        hideAllFaq();
        $currentParentElement.addClass("active");
        $currentParentElement.find('[data-faq="body"]').slideDown();
      } else {
        // hideAllFaq();
        return;
      }
    });
  }

  // Remove Empty Elements From Richtext Functions
  if ($(".w-richtext").length > 0) {
    $(".w-richtext > p, .w-richtext > p *").each(function () {
      if ($(this).text().trim().length < 2) $(this).remove();
    });
  }

  // Tabs Functions
  if ($('[data-toggle="tab"]').length > 0) {
    console.log("Tabs Code Init");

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
        tabsComponent
          .find(`.w-tab-pane[data-w-tab="${targetPaneName}"]`)
          .addClass("w--tab-active");
        setScrollIntoView(targetTabLink.get(0));
        setTimeout(() => {
          const header = $(".section-solutions-details");
          if (header.length) {
            $("html, body").animate(
              { scrollTop: header.offset().top - 50 },
              800
            );
          }
        }, 500);
      }
    }
    $('[data-toggle="tab"]').on("click", function () {
      const currentClickedTab = $(this);
      updateURL(currentClickedTab.data("tab-id"));
      setScrollIntoView(currentClickedTab.get(0));
    });
  }

  if ($(".solutions-details_faq-card_richtext").length > 0) {
    $(".solutions-details_faq-card_richtext *")
      .contents()
      .filter(function () {
        return this.nodeType === 3 && this.nodeValue.includes("©");
      })
      .each(function () {
        const updatedText = this.nodeValue.replace(/©/g, "<sup>©</sup>");
        $(this).replaceWith(updatedText);
      });
  }

  $('[data-toggle="approach-header-content"]').on("click", function () {
    const currentTarget = $(this);
    if (currentTarget.hasClass("active")) {
      currentTarget.removeClass("active");
      currentTarget.find(".button-text_word").text("Read more");
      $('[data-target-content="after"]').slideUp();
      $('[data-target-content="before"]').fadeIn();
    } else {
      currentTarget.addClass("active");
      currentTarget.find(".button-text_word").text("Read less");
      $('[data-target-content="after"]').slideDown();
      $('[data-target-content="before"]').hide();
    }
  });

  $('[data-toggle="feature-card-description-open"]').on("click", function () {
    $('[data-target-feature-content="after"]').slideDown();
    $('[data-target-feature-content="before"]').hide();
  });

  $('[data-toggle="feature-card-description-close"]').on("click", function () {
    $('[data-target-feature-content="after"]').slideUp();
    $('[data-target-feature-content="before"]').fadeIn();
  });

  // End
});
