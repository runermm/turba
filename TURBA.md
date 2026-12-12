# Turba.no – prototype

Turba is a Norwegian social network for local communities, clubs and
associations, built on [Theta](https://github.com/osogdata/theta) (AGPL-3.0)
by Os & Data. This branch is a demo prototype. See `NOTICE` for licensing.

## What differs from Theta

| | Theta | Turba (prototype) |
|---|---|---|
| Name and mark | Theta, θ | Turba, a "t." mark (`next-app/public/favicon.png`, email headers) |
| Language | Danish default | Bokmål default: messages modules carry an `nb` side that overrides the Danish key by key (`withNorwegian` in `next-app/lib/i18n/core.ts`, same in `backend/src/lib/i18n.ts`). Keys without `nb` still show Danish. |
| Identity | MitID via Idura | BankID via Idura (`acr_values=urn:grn:authn:no:bankid`). The button is text only: BankID's logo belongs to BankID BankAxept. |
| Time zone | Europe/Copenhagen | Europe/Oslo |
| Ads | none | `components/ads/AdSlot.tsx`, house ads in `lib/ads.ts`: one in the feed's right column ("Annonse"), one sponsored card after every 4th post ("Sponset") |
| Legal pages | Os & Data's | Placeholders (`components/turba/PlaceholderPage.tsx`) until Turba's own exist |
| Seed data | Danish | Norwegian people, groups and places (`backend/tools/seed-local/data.ts`) |
| Profile posts | none: every post is in a group | Posts on your own profile, outside any group. Each account has a hidden profile group (`groups.profile_user_id`, drizzle/0205: trigger on `users` plus a backfill) whose only member is the owner. Following a person follows that group, so their posts reach the follower's home feed. `groupListed` keeps these groups out of every listing. UI: `components/turba/ProfileWall.tsx` |
| Friends | none: Følg only | Friend requests with approval, like Facebook (`friendships`, drizzle/0206). Accepting makes each a plain member of the other's profile group, so a friend's profile posts reach the home feed and friends may comment and react; unfriending, declining and blocking remove it. Nobody else can join a profile group (`PUT /groups/:ref/membership` refuses), and under a profile post a non-friend sees "Bare venner av … kan kommentere" with Legg til venn, never "Bli medlem". API: `PUT/DELETE /users/:id/friend`, `GET /users/:id/friendship`, `GET /users/:id/friends`, `GET /me/friend-requests`. UI: `components/turba/Friends.tsx` (profile buttons, Venner list, requests card on the feed and own profile) |
| Home feed order | Newest first (Siste innlegg, Siste kommentarer) | "For deg" is the default: a ranked feed, `score = closeness × feedback × engagement × freshness`, every weight in `forYouPageQuery` (backend/src/data/content.ts). Closeness: friends first, small groups above large, friends' friends (2nd and 3rd degree, via `turba_feed_sources()`, drizzle/0208) weighted down by distance. Feedback: the reader's own reactions and comments lift an author or group by at most +40 % / +25 %, so they never decide alone. Serendipity: three random public groups a day, one post each. "Nytt siden sist" on top (`GET /feed/summary`, unseen posts by kind), "Hvorfor ser jeg dette?" over each card, and "Du er à jour" when it ends (21 days of your own circle, 7 of the rest). The time orders stay in the menu; the choice is remembered. UI: `components/turba/ForYou.tsx` |

## Still Danish / follow-up

- Many deeper screens (settings, admin, group admin, messages, onboarding, user guide) still read in Danish.
- Geography: municipalities, postcodes and map boundaries are Denmark's (DAWA). Norway needs Kartverket's kommuner/postnummer.
- National ID: CPR handling should become fødselsnummer (`socialno` claim from Idura).
- URL paths are Danish (`/begivenheder`, `/indstillinger`).
- A real `nb` locale (cookie value, `users.locale`, the mobile app) instead of the overlay.
- Ads are static house ads; no ad server, targeting or consent flow.

## Running locally

Postgres 16+, Node 22, pnpm 10. As in Theta's README, plus:

- `pnpm db:migrate` fails on a fresh database (enum ADD VALUE inside one
  transaction); apply the migrations one per transaction instead.
- `backend/.env`: `CORS_ORIGINS=http://localhost:3000`, `FRONTEND_URL=http://localhost:3000`.
- `pnpm db:seed`, then log in as `ingrid@turba.test` / `turba-test-1234`.

## Demo server

On a fresh Ubuntu 24.04 VPS (4 vCPU / 8 GB is comfortable), after pointing
the domain's A record at it:

    git clone https://github.com/runermm/turba && cd turba
    sudo bash scripts/setup-demo.sh turba.no

It wraps Theta's `scripts/setup-dev-box.sh` (Postgres in Docker, systemd user
units, Caddy with HTTPS) and seeds the Norwegian demo data. `pnpm db:migrate`
now falls back to one migration per transaction on a fresh database (55P04).

Update later (as root, in the checkout you ran it from):

    git pull && bash scripts/setup-demo.sh turba.no

Restart only the web app:

    sudo -u turba XDG_RUNTIME_DIR=/run/user/$(id -u turba) systemctl --user restart theta-dev-nextjs

(`sudo -iu turba systemctl --user ...` fails with "Failed to connect to bus"
because XDG_RUNTIME_DIR is not set.) `next dev` runs behind Caddy, so the
domain must be listed in `allowedDevOrigins` in next-app/next.config.ts, or
the page never hydrates and login silently does nothing.


Production mode: `sudo bash scripts/demo-prod.sh` builds next-app and runs `next start` instead of `next dev` (a systemd drop-in, `theta-dev-nextjs.service.d/turba-prod.conf`). The backend and worker keep their dev settings, since Theta's production checks want database TLS and a key vault. `demo-prod.sh --dev` goes back. While it is on, setup-demo.sh rebuilds the web app on every update.
