# playpicknow-site

The public website for PickNow, served at the root of playpicknow.com.

| Path | What it is |
|---|---|
| `index.html` | Landing page. One file, no build step. |
| `join/index.html` | Friend invite page (`/join?ref=CODE`). Opens the app if it is installed. |
| `apple-app-site-association`, `.well-known/` | Lets invite links open the iPhone app. Must be served as `application/json`, with no redirect. |
| `support/`, `terms-and-conditions/`, `privacy-policy/` | Drafts. The app links to the last two by these exact paths. |
| `badges/` | Official store badges, from Apple's and Google's own badge servers. Do not recolour, redraw or stretch them. |
| `zones.js` | Short time zone names worldwide, copied from the app, so show times read "3:00 AM JST". |
| `page.css` | Styles shared by those three pages. |

## Before this site is published

The site stays unpublished until the app is live in the App Store.

1. In `index.html`, near the bottom, replace `IOS_URL` with PickNow's real App Store link. The value there now is a placeholder that goes nowhere.
2. Do the same for `APP_STORE_URL` in `join/index.html`.
3. The support, terms and privacy pages are drafts. Settle the items marked in gold, have a lawyer read terms and privacy, then remove the "Draft" notice from each.
4. Set `WAITLIST_URL` in `index.html` once the Android waitlist is switched on. While it is empty the popup collects nothing.

When there is a Google Play listing, paste it into `ANDROID_URL`; the Android button then becomes a gold download button and the popup is no longer used.

## Preview on your Mac

```bash
python3 -m http.server 4173 --directory .
```

Then open http://localhost:4173.

## Measurement

`track.js` records page views, store button taps and launch-alert sign-ups into the app's `analytics_events` table. It is switched off until `API_URL` and `API_KEY` at the top of that file are filled in (the Supabase project address and its public key), and it needs the app's `analytics_events` migration to be live. It sets no cookies and never sends the phone number typed into the launch-alert box.
