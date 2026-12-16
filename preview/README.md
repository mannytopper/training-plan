# TRAIN. V6 preview

Development-only files under preview/. Original root app and its player.js remain unchanged.

Spotify: public client ID reused from original player; PKCE plus random state; no client secret. The preview stores its own authorization locally, separately from existing app and workout backups. Playback is remote control, not embedded audio. To authorize at the proposed preview URL, add exactly https://mannytopper.github.io/training-plan/preview/ as a redirect URI in the existing Spotify developer app, retaining the original root redirect. Production deployment at the root uses the root callback. Authorize with your own account and start a track on Spotify. Verify authorization and playback on device before launch.

GitHub Pages: verify publishing source is main / (root). A preview-only merge or cherry-pick that adds preview/ but leaves original root files unchanged will then publish /training-plan/preview/. Do not switch Pages to a different branch or overwrite root without approval. If using another publishing source, configure a separate safe preview route first. Do not commit Spotify tokens or workout backups.

Test: installation, screen wake lock, timers, history, backup restore, temporary equipment photos, Spotify Connect, no-device/offline errors, phone rotation and Android Chrome. Live account/device and hosted testing pending.
