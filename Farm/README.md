# Farm 2

A single-page video player that plays one video, `farm2.mp4`, full screen.

## Use

1. Put your video in this folder and name it `farm2.mp4`
   (or change the `src` in `index.html`).
2. Open `index.html` in a browser, or serve the folder:

   ```
   python3 -m http.server
   ```

   then visit http://localhost:8000.

Browsers often block autoplay with sound, so if the video doesn't start on its
own, a **Play** button appears. Tap it once.

## Publish on GitHub Pages

1. Create a repository and upload `index.html`, `README.md` and `farm2.mp4`.
2. In the repository, go to **Settings → Pages**, choose the `main` branch and
   the root folder, and save.
3. Your page will be at `https://<username>.github.io/<repository>/`.

GitHub rejects files over 100 MB (25 MB if you upload through the website).
For larger videos, compress the file first, for example:

```
ffmpeg -i farm2.mp4 -vcodec libx264 -crf 28 -preset slow -acodec aac farm2-small.mp4
```
