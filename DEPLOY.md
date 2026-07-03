# AgentRemote — Deploy & Build Guide

Everything you need to run once, on your own accounts, to go from code to an
APK on your OnePlus. Two parts: host the relay, then build the app.

## Part 1 — Deploy the relay (needs a VPS + a domain)

The relay is a small stateless WebSocket router. Any cheap VPS works
(DigitalOcean, Hetzner, Fly.io — ~$5-10/mo).

### 1. Point a subdomain at your server
Create a DNS `A` record, e.g. `relay.yourdomain.com` → your VPS IP.

### 2. Run the relay behind Caddy (gives you free TLS automatically)
On the VPS, install Docker and Caddy. Build and run the relay:

```bash
# from the repo root on the server
docker build -f packages/relay/Dockerfile -t agentremote-relay .
docker run -d --name relay -p 8080:8080 --restart unless-stopped agentremote-relay
```

Caddyfile (Caddy handles Let's Encrypt TLS for you):

```
relay.yourdomain.com {
    reverse_proxy localhost:8080
}
```

```bash
sudo caddy run --config ./Caddyfile
```

Your relay is now reachable at `wss://relay.yourdomain.com`.

### 3. Smoke test
```bash
npm i -g wscat
wscat -c wss://relay.yourdomain.com
# send: {"type":"daemon.hello","deviceToken":"test","role":"daemon"}
# connection should stay open (no error)
```

## Part 2 — Pair a daemon and issue tokens

The daemon needs a `DEVICE_TOKEN` and `PAIRING_TOKEN`. Currently the relay's
`issuePairing()` helper generates them (see `packages/relay/src/server.ts`).
For a first run, generate any matching pair and set them as env vars on both
the relay's pending map and the daemon. (A `/pair` HTTP endpoint that calls
`issuePairing()` is the natural next enhancement — see Known gaps below.)

Run a daemon wrapping an agent:

```bash
cd packages/daemon
RELAY_URL=wss://relay.yourdomain.com \
DEVICE_TOKEN=<token> \
PAIRING_TOKEN=<short-code> \
npx ts-node src/cli.ts run claude
```

It prints a QR containing `{ relay, pairingToken }`. Scan it from the app.

## Part 3 — Build the Android APK (needs a free Expo account)

No Android Studio or emulator required — EAS builds in the cloud.

```bash
cd mobile
npm i -g eas-cli
eas login                       # free Expo account
eas build:configure

# set RELAY_URL in eas.json (both profiles) to your wss:// URL first!

# Dev build — includes native volume + speech modules. Install this on your
# OnePlus (needed to test volume buttons and speech-to-text).
eas build -p android --profile development

# Run Metro and connect the OnePlus dev build:
npx expo start --dev-client

# When happy, build the release APK for your website:
eas build -p android --profile preview
```

Download the resulting APK and host it on your site. Android users enable
"install unknown apps" to install it (fine for a developer audience).

## Known gaps to finish before selling (honest list)

- **Pairing token issuance:** wire an HTTP `/pair` route on the relay that
  calls `issuePairing()` and hands the daemon its `DEVICE_TOKEN` + `PAIRING_TOKEN`
  automatically, instead of setting them by hand.
- **Volume-key native events:** `useVolumeGestures` has the classifier and
  hook shape, but the raw key-event wiring is stubbed and must be exercised
  on the physical device via the dev build.
- **Device-token ownership check** on the relay (deferred from v1 for scope).
- **In-app update check** (no store auto-updates with website APK).
- **iOS:** needs an Apple Developer account ($99/yr); the code is
  cross-platform via Expo, so it's a build/submit step, not a rewrite.
