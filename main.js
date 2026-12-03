(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // 1. Scroll reveal
  const revealNodes = document.querySelectorAll(".reveal");
  if (!revealNodes.length || !("IntersectionObserver" in window) || reducedMotion) {
    revealNodes.forEach((node) => node.classList.add("is-in"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          revealObserver.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.1 }
    );
    revealNodes.forEach((node) => revealObserver.observe(node));
  }

  // 2. Demo video interactions: featured in-view autoplay, hover preview, click for native controls
  const stages = document.querySelectorAll("[data-demo-stage]");
  const activateDemo = (figure, video) => {
    if (figure.classList.contains("is-active")) return;
    figure.classList.add("is-active");
    figure.classList.remove("is-previewing");
    video.controls = true;
    video.play().catch(() => {});
  };

  stages.forEach((stage) => {
    const figure = stage.closest(".demo");
    const video = stage.querySelector("video");
    const playBtn = stage.querySelector(".demo__play");
    if (!figure || !video) return;

    if (playBtn) {
      playBtn.addEventListener("click", (event) => {
        event.stopPropagation();
        activateDemo(figure, video);
        video.focus();
      });
    }

    stage.addEventListener("click", () => {
      if (!figure.classList.contains("is-active")) {
        activateDemo(figure, video);
      }
    });

    if (finePointer && !reducedMotion && video.dataset.autoplay !== "true") {
      stage.addEventListener("mouseenter", () => {
        if (figure.classList.contains("is-active")) return;
        figure.classList.add("is-previewing");
        video.play().catch(() => {});
      });

      stage.addEventListener("mouseleave", () => {
        if (figure.classList.contains("is-active")) return;
        figure.classList.remove("is-previewing");
        video.pause();
      });
    }
  });

  // Featured clip: autoplay muted while in viewport (unless reduced motion)
  const autoplayVideos = document.querySelectorAll('video[data-autoplay="true"]');
  if (autoplayVideos.length && !reducedMotion && "IntersectionObserver" in window) {
    const playObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          const figure = video.closest(".demo");
          if (!figure || figure.classList.contains("is-active")) return;
          if (entry.isIntersecting) {
            video.play().then(() => figure.classList.add("is-playing")).catch(() => {});
          } else {
            video.pause();
            figure.classList.remove("is-playing");
          }
        });
      },
      { threshold: 0.25 }
    );
    autoplayVideos.forEach((video) => playObserver.observe(video));
  }

  // 3. Active section nav highlight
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
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 }
    );
    sectionMap.forEach(({ target }) => navObserver.observe(target));
  }

  // 4. Copy BibTeX button
  const copyBtn = document.querySelector("[data-copy-cite]");
  const bibtexEl = document.getElementById("bibtex-code");
  if (copyBtn && bibtexEl && navigator.clipboard) {
    copyBtn.addEventListener("click", () => {
      navigator.clipboard.writeText(bibtexEl.textContent.trim()).then(() => {
        const original = copyBtn.textContent;
        copyBtn.textContent = "Copied";
        window.setTimeout(() => {
          copyBtn.textContent = original;
        }, 1600);
      }).catch(() => {});
    });
  }
})();
