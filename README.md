<div align="center">

# Echo-RoboWorld · Project Page

**Action-Conditioned Video World Model as a Generalist Robotic Data Platform**

[![arXiv](https://img.shields.io/badge/arXiv-2612.18985-b31b1b?style=for-the-badge&logo=arxiv&logoColor=white)](https://arxiv.org/abs/2612.18985)
[![Live Website](https://img.shields.io/badge/Live-Project%20Page-da291c?style=for-the-badge&logo=googlechrome&logoColor=white)](https://waynejin0918.github.io/echo-roboworld-page/)
[![GitHub Code](https://img.shields.io/badge/GitHub-Inference%20Code-0f172a?style=for-the-badge&logo=github&logoColor=white)](https://github.com/WayneJin0918/Echo-RoboWorld)
[![HuggingFace](https://img.shields.io/badge/HuggingFace-Model%20Weights-ffb000?style=for-the-badge&logo=huggingface&logoColor=black)](https://huggingface.co/Wayne-King/Echo-RoboWorld-Base)
[![ERWBench](https://img.shields.io/badge/HuggingFace-ERWBench-ffb000?style=for-the-badge&logo=huggingface&logoColor=black)](https://huggingface.co/datasets/Wayne-King/ERWBench)

<img src="assets/web/overview.webp" alt="Echo-RoboWorld platform overview" width="880">

</div>

---

Static GitHub Pages source for the **Echo-RoboWorld** project website, featuring:

- **Opening showcase & compact demo grids** for real-robot head-camera rollouts (`AgiBot`, `RoboCOIN`, `Galaxea`) and `5.3 s` human egocentric futures (`Ego4D`).
- **Click-to-zoom platform figures** (`overview.webp`, `control.webp`, `platform.webp`, `gallery.webp`).
- **Native SVG result visualizations** for matched AgiBot fidelity, Mixture-H pretraining scaling (`10k → 982k`), RoboTwin head-substitution SFT (`+52` clean Elo at 20% H), WorldArena Track-1, and ERWBench.

## Local Preview

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8765`.

## Repository Layout

- `index.html`, `style.css`, `main.js` — zero-build static site served directly from `main` via GitHub Pages.
- `assets/videos/` & `assets/posters/` — demo MP4s, WebP posters, and `demos.json` manifest.
- `assets/web/` — WebP exports of paper figures (`overview.webp`, `control.webp`, `platform.webp`, `gallery.webp`).
- `assets/logos/` — Joy Future Academy (JD) and HKU-MMLab marks.
