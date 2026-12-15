# Soma Cafe Web

**Web client for Soma Cafe, a social platform for posts, conversations, live streams and live chat.**

> [!NOTE]
> The hosted Soma Cafe service has been retired. This folder is the cleaned source of its web client: it ships with **no user data and no credentials**. Every key is supplied through environment variables, and the mock data under `src/mockup/` is generated. It runs fully offline: the editor, fonts and emoji images are served from `public/`, and the only server it calls is the API.

The API it talks to lives in [`../backend`](../backend).

## Features

| Area | Screens |
| --- | --- |
| Accounts | Register, login, password reset, profile, followers/following, likes, media, replies |
| Posts | Home feed with new-post polling, post detail, quotes, polls, images, video with thumbnails, link previews, `@` mentions, custom emoji |
| Discovery | Explore, trends, who-to-follow, search (top, latest, people, images, video) |
| Messaging | Room list, one-to-one chat, room info and settings (needs RethinkDB on the API) |
| Notifications | Notification list and per-type settings |
| Live | Start streaming, stream home, live chat. Shown only when `NEXT_PUBLIC_STREAM_API_URL` points at a self-hosted WebRTC media server. |
| Settings | Blocked and muted users, notifications, privacy, emoji, appearance, bug reports |
| Static pages | About, help center, pricing, policies |

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 12 (pages router), React 17, TypeScript 4 |
| Styling | Tailwind CSS 3, Sass modules, Montserrat from `@fontsource/montserrat` |
| Data | react-query 3 over an axios client (`src/service/api.ts`) |
| Auth | next-auth 4 credentials provider against the API's JWT access and refresh tokens |
| Real-time | socket.io-client 4 (`src/service/socket.ts`) |
| Forms | Formik and Yup |
| Editor | TinyMCE 6 (MIT), self-hosted from `public/tinymce`; mentions use its autocompleter and the API's people search |
| Emoji | Twemoji SVGs from `@twemoji/svg`, served from `public/emoji` |
| Components | Atomic design, documented in Storybook 6 |
| Quality | ESLint (Airbnb + Next), Prettier |

## Project structure

```
src/
├── pages/            Next.js routes (feed, profile, messaging, search, settings, streaming, help center…)
│   └── api/auth/     next-auth route: login, register, token refresh
├── components/
│   ├── atoms/        Buttons, inputs, typography
│   ├── molecules/    Posts, editor, messenger, navigation, notifications
│   ├── organisms/    Composite blocks and forms
│   ├── layout/       Page shells
│   └── screens/      One screen per page
├── query/            react-query hooks per feature (posts, messages, profile, search…)
├── service/          API client, socket client, streaming client
├── mockup/           Generated fake data for Storybook
├── utils/            Constants and helpers
└── styles/           Global CSS
public/               Static assets and PWA manifest; tinymce/ and emoji/ are copied in by npm install
scripts/              copy-static-assets.js (postinstall), component scaffolding
types/                Type augmentation for next-auth
```

## Getting started

Prerequisites: Node.js 18.17+ and npm, and a running API from [`../backend`](../backend).

```bash
cd frontend
npm install                # .npmrc sets legacy-peer-deps; postinstall copies TinyMCE and Twemoji into public/
cp env.sample .env.local
npm run dev                # http://localhost:3000
```

Set `NEXT_PUBLIC_API_COMMON_TOKEN` and `NEXT_API_COMMON_TOKEN` to base64 of the backend's `API_AUTH_LOGIN:API_AUTH_PASSWORD`. `env.sample` lists every key and shows how to compute it. `NEXT_PUBLIC_*` values are compiled into the bundle, so rebuild after changing them.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build and server (port 3000) |
| `npm run lint` / `npm run build-types` | ESLint / TypeScript check |
| `npm run storybook` | Component library on port 6006 |
| `npm run mkcp` | Scaffold a new component |

## Known issues

| Area | Issue |
| --- | --- |
| Tests | There are no automated tests |
| Live video | Needs a self-hosted WebRTC media server; without one the go-live entry points are hidden |
| Configuration | `next.config.js` carries keys Next.js 12 no longer accepts (`target`, `webpack5`, `pwa`…); it warns at startup |
| Dependencies | Next.js 12, React 17 and Storybook 6 are behind current releases |

## License

Released under the [MIT License](../LICENSE). Copyright (c) 2021-2026 tariqyasir.

Started from [ixartz/Next-js-Boilerplate](https://github.com/ixartz/Next-js-Boilerplate) (MIT); its notice is kept in [LICENSE](../LICENSE).

Emoji graphics are [Twemoji](https://github.com/jdecked/twemoji), © Twitter, Inc. and other contributors, licensed under CC-BY 4.0. TinyMCE is MIT; Montserrat is under the SIL Open Font License 1.1.
