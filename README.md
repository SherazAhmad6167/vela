# Vela

Landing site for **Vela**, an AI-powered training platform: turn the knowledge already inside your business into
avatar-led lessons, quizzes and an AI learning assistant, in your own brand.

Live: https://velaie.web.app

## Built with

- [Astro](https://astro.build) 7 and [Tailwind CSS](https://tailwindcss.com) 4
- Plain TypeScript for the interactive parts: the presenter carousel, the Vee guide mascot, scroll reveals and the
  back-to-top button
- Presenter videos from [Pexels](https://www.pexels.com) (free to use)
- Hosted on Firebase Hosting

## Run it locally

```sh
npm install
npm run dev
```

The site opens at http://localhost:4321.

## Commands

| Command           | What it does                                   |
| :---------------- | :--------------------------------------------- |
| `npm run dev`     | Start the local dev server                     |
| `npm run build`   | Build the production site into `dist/`         |
| `npm run preview` | Preview the production build locally           |
| `npm run deploy`  | Build and deploy to Firebase Hosting (velaie)  |

## Project layout

```text
public/            static files: favicon, presenter videos and posters
src/components/    one Astro component per page section, plus Vee and BackToTop
src/data/          content used by the sections
src/layouts/       the page shell
src/pages/         index.astro puts the sections together
src/styles/        global styles and Tailwind theme
```
