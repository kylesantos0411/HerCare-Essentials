# HerCare Essentials

HerCare Essentials is the simplified edition of the app: a calm care board for daily routines, shift life, hydration, meals, notes, and short focus sessions.

![HerCare logo](design/logo/HerCare.png)

## Core Features

- Shift planning for upcoming duty schedules
- Daily wellness tracking for water, sleep, mood, and meals
- Smart insight cards based on recent wellness signals
- Quick Focus with practical Pomodoro presets: `2m`, `5m`, `10m`, `25m`
- Android study alerts with sound, vibration, and local notifications
- Night-shift friendly dark mode styling

## Main Screens

- `Home`: shift planning, today overview, wellness snapshot, smart insight, and quick focus
- `Wellness`: hydration, mood, and sleep support
- `Meals`: meal logging for workdays and recovery days
- `Notes`: simple notes and care reminders
- `Study`: flexible Pomodoro timer with short preset sessions

## Tech Stack

- React 19
- TypeScript
- Vite
- Capacitor Android
- Firebase Auth + Firestore
- Capacitor Local Notifications and Push Notifications

## Local Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Add environment variables

Create a local `.env` file from [`.env.example`](.env.example) and fill in your Firebase web config:

```env
VITE_FIREBASE_API_KEY=your-firebase-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project-id.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your-messaging-sender-id
VITE_FIREBASE_APP_ID=your-app-id
```

### 3. Run the app locally

```bash
npm run dev
```

### 4. Build production web assets

```bash
npm run build
```

### 5. Build the Android debug APK

```bash
npm run apk:debug
```

The shareable APK is generated at:

`android/app/build/outputs/apk/debug/HerCare-Essentials-v1.0.1.apk`

### 6. Build the signed Android release APK

```bash
npm run apk:release
```

The shareable APK is generated at:

`android/app/build/outputs/apk/release/HerCare-Essentials-v1.0.1-release.apk`

### 7. Build the signed Android App Bundle

```bash
npm run aab:release
```

The Play Store bundle is generated at:

`android/app/build/outputs/bundle/release/HerCare-Essentials-v1.0.1-release.aab`

## Firebase Notes

- The app expects Firebase web config values in `.env`
- [firebase.rules](firebase.rules) contains the Firestore rules used by the app
- `android/app/google-services.json` is intentionally not committed and should stay local

## Useful Scripts

- `npm run dev` - start the Essentials app in development
- `npm run build` - build the Essentials web app
- `npm run apk:debug` - build the Essentials debug APK
- `npm run apk:release` - build the Essentials signed release APK
- `npm run aab:release` - build the Essentials signed release App Bundle
- `npm run push:deploy` - deploy Firebase functions only
- `npm run lint` - run ESLint

## Project Structure

```text
src/
  components/    Reusable UI pieces
  hooks/         Local state helpers
  pages/         App screens
  utils/         Domain logic for wellness, study timer, notifications, and local app flows
android/         Capacitor Android project
functions/       Firebase Cloud Functions
design/          Logo and supporting design assets
```

## Current Highlights

- Production-style Essentials interface with a stronger dark mode
- Flexible Pomodoro presets that fit quick real-life study windows
- Home flow ordered as:
  `Shift Planning -> Today's Wellness -> Smart Insight -> Quick Focus`

## Status

This repository is the active codebase for HerCare Essentials and defaults to the Essentials app variant for development, builds, and Android packaging.
