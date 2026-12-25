# Apex: screens

The installable screens of Apex, a private look-only finance viewer. This repository is **public**.

- It holds screens only: no figures, names, passwords, keys or sheet IDs. Keep it that way.
- After sign-in, figures come from a private server and stay in memory. They are not saved on the device.
- Opening the page without an account shows only a sign-in form.

| File | What it is |
|---|---|
| `index.html`, `app.css`, `app.js` | The screens |
| `config.js` | The address of the private server, and nothing else |
| `sw.js`, `manifest.webmanifest`, `icons/` | Make it installable on a phone or computer |

There is no build step. GitHub Pages serves the `main` branch as it is.

Font: Plus Jakarta Sans (SIL Open Font License, `fonts/LICENSE.txt`). Icons by [Streamline](https://www.streamlinehq.com), Core set, CC BY 4.0.
