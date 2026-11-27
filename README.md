# expo-audio: web AudioPlaylist stays buffering after Next

Blank SDK 58 app, expo-audio 58.0.12. All code is in `App.tsx`.

1. `npm install && npx expo start --web`
2. Press **Play**. Wait 5 s so track 2 preloads.
3. Press **Next**.

Expected: `isLoaded: true`, `isBuffering: false` while track 2 plays.
Actual: `isLoaded: false`, `isBuffering: true` until the track ends.
