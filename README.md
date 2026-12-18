# IELTS Quest

A playful, browser-based IELTS General Training practice platform built with React and Vite. No user-provided images, illustrations, or design assets are required.

## What's included

- Dashboard with XP, milestone progress, skill cards and daily quest preview
- Learning path for Band 5.0, 5.5, 6.0, 6.5 and 7.0 milestones
- Listening, Reading, Writing and Speaking practice zones
- Strategy lessons and short practice activities
- Vocabulary flashcards
- Mini checkpoint tests
- Achievement badges and progress report
- Local browser storage for progress

## Important learning note

IELTS Quest is an independent learning companion, not an official IELTS product. XP, lesson completion and milestones are gamification features; they are not IELTS band scores or official score predictions. Official band estimates require assessment against IELTS criteria and appropriately designed test tasks.

The first version uses sample practice content. Expand and quality-check the question bank before presenting it as a complete preparation course. Listening and Speaking activities are currently guided text-based practice; they are not yet full audio tests or automatic speech assessments.

## Requirements

- Node.js 18 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build

```bash
npm run build
```

## Deploy to GitHub Pages

1. Create a GitHub repository named `ielts-quest` (or change the Vite `base` setting if you choose another repository name).
2. Upload the contents of this project to the repository.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **GitHub Actions**.
5. Add the workflow below as `.github/workflows/deploy.yml`.
6. Push to the `main` branch. GitHub Actions will build and publish the site.

```yaml
name: Deploy IELTS Quest
on:
  push:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: pages
  cancel-in-progress: true
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm install
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

If the repository name is different from `ielts-quest`, edit `base: "/ielts-quest/"` in `vite.config.js` to match the repository name, including the leading and trailing slash.

## Progress storage

The prototype stores progress in the current browser using `localStorage`. It is not a user account system and does not sync across browsers or devices. Clearing browser storage will reset progress.

## Suggested next build steps

1. Expand the General Training question bank and add reviewed answer explanations.
2. Add real, licensed listening audio and audio-player controls.
3. Add timed Reading and Listening test sections.
4. Add Writing task editor, word counter and criterion-based feedback.
5. Add Speaking recording and a structured self-assessment rubric.
6. Add optional backend authentication and cloud progress sync if public accounts are needed.
