# Nasser Kalej Portfolio

A polished, responsive static portfolio for a mining and blasting professional working in the DRC / Kamoa-Kakula mining context.

## Files

- `index.html` - semantic page structure and portfolio content
- `styles.css` - responsive visual system, layouts, and lightweight animations
- `script.js` - mobile navigation, scroll states, reveal effects, and contact form feedback

## Run Locally

No installation, backend, or build step is required.

Open `index.html` directly in a modern browser. You can also serve the directory with any basic static file server if preferred.

## Customize

Before publishing, replace the LinkedIn and WhatsApp placeholders in `index.html` with the final profile URL and contact number. The contact form is intentionally UI-only and does not transmit data; the email link is functional.

## Publish on here.now

The site is already structured correctly for here.now: `index.html` is at the project root and all asset paths are relative.

Using the installed here.now skill, publish this directory:

```bash
~/.agents/skills/here-now/scripts/publish.sh . --client codex
```

The publish command returns the live `https://<slug>.here.now/` URL after upload and finalization.

- An authenticated publish is permanent and saved to the associated here.now account.
- An anonymous publish expires after 24 hours. Preserve and use the returned claim URL to keep it permanently.
- To update an existing site, publish again with `--slug <existing-slug>`.

Current publishing documentation: [here.now/docs](https://here.now/docs)

## Browser Support

The site uses standard HTML, CSS, and vanilla JavaScript. It supports current versions of Chrome, Edge, Firefox, and Safari, includes keyboard navigation, and respects reduced-motion preferences.
