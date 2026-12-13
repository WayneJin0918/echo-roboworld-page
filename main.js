(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // 1. Hero opening showcase video + Play/Pause control
  const heroVideo = document.querySelector(".hero__video");
  const heroToggle = document.querySelector("[data-hero-toggle]");
  if (heroVideo) {
    const syncHeroToggle = () => {
      if (!heroToggle) return;
      const isPaused = heroVideo.paused;
      heroToggle.textContent = isPaused ? "Play" : "Pause";
      heroToggle.setAttribute("aria-label", isPaused ? "Play showcase video" : "Pause showcase video");
    };

    if (!reducedMotion) {
      heroVideo.play().then(syncHeroToggle).catch(syncHeroToggle);
    } else {
      syncHeroToggle();
    }

    if (heroToggle) {
      heroToggle.addEventListener("click", () => {
        if (heroVideo.paused) {
          heroVideo.play().then(syncHeroToggle).catch(syncHeroToggle);
        } else {
          heroVideo.pause();
          syncHeroToggle();
        }
      });
    }
    heroVideo.addEventListener("play", syncHeroToggle);
    heroVideo.addEventListener("pause", syncHeroToggle);
  }

  // 2. Compact demo cards: hover preview + click to play/controls
  document.querySelectorAll("[data-demo-stage]").forEach((stage) => {
    const video = stage.querySelector("video");
    const playBtn = stage.querySelector(".demo__play");
    if (!video || !playBtn) return;

    video.controls = false;
    playBtn.hidden = false;

    const activate = () => {
      if (video.controls) return;
      video.controls = true;
      playBtn.hidden = true;
      video.focus();
      video.play().catch(() => {});
    };

    stage.addEventListener("click", activate);
    playBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      activate();
    });

    if (finePointer && !reducedMotion) {
      stage.addEventListener("mouseenter", () => {
        if (!video.controls) video.play().catch(() => {});
      });
      stage.addEventListener("mouseleave", () => {
        if (!video.controls) video.pause();
      });
    }
  });

  // 4. Active section nav highlight
  const navLinks = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'));
  const sectionMap = navLinks
    .map((link) => {
      const target = document.querySelector(link.getAttribute("href"));
      return target ? { link, target } : null;
    })
    .filter(Boolean);

  if (sectionMap.length && "IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((l) => l.classList.remove("is-current"));
          const match = sectionMap.find((item) => item.target === entry.target);
          if (match) match.link.classList.add("is-current");
        });
      },
      { rootMargin: "-22% 0px -62% 0px", threshold: 0 }
    );
    sectionMap.forEach(({ target }) => navObserver.observe(target));
  }

  // 5. Copy BibTeX button
  const copyBtn = document.querySelector("[data-copy-cite]");
  const bibtexEl = document.getElementById("bibtex-code");
  if (copyBtn && bibtexEl && navigator.clipboard) {
    copyBtn.addEventListener("click", () => {
      navigator.clipboard.writeText(bibtexEl.textContent.trim()).then(() => {
        const original = copyBtn.textContent;
        copyBtn.textContent = "Copied";
        copyBtn.classList.add("is-copied");
        window.setTimeout(() => {
          copyBtn.textContent = original;
          copyBtn.classList.remove("is-copied");
        }, 1600);
      }).catch(() => {});
    });
  }

  // 6. Figure Lightbox modal
  const lightbox = document.getElementById("figure-lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.querySelector("[data-lightbox-close]");

  if (lightbox && lightboxImg && lightboxCaption && typeof lightbox.showModal === "function") {
    document.querySelectorAll("[data-lightbox-src]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const src = trigger.getAttribute("data-lightbox-src");
        const caption = trigger.getAttribute("data-lightbox-caption") || "";
        if (!src) return;
        lightboxImg.src = src;
        lightboxImg.alt = caption;
        lightboxCaption.textContent = caption;
        lightbox.showModal();
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener("click", () => lightbox.close());
    }

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) lightbox.close();
    });
  }
})();
