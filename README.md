# Soma Cafe

A social platform for posts, conversations, live streams and live chat. The hosted service has been retired. This repository holds the cleaned source of both halves, with no user data and no credentials.

| Folder | What it is | Stack |
| --- | --- | --- |
| [`backend/`](backend) | API: about 140 REST endpoints, two Socket.io gateways, media processing | NestJS 8, TypeORM, MySQL/MariaDB, RethinkDB (messaging), Socket.io |
| [`frontend/`](frontend) | Web client: feed, profiles, messaging, search, notifications, live | Next.js 12, React 17, Tailwind, react-query, next-auth |

Each folder has its own README with details, configuration and known issues.

## Runs offline

Both apps run on one machine with no internet connection. All packages install from npm, and every asset the web client needs is served locally: the TinyMCE editor, the Montserrat font and the Twemoji images.

| Service | Needed for | Without it |
| --- | --- | --- |
| MySQL 5.7+ or MariaDB 10.x | Everything | Required |
| RethinkDB | Direct messages | The API starts anyway; messaging routes answer `503` |
| SMTP server | Real email | Mail (password reset, invites) is written as `.eml` files to `backend/mail-outbox/` |
| ffmpeg and ffprobe on `PATH` | Video thumbnails | The thumbnail endpoint answers `500`; text and image posts work |
| WebRTC media server | Live video | Go-live entry points are hidden in the web client |

## Quick start

Requires Node.js 18.17+ and npm. `start:dev` uses POSIX shell syntax.

```bash
# 1. Database: create the one named in backend/.env (default soma_api_v2)
mariadb -uroot -p -e "CREATE DATABASE soma_api_v2"

# 2. API on http://localhost:3066 (Swagger at /api)
cd backend
npm install
cp env.sample .env              # local placeholder values; change the secrets
npm run start:dev               # development mode builds the schema from the entities

# 3. Web client on http://localhost:3000
cd ../frontend
npm install                     # also copies TinyMCE and Twemoji into public/
cp env.sample .env.local
# set both *_API_COMMON_TOKEN keys to base64 of API_AUTH_LOGIN:API_AUTH_PASSWORD
node -e "console.log(Buffer.from('change-me:change-me').toString('base64'))"
npm run dev
```

Open `http://localhost:3000`, register an account and sign in. Password reset links appear in `backend/mail-outbox/`.

## Removed integrations

The hosted service called several outside services. They have been taken out, so nothing reaches the network at runtime:

| Removed | Replaced by |
| --- | --- |
| Firebase web push (FCM), Google Analytics | Nothing. In-app notifications still work. |
| Google reCAPTCHA on the contact form | Nothing |
| Tenor and Giphy GIF search | Nothing. Image and video uploads remain. |
| Tiny Cloud editor and its premium mentions plugin | Self-hosted TinyMCE 6 (MIT) with an `@` autocompleter backed by the people-search API |
| Google Fonts | `@fontsource/montserrat` |
| Commercial emoji image set, jsDelivr emoji catalogue | Twemoji SVGs, and the catalogue bundled in `backend/emojis.json` |
| microlink, X, Facebook and TikTok link-preview APIs | Generic Open Graph scraping of the linked page |
| Twitch, YouTube and Rumble multistreaming, PayPal, social share buttons, Supabase | Nothing |
| `ffmpeg-static` / `ffprobe-static` binary downloads | System ffmpeg (`FFMPEG_PATH`, `FFPROBE_PATH`) |

## License

MIT. See [LICENSE](LICENSE).

Third-party assets installed from npm keep their own licenses:

| Asset | License |
| --- | --- |
| Emoji graphics: [Twemoji](https://github.com/jdecked/twemoji), © Twitter, Inc. and other contributors, via `@twemoji/svg` | CC-BY 4.0 (package code MIT) |
| [TinyMCE 6](https://github.com/tinymce/tinymce) | MIT |
| Montserrat font via `@fontsource/montserrat` | SIL Open Font License 1.1 |
