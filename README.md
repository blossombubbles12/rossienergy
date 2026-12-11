# Rossi Energy

The website runs on Node.js 22 or later and has no runtime package dependencies.

```sh
npm start
```

Open http://127.0.0.1:3000. The Node server renders the public pages, accepts RFQs and retrieves the EIA headlines. A static-only upload cannot run the RFQ or news feed.

## Vercel

Import the GitHub repository with its root directory set to `.`. The checked-in configuration builds the public CSS, images, fonts and scripts into `public/`, serves them directly, and routes pages to the Node function. Canonicals and the sitemap default to `https://rossienergy.vercel.app`. Set `ROSSI_SITE_URL` to the production HTTPS origin if the domain changes. Keep Vercel’s system environment variables enabled so preview pages receive `X-Robots-Tag: noindex`.

On Vercel the RFQ endpoint reports that delivery is unavailable until a persistent intake service is connected. The local server continues to save RFQs to its configured private directory.

## Node hosting

| Environment variable | Purpose |
| --- | --- |
| `PORT` | HTTP port. The default is `3000`. |
| `ROSSI_HOST` | Bind address. The default is `127.0.0.1`. Use the address required by your host. |
| `ROSSI_SITE_URL` | Public HTTPS origin, used for canonical links, the sitemap and inquiry origin checks. |
| `ROSSI_INQUIRY_DIR` | Private, persistent directory where submitted inquiries are written. The local default is `.rossi-energy/inquiries` under the running account’s home directory. |

Place the Node process behind the host’s HTTPS endpoint. Give it a persistent, access-controlled inquiry volume. The server stores one JSON record per inquiry and returns its reference. It does not forward submissions to email or a CRM. Assign an owner to monitor the records or connect the company’s existing commercial intake workflow before opening the form to customers. If a reverse proxy collapses client addresses, enforce per-visitor submission limits at that proxy.

## Editorial and launch details

- Public page content, routes and editorial news entries are in [pages.mjs](pages.mjs). The EIA feed in [industry-feed.mjs](industry-feed.mjs) refreshes on demand after one hour. It displays the last successful result for up to three days during an outage.
- Confirm the company’s legal entity name, headquarters, privacy contact, operating jurisdictions, hosting and retention practices. Have the privacy policy, terms and cookie policy reviewed against those facts before publication.
- Replace the labeled illustrative metrics, project examples and generated imagery with approved company materials as available. The HSE page references management system standards without asserting certification.
- Font license notices are included with the self-hosted fonts in [assets](assets/).
