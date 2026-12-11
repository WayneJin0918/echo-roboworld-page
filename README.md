# Echo-RoboWorld project page

Static project page for Echo-RoboWorld, with demo clips and native benchmark charts.

- [Project website](https://waynejin0918.github.io/echo-roboworld-page/)
- [Inference code](https://github.com/WayneJin0918/Echo-RoboWorld)
- [Model weights](https://huggingface.co/Wayne-King/Echo-RoboWorld-Base) (access restricted)

Local preview from the website repository root:

```bash
python3 -m http.server 8765 --bind localhost
```

The demo cards in `index.html` work without a server. When updating them, keep `assets/videos/demos.json` and the corresponding MP4 and WebP files in sync.

GitHub Pages publishes the repository root on `main`.
