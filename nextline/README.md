# NEXTLINE — cinematic website demo

Демонстрационный сайт по мотивам референсного видео. Изолирован в каталоге `nextline/`; существующий проект в корне репозитория не изменён.

## Stack
- React + Vite
- GSAP + ScrollTrigger
- Lenis smooth scrolling
- Lucide icons

## Run
```bash
cd nextline
npm install
npm run dev
npm run build
```

Cloudflare Pages: root directory `nextline`, build command `npm run build`, output directory `dist`. Git-based Cloudflare deployment is currently unavailable due to a Cloudflare Pages Git integration error; the build workflow exports `nextline-dist` as a GitHub Actions artifact.

Форма заявки демонстрационная и не отправляет персональные данные.


## Cinematic rebuild
The demo now uses a pinned GSAP scene sequence with scroll-scrubbed image and typography transitions, powered by Lenis smooth scrolling.
