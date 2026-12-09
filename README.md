# playpicknow-site

PickNow's public website, served by GitHub Pages at https://playpicknow.com.
Plain static HTML and one stylesheet: no build step, no JavaScript framework, no cookies, no analytics.

## Pages

| URL | File | What |
|---|---|---|
| `/` | `index.html` | Home, with the App Store badge placeholder |
| `/terms` | `terms.html` | Terms of Use (DRAFT, pending lawyer review) |
| `/privacy` | `privacy.html` | Privacy Policy (DRAFT, pending lawyer review) |
| `/rules` | `rules.html` | Official Contest Rules (DRAFT, pending lawyer review) |
| `/support` | `support.html` | Support and FAQ, contact help@playpicknow.com |
| `/join?ref=…` | `join.html` | Landing page for the app's referral links: get the app, or open it |
| `/group/<code>` | `404.html` | Group invite links open the app when it is installed; without the app, Pages serves `404.html`, which shows a "get the app" page for these paths |
| `/.well-known/apple-app-site-association` | same | Universal links for the iOS app |

GitHub Pages serves `terms.html` at `/terms` (no `.html` needed). These are the paths the app should link to.

Also: `CNAME` (custom domain `playpicknow.com`) and `.nojekyll` (publish files as they are, including the `.well-known` folder).

## Editing

Each page is a complete HTML file with the same header and footer. Shared styles are in `assets/style.css` (the app's navy gradient and gold). `assets/logo.png` is the app's `assets/splash-icon.png` wordmark.

Text that still needs input is marked `TODO-JP` (Joe supplies it) or `TODO-lawyer` and highlighted in gold on the page. Find them all with:

```sh
grep -rn "TODO-" --include='*.html' .
```

## Universal links (apple-app-site-association)

- App ID `2QFUX22B7C.com.pinairemedia.picknow` (Team ID from the Xcode project; bundle ID from the app's `app.json`).
- Only `/group/*` opens the app, because that is the only playpicknow.com path the app routes (`group/:inviteCode` in `App.tsx`). `/join` is not listed: the app has no route for it, so it stays a web page. Add it here once the app handles it.
- The app's `app.json` has `applinks:playpicknow.com` (the apex domain only, not `www`).

How GitHub Pages serves this file (checked 2026-12-09 on live GitHub Pages sites):
- The file has no extension, so Pages sends `Content-Type: application/octet-stream`. Pages can't set custom headers.
- Apple's CDN accepts that: `https://app-site-association.cdn-apple.com/a/v1/bitrequest.github.io` returns that site's octet-stream AASA, cached as JSON.
- No redirect as long as `playpicknow.com` (the apex) is the Pages custom domain, which `CNAME` sets. `www.playpicknow.com` would redirect to the apex, which is fine because the app only claims the apex.
- After Pages is live, check with:
  `curl -sI https://playpicknow.com/.well-known/apple-app-site-association` (expect 200, no `Location`), and
  `curl -s https://app-site-association.cdn-apple.com/a/v1/playpicknow.com` (Apple's cached copy; can take a day to refresh).
