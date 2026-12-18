# IELTS Quest

A playful, browser-based IELTS General Training practice platform built with React and Vite. No user-provided images, illustrations, or design assets are required.

## What's included

- Dashboard with XP, milestone progress, skill cards and daily quest preview
- Reading-first learning path with five worlds and 20 chapter placeholders from Band 5.0 to 7.0
- Reading practice zone is available; Listening, Writing and Speaking are visibly marked Coming Soon and disabled
- Band 5.0 Reading foundation lessons with strategy explanations and short English practice activities
- Vocabulary flashcards
- Mini checkpoint tests
- Achievement badges and progress report
- Local browser storage for progress

## Important learning note

IELTS Quest is an independent learning companion, not an official IELTS product. XP, lesson completion and milestones are gamification features; they are not IELTS band scores or official score predictions. Official band estimates require assessment against IELTS criteria and appropriately designed test tasks.

The current release is a Reading-first foundation. The Band 5.0 world contains four playable foundation lessons; the remaining 16 chapters are roadmap placeholders and are locked until their learning content is developed. Listening, Writing and Speaking are shown as Coming Soon and cannot be opened. The question bank is sample practice content and must be expanded and quality-checked before this is presented as a complete IELTS preparation course.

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

This repository is configured for `mahmudww/IELTS-Quest` and GitHub Pages. Keep `base: "/IELTS-Quest/"` in `vite.config.js` unchanged.

1. Replace the repository files with this project version and push the changes to the `main` branch.
2. In GitHub, open **Settings → Pages** and confirm the source is **GitHub Actions**.
3. The existing workflow in `.github/workflows/deploy.yml` will build and deploy the site after the push.

## Progress storage

The prototype stores progress in the current browser using `localStorage`. It is not a user account system and does not sync across browsers or devices. Clearing browser storage will reset progress.

## Suggested next build steps

1. Expand the General Training question bank and add reviewed answer explanations.
2. Add real, licensed listening audio and audio-player controls.
3. Add timed Reading and Listening test sections.
4. Add Writing task editor, word counter and criterion-based feedback.
5. Add Speaking recording and a structured self-assessment rubric.
6. Add optional backend authentication and cloud progress sync if public accounts are needed.
