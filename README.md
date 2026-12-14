# MARS Evergreen

Two apps in one repository:

| Folder | What it is | Stack |
| --- | --- | --- |
| [`website/`](website/) | The public trade catalogue and enquiry site | Next.js 16, Tailwind |
| [`dashboard/`](dashboard/) | Staff dashboard: enquiries, contact messages, products, overview stats | Laravel 13, MySQL |

They share nothing at build time. The website talks to the dashboard only over
its HTTP API, using one shared key, and it still runs on its own when the
dashboard is not configured.

```
browser ──► website /api/enquiries ─┐
                    /api/messages  ─┼─ X-Api-Key ─►  dashboard /api/*  ─► MySQL
website pages ─ GET /api/catalogue ─┘
dashboard Publish ─ POST /api/revalidate ─► website (X-Api-Key)
```

- **Enquiries.** These are recorded when a buyer sends by WhatsApp or email, copies, downloads the CSV or prints. Each browser enquiry has one id, so sending it again updates the same record. Sending it again never resets the status staff have set.
- **Contact messages.** These are recorded when the contact form is sent.
- **Catalogue (live).** Staff edit products and common names in the dashboard and press **Publish to website**. Publishing saves a snapshot of the catalogue, which the dashboard's API serves, and tells the website to refresh. The next page load shows the change; no rebuild is needed. Edits stay private until someone publishes. The website also re-checks every hour, in case a refresh call is missed. If the dashboard is unreachable, the site keeps the last catalogue it had, or falls back to `data/plants.raw.json`.
- **Categories.** The 13 categories are fixed, because the site's pages are built around them; only their descriptions are editable.

## Dashboard

Needs PHP 8.3 or later, Composer, Node 20 or later, and MySQL or MariaDB (XAMPP works).

```sh
cd dashboard
composer install
cp .env.example .env            # set DB_* for your MySQL server (XAMPP: root, no password)
php artisan key:generate
php artisan migrate --seed      # creates the tables and loads the 13 categories, 593 products and common names
npm install && npm run build
php artisan serve               # http://127.0.0.1:8000
```

**XAMPP without the command line:** you can skip `migrate --seed`.
1. Start MySQL in the XAMPP control panel.
2. Open phpMyAdmin, go to **Import**, choose `dashboard/database/sql/mars.sql` and press **Go**.

The file creates the `mars` database with every table and the full catalogue, and Laravel treats its migrations as already run. Regenerate it after schema changes with `php artisan db:export-sql`. Add `--all-data` to include enquiries and messages; staff accounts are left out unless you pass `--with-users`.

To reload the catalogue from the website's original list, run `php artisan catalogue:import --fresh`.

**Logins.** Declare accounts in `dashboard/.env` as numbered slots (1 to 20):

```sh
DASHBOARD_USER_1_NAME="Site Admin"
DASHBOARD_USER_1_EMAIL=admin@example.com
DASHBOARD_USER_1_PASSWORD="at-least-10-characters"
DASHBOARD_USER_1_ROLE=admin   # admin or staff
```

Then run `php artisan users:sync`, which `migrate --seed` also runs. It creates missing accounts. For an account that already exists with the same email, it applies the name, role and password from `.env` and reactivates it. Accounts not in `.env` are left alone, so changing a password in `.env` and syncing again resets it.

With no accounts in `.env`, open `/setup` once to create the first admin. Admins can also add staff under **Team**, or from the command line: `php artisan user:create email@example.com "Name" --admin`.

Set these in `dashboard/.env`:

| Key | Purpose |
| --- | --- |
| `WEBSITE_API_KEY` | Shared secret the website sends. Generate one with `php -r "echo bin2hex(random_bytes(32));"`. The API answers 503 while it is empty. |
| `WEBSITE_URL` | Where the website is served, e.g. `https://marsevergreen.ae`. **Publish** calls `WEBSITE_URL/api/revalidate`, so changes show straight away. If it is empty, the site picks up a publish on its hourly check. |

**API.** The dashboard has a staff REST API under `/api/v1`: products, categories, common names, enquiries, messages, stats and publishing. Staff sign in with their dashboard account and get a bearer token. Every endpoint, with `curl` examples, is in [dashboard/docs/API.md](dashboard/docs/API.md).

**Tests.** `php artisan test` runs on in-memory SQLite (needs the `pdo_sqlite` extension). To run the same suite on MySQL, point it at a separate database, never `mars`:
`DB_CONNECTION=mysql DB_DATABASE=mars_testing DB_USERNAME=root DB_PASSWORD= php artisan test`.

## Website

```sh
cd website
npm install
cp .env.example .env.local      # optional, see below
npm run dev                     # http://localhost:3000
```

| Key | Purpose |
| --- | --- |
| `DASHBOARD_URL` | Where the dashboard is served |
| `DASHBOARD_API_KEY` | Same value as the dashboard's `WEBSITE_API_KEY` |

If either key is empty, the site uses `data/plants.raw.json` and records
nothing. If both are set, pages read the published catalogue from the
dashboard at runtime. `src/lib/catalogue/server.ts` loads it, and client
components read it through `useCatalogue()`.
`npm run build:data` regenerates the built-in fallback from the raw file.

Checks: `npm run typecheck`, `npm run lint`, `npm run test`, `npm run test:e2e`.

## Hosting

- **Website.** Deploy it on Vercel with the project's **Root Directory** set to `website`, and add the two `DASHBOARD_*` variables. Then set the dashboard's `WEBSITE_URL` to the site's address.
- **Dashboard.** It needs a PHP host with MySQL, for example Laravel Forge, Ploi or a VPS; Vercel does not run it. Serve it over HTTPS, and use the same `WEBSITE_API_KEY` on both sides.
