# Workout app browser tests

From the repository root, with Node.js 20+ and Python 3 available as `python3`:

```sh
npm ci
npx playwright install chromium webkit
npm test
```

On Linux, if browser system libraries are missing, use Playwright's
`npx playwright install --with-deps chromium webkit` on a machine where you
can install system packages.

The test serves the unmodified app locally and exercises `/preview/` in fresh
browser sessions. It logs a practice round, saves a workout, reloads, and
checks that History still has exactly one matching entry. External requests
are blocked; the test won't use your Spotify or Google Drive accounts or
change your real workout log.

The mobile browser profiles simulate an iPhone and an Android phone. For a
real-device check, save your normal workout and reopen the same app on your
phone to confirm the entry is still in History. If testing the timer sound,
check it on the phone while music is playing.
