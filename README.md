# Swear Globe

A tiny Next.js app for Vercel where a fictional woman roasts you in different languages.

## Run locally

```bash
npm install
npm run dev
```

## Deploy on Vercel

1. Import this repo into Vercel.
2. Keep the default Next.js framework detection.
3. Deploy.

## Notes

- Voice playback uses the browser `speechSynthesis` API, so the exact voice depends on the device and browser.
- If a matching feminine voice is unavailable, the app falls back to any voice for that language.
