# playpicknow-site

The public website for PickNow, served at the root of playpicknow.com.

| Path | What it is |
|---|---|
| `index.html` | Landing page. One file, no build step. |
| `join/index.html` | Friend invite page (`/join?ref=CODE`). Opens the app if it is installed. |
| `apple-app-site-association`, `.well-known/` | Lets invite links open the iPhone app. Must be served as `application/json`, with no redirect. |
| `img/` | Phone screenshots shown on the landing page. |

## When the app is live in a store

Open `index.html`, find `IOS_URL` and `ANDROID_URL` near the bottom, and paste the store links in. Each button changes from "Coming soon to" to "Download for" by itself. Do the same for `APP_STORE_URL` in `join/index.html`.

## Preview on your Mac

```bash
python3 -m http.server 4173 --directory .
```

Then open http://localhost:4173.

## Not here yet

Terms, privacy and support pages. Apple needs a privacy policy link before the app can be listed.
