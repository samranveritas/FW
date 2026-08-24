document.addEventListener("DOMContentLoaded", function () {
  var isTouch = window.matchMedia("(hover: none)").matches;
  var loader = document.getElementById("loader");
  var loaderHidden = false;
  function hideLoader() {
    if (loaderHidden || !loader) return;
    loaderHidden = true;
    loader.classList.add("is-hidden");
    document.body.style.overflow = "";
  }
  document.body.style.overflow = "hidden";
  window.addEventListener("load", function () {
    setTimeout(hideLoader, 500);
  });
  setTimeout(hideLoader, 2200);
  if (window.AOS) {
    AOS.init({
      duration: 800,
      easing: "ease-out-cubic",
      once: true,
      offset: 80,
    });
  }
  var navItemsList = document.getElementById("main-nav-items");
  var menuToggle = document.getElementById("menu-toggle");
  if (navItemsList) {
    navItemsList.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (menuToggle && menuToggle.checked) menuToggle.checked = false;
      });
    });
  }
  var navbar = document.getElementById("navbar");
  var progressBar = document.querySelector("#scroll-progress span");
  var backToTop = document.getElementById("back-to-top");
  var parallaxMedia = document.getElementById("parallax-media");
  var headerEl = document.querySelector(".header");

  function onScroll() {
    var scrollY = window.scrollY || window.pageYOffset;

    if (navbar) navbar.classList.toggle("scrolled", scrollY > 60);
    if (backToTop) backToTop.classList.toggle("is-visible", scrollY > 500);

    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
      progressBar.style.width =
        Math.min((scrollY / docHeight) * 100, 100) + "%";
    }

    if (parallaxMedia && headerEl) {
      var headerHeight = headerEl.offsetHeight;
      if (scrollY < headerHeight) {
        parallaxMedia.style.transform = "translateY(" + scrollY * 0.35 + "px)";
      }
    }
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
  var sections = document.querySelectorAll("section[id], header[id]");
  var navLinks = document.querySelectorAll(".nav-items a[data-nav]");
  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var id = entry.target.id;
            navLinks.forEach(function (link) {
              link.classList.toggle(
                "is-active",
                link.getAttribute("data-nav") === id,
              );
            });
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    sections.forEach(function (section) {
      navObserver.observe(section);
    });
  }
  if (!isTouch) {
    document.body.classList.add("has-custom-cursor");
    var dot = document.getElementById("cursor-dot");
    var ring = document.getElementById("cursor-ring");
    var mouseX = 0,
      mouseY = 0;
    var ringX = 0,
      ringY = 0;

    window.addEventListener("mousemove", function (e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dot) {
        dot.style.left = mouseX + "px";
        dot.style.top = mouseY + "px";
      }
    });

    function animateRing() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      if (ring) {
        ring.style.left = ringX + "px";
        ring.style.top = ringY + "px";
      }
      requestAnimationFrame(animateRing);
    }
    animateRing();

    var hoverTargets = document.querySelectorAll(
      "a, button, .tilt-card, input, textarea",
    );
    hoverTargets.forEach(function (el) {
      el.addEventListener("mouseenter", function () {
        ring && ring.classList.add("is-active");
      });
      el.addEventListener("mouseleave", function () {
        ring && ring.classList.remove("is-active");
      });
    });
  }
  if (!isTouch) {
    document.querySelectorAll(".magnetic").forEach(function (el) {
      el.addEventListener("mousemove", function (e) {
        var rect = el.getBoundingClientRect();
        var relX = e.clientX - rect.left - rect.width / 2;
        var relY = e.clientY - rect.top - rect.height / 2;
        el.style.transform =
          "translate(" + relX * 0.3 + "px," + relY * 0.4 + "px)";
      });
      el.addEventListener("mouseleave", function () {
        el.style.transform = "translate(0,0)";
      });
    });
  }
  if (!isTouch) {
    document.querySelectorAll(".tilt-card").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var rect = card.getBoundingClientRect();
        var px = (e.clientX - rect.left) / rect.width - 0.5;
        var py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform =
          "perspective(800px) rotateX(" +
          -py * 8 +
          "deg) rotateY(" +
          px * 8 +
          "deg) translateY(-4px)";
      });
      card.addEventListener("mouseleave", function () {
        card.style.transform =
          "perspective(800px) rotateX(0) rotateY(0) translateY(0)";
      });
    });
  }
  var counters = document.querySelectorAll(".counter-num");
  function runCounter(el) {
    var target = parseInt(el.getAttribute("data-target"), 10) || 0;
    var suffix = el.getAttribute("data-suffix") || "";
    var duration = 1600;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var current = Math.floor(eased * target);
      el.textContent = current.toLocaleString() + suffix;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target.toLocaleString() + suffix;
      }
    }
    requestAnimationFrame(step);
  }

  if ("IntersectionObserver" in window && counters.length) {
    var counterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            runCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 },
    );
    counters.forEach(function (el) {
      counterObserver.observe(el);
    });
  } else {
    counters.forEach(runCounter);
  }
  var track = document.getElementById("carousel-track");
  var dotsWrap = document.getElementById("carousel-dots");
  var prevBtn = document.getElementById("carousel-prev");
  var nextBtn = document.getElementById("carousel-next");
  var carousel = document.getElementById("testimonial-carousel");

  if (track && dotsWrap) {
    var slides = track.querySelectorAll(".carousel-slide");
    var current = 0;
    var autoplayTimer = null;

    slides.forEach(function (_, i) {
      var dot = document.createElement("button");
      dot.setAttribute("aria-label", "Go to review " + (i + 1));
      if (i === 0) dot.classList.add("is-active");
      dot.addEventListener("click", function () {
        goTo(i);
        resetAutoplay();
      });
      dotsWrap.appendChild(dot);
    });
    var dots = dotsWrap.querySelectorAll("button");

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      track.style.transform = "translateX(-" + current * 100 + "%)";
      dots.forEach(function (d, i) {
        d.classList.toggle("is-active", i === current);
      });
    }

    function next() {
      goTo(current + 1);
    }
    function prev() {
      goTo(current - 1);
    }

    if (nextBtn)
      nextBtn.addEventListener("click", function () {
        next();
        resetAutoplay();
      });
    if (prevBtn)
      prevBtn.addEventListener("click", function () {
        prev();
        resetAutoplay();
      });

    function startAutoplay() {
      autoplayTimer = setInterval(next, 5000);
    }
    function resetAutoplay() {
      clearInterval(autoplayTimer);
      startAutoplay();
    }
    startAutoplay();

    if (carousel) {
      carousel.addEventListener("mouseenter", function () {
        clearInterval(autoplayTimer);
      });
      carousel.addEventListener("mouseleave", startAutoplay);
    }

    var touchStartX = 0;
    track.addEventListener(
      "touchstart",
      function (e) {
        touchStartX = e.touches[0].clientX;
      },
      { passive: true },
    );
    track.addEventListener(
      "touchend",
      function (e) {
        var diff = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(diff) > 40) {
          diff < 0 ? next() : prev();
          resetAutoplay();
        }
      },
      { passive: true },
    );
  }
  function burstConfetti(originEl) {
    var colors = ["#C1440E", "#D9A441", "#24402F", "#FFFDF8"];
    var rect = originEl.getBoundingClientRect();
    var originX = rect.left + rect.width / 2;
    var originY = rect.top + rect.height / 2;

    for (var i = 0; i < 26; i++) {
      var piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.style.background = colors[i % colors.length];
      piece.style.left = originX + "px";
      piece.style.top = originY + "px";
      document.body.appendChild(piece);

      var angle = Math.random() * Math.PI * 2;
      var distance = 80 + Math.random() * 140;
      var dx = Math.cos(angle) * distance;
      var dy = Math.sin(angle) * distance - 40;
      var rotate = Math.random() * 480 - 240;

      piece.animate(
        [
          { transform: "translate(0, 0) rotate(0deg)", opacity: 1 },
          {
            transform:
              "translate(" + dx + "px, " + dy + "px) rotate(" + rotate + "deg)",
            opacity: 0,
          },
        ],
        {
          duration: 900 + Math.random() * 400,
          easing: "cubic-bezier(0.2, 0.7, 0.4, 1)",
        },
      ).onfinish = function () {
        this.effect.target.remove();
      };
    }
  }
  var form = document.getElementById("contact-form");
  var note = document.getElementById("form-note");
  var submitBtn = document.getElementById("submit-btn");

  if (form && note) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var fields = form.querySelectorAll("[required]");
      var allValid = true;
      fields.forEach(function (field) {
        var valid = field.checkValidity();
        field.classList.toggle("field-error", !valid);
        if (!valid) allValid = false;
      });

      if (!allValid) {
        note.textContent = "Please fill in every field before sending.";
        note.style.color = "#C1440E";
        return;
      }

      note.textContent = "Thanks — we'll get back to you shortly.";
      note.style.color = "#24402F";

      if (submitBtn) {
        submitBtn.classList.add("is-sent");
        burstConfetti(submitBtn);
        setTimeout(function () {
          submitBtn.classList.remove("is-sent");
        }, 1800);
      }

      form.reset();
    });

    form.querySelectorAll("[required]").forEach(function (field) {
      field.addEventListener("input", function () {
        if (field.checkValidity()) field.classList.remove("field-error");
      });
    });
  }
});
