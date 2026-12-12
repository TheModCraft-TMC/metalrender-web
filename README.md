# MetalRender website

## Local development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## GitHub Pages

In the GitHub repository, open **Settings → Pages** and choose **GitHub Actions** under **Source**. The **Deploy GitHub Pages** workflow publishes pushes to `main` and can also be run manually from the **Actions** tab. It reads the site's base path from GitHub Pages, so the same workflow works for repository subpaths and root domains.

For a local static export, run `npm run build`. The files are generated in `out/`. Serve that directory with a static web server, for example `python3 -m http.server 3000 --directory out`. To simulate a repository deployment, build with `NEXT_PUBLIC_BASE_PATH=/metalrender-web npm run build` and serve the export under `/metalrender-web/`.
