# weldatlas

WeldAtlas is a welding field guide: an alloy library, practical tips and beginner guides. It runs on Next.js and stores data in SQLite.

## What is free and what is paid

- Free for everyone: the alloy library and the Learn guides. No account needed.
- Paid membership: the Tips and tricks page (read tips and share your own). $9 per month or $79 per year.

Memberships use [Polar](https://polar.sh) for checkout, cards and billing. Polar also makes sure a canceled member keeps access until the end of the paid period.

## Run locally (Windows)

Double-click `Start WeldAtlas.bat`. It installs the parts, builds the app and opens http://localhost:3000.

## Run locally (any system)

```bash
npm install
npm run dev
```

## Membership setup (Polar)

Card payments need a public HTTPS address so Polar can send webhooks. Local use is fine for the free pages.

1. Create a Polar account and organization.
2. Create two recurring products in Polar:
   - Monthly: $9 per month
   - Annual: $79 per year
3. Create an organization access token (Settings -> Developers -> Access tokens).
4. Add a webhook endpoint with the URL `https://<your-domain>/api/webhooks/polar` and subscribe to the `subscription.*` events. Copy the webhook secret.
5. Set these environment variables (Render uses the ones in `render.yaml`):

| Name | Value |
| --- | --- |
| `POLAR_ACCESS_TOKEN` | Organization access token |
| `POLAR_WEBHOOK_SECRET` | Webhook signing secret |
| `POLAR_SERVER` | `production` or `sandbox` |
| `POLAR_PRODUCT_MONTHLY_ID` | Product ID of the $9 monthly plan |
| `POLAR_PRODUCT_ANNUAL_ID` | Product ID of the $79 annual plan |
| `APP_URL` | Public base URL, for example `https://weldatlas.example.com` |

Without these variables the app still runs. The membership page shows a short notice that payments are not switched on yet.

## How membership access works

- Checkout copies the WeldAtlas user ID to the subscription (`metadata.user_id` and customer external ID `weldatlas-user-<id>`).
- The webhook `/api/webhooks/polar` checks the Polar signature and updates the `memberships` table in the SQLite database.
- Active and trialing members get access to `/tips` and `/tips/submit`. Canceled and past-due members keep access until the end of the paid period. Revoked subscriptions lose access. Admins always have access.
- Free visitors see tip titles only, never the tip text. `/api/tips` also checks access.

## Weld continuity (for welders)

Any logged-in welder can open `/continuity` to keep a current record of certifications and welds:

- Add each certification: name, process, positions, certificate number, issuing body, issue and expiry dates, continuity period (6 months by default, or 12/24) and notes.
- Upload the certificate file (PDF, JPG, PNG or WebP, up to 5 MB). Files are stored in the SQLite database.
- Log each weld: date, certification (or match by process), process, position, company, project, WPS number, filler, base metal, thickness, joint type and notes.
- Each certification shows its continuity status: Current, Due soon (30 days or less), Continuity lapsed, Cert expired or No welds logged. A weld counts for a certification when it is linked to that cert, or when it has no link and uses the same process. The continuity clock starts from the latest counted weld, or from the issue date when no weld is logged yet.
- Each certification and each weld log entry has an Edit button. Edit fills the form with the current values; save to fix a typo or change any field without deleting the record. When editing a certification, a new file replaces the old file, or you can tick the box to remove the current file.
- Create a share link for QA. The report page (`/continuity/report/<token>`) shows the welder, all certifications with status, certificate file links and the weld log. It can be printed or saved as a PDF, or downloaded as CSV. The welder can make a new link or turn it off at any time.

Continuity status is a record the welder keeps in WeldAtlas. It does not replace the certificate documents, employer records or the QA department's own checks.

## Other environment variables

| Name | Value |
| --- | --- |
| `DATABASE_PATH` | Path to the SQLite file. Defaults to `data/weldatlas.db`. |
| `ADMIN_EMAIL` | Email of the seeded admin account. |
| `ADMIN_PASSWORD` | Password of the seeded admin account. Change this before going live. |
| `COOKIE_SECURE` | Set to `true` when the site runs behind HTTPS. |
