# Push Experiment

Simple PWA on GitHub Pages + GitHub Action that sends it a web-push notification.

## Setup

1. **Enable GitHub Pages:** repo Settings → Pages → Source: *Deploy from a branch* → Branch: `main`, folder: `/ (root)`. Wait for the Pages URL (https://o-kollar.github.io/experiment/).
2. **Add the VAPID private key secret:** Settings → Secrets and variables → Actions → New repository secret:
   - `VAPID_PRIVATE_KEY` — value from `VAPID_PRIVATE.txt` (provided separately, never commit it; delete that file after copying).
   - Public key (already in `app.js` and the workflow): `BIC1YH5M5jjghDXMQNui0uG3UBo_kjOIOjETXpnI5bLseEjlwtqzaaGm5PNEjvqjcnCMsyg6GcAGEN5MzLzBYUs`
3. **Install the PWA:** open the Pages URL on your phone → browser menu → *Add to Home Screen / Install app*. On iOS, push only works from the installed PWA (16.4+).
4. **Subscribe:** open the installed PWA, tap *Enable notifications & subscribe*, allow notifications.
5. **Copy the subscription:** tap *Copy subscription JSON*, then add it as Actions secret `PUSH_SUBSCRIPTION`.
6. **Send a push:** Actions tab → *Send push notification* → *Run workflow* → set title/body → Run.

Optional: uncomment the `schedule:` block in `.github/workflows/push.yml` for a daily push.

Notes: one subscription = one device/browser. Re-subscribing or clearing site data invalidates it — repeat steps 4–5. A 404/410 from the push service means the subscription is gone.
