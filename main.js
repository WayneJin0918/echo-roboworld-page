(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const heroVideo = document.querySelector(".hero__video");
  if (heroVideo && !reducedMotion) heroVideo.play().catch(() => {});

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

  document.querySelectorAll(".demo-group").forEach((group) => {
    const clips = Array.from(group.querySelectorAll(".demo"));
    const selector = document.createElement("div");
    selector.className = "demo-selector";
    selector.setAttribute("role", "group");
    selector.setAttribute("aria-labelledby", group.getAttribute("aria-labelledby"));
    group.querySelector(".demo-group__bar").append(selector);

    clips.forEach((clip, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = clip.querySelector("figcaption").textContent.trim();
      button.setAttribute("aria-pressed", String(index === 0));
      clip.hidden = index !== 0;
      button.addEventListener("click", () => {
        clips.forEach((item, i) => {
          item.hidden = i !== index;
          selector.children[i].setAttribute("aria-pressed", String(i === index));
          if (item.hidden) item.querySelector("video").pause();
        });
        if (!reducedMotion) clip.querySelector("video").play().catch(() => {});
      });
      selector.append(button);
    });
    group.classList.add("demo-group--interactive");
  });

  const stages = document.querySelectorAll("[data-demo-stage]");
  stages.forEach((stage) => {
    const video = stage.querySelector("video");
    const playBtn = stage.querySelector(".demo__play");
    if (!video || !playBtn) return;

    video.controls = false;
    playBtn.hidden = false;

    stage.addEventListener("click", () => {
      if (video.controls) return;
      video.controls = true;
      playBtn.hidden = true;
      video.focus();
      video.play().catch(() => {});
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
