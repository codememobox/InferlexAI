# InferlexAI Website

Static GitHub Pages landing page for `www.inferlexai.com`.

## Marketing Media

The website uses `.webp` poster/fallback images paired with muted, inline looping `.mp4` videos (with offscreen videos lazy-loaded via `preload="none"`):

- `assets/videos/hero.mp4` + `assets/images/hero-poster.webp`
- `assets/videos/localized-content.mp4` + `assets/images/localized-content.webp`
- `assets/videos/ad-copy.mp4` + `assets/images/ad-copy.webp`
- `assets/videos/social-content.mp4` + `assets/images/social-content.webp`
- `assets/videos/ai-persona-video.mp4` + `assets/images/ai-persona-video.webp`
- `assets/videos/performance-feedback.mp4` + `assets/images/performance-feedback.webp`

You can replace any of the `.mp4` files with AI-generated video renders at the same paths without changing the HTML.

## Publishing Notes

The project example on the site is anonymized and contains no customer name, commercial figures, market-size estimates, or roadmap dates. Preserve that restriction when adding future case-study content or media.

## Deployment

GitHub Pages should serve the repository root on the `main` branch. The `CNAME` file must contain only:

```text
www.inferlexai.com
```
