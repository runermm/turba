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
