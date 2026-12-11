# Dumaguete City Heritage Guide

A responsive visitor guide to Dumaguete City, Negros Oriental, built with Astro, Tailwind CSS v4, and GSAP.

## Live links

- GitHub: https://github.com/c20245727duay-lab/DUMAGUETE-FINAL-EXAM
- Vercel: https://dumaguete-final-exam.vercel.app

## Requirements

- Node.js 22.23.4 or newer
- npm

## Run locally

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
```

## Contact email setup

Copy `.env.example` to `.env`, then set:

- `RESEND_API_KEY` — API key from Resend
- `RESEND_FROM_EMAIL` — verified Resend sender address
- `CONTACT_TO_EMAIL` — destination address for contact submissions

Add the same variables in the Vercel project environment settings before deploying.

## Pages

- `/` — Home
- `/landmarks/` — Rizal Boulevard, Silliman Hall, Belfry Watchtower, and St. Catherine Cathedral
- `/festivals/` — Sandurot, Buglasan, Kabulakan, and Kasadyaan Festival & Pinaskuhan
- `/guide/` — Silliman heritage guide and visitor notes
- `/contact/` — Visitor contact form

## Features

- Light and dark themes with saved preference
- Reduced-motion support
- GSAP home and inner-page motion
- Scroll-triggered reveals and scroll progress indicator
- Responsive navigation and landmark cards
- Google Maps links for heritage landmarks
- Paper Cream, Ink Black, and Academic Maroon/Gold palette
