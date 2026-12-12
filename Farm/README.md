# Farm 2

A single-page video player that plays one video, `farm2.mp4`, full screen. The video loops, and it plays while the microphone hears sound and pauses when it goes quiet.

## Use

1. Put your video in this folder and name it `farm2.mp4`
   (or change the `src` in `index.html`).
2. Open `index.html` in a browser, or serve the folder:

   ```
   python3 -m http.server
   ```

   then visit http://localhost:8000.

Tap **Start** once and allow the microphone (browsers require a tap). After that
the video follows the sound. The microphone only works over https (GitHub Pages
is fine) or on localhost.

The gear button (top right) opens settings: a live level meter, **Sensitivity**,
and how long the video keeps playing after sound stops. These are remembered on
the device. No audio is recorded or sent anywhere.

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
