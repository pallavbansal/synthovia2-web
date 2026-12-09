# Deploy to Coolify at https://synthovia.ai

Next.js 14 (pages router) built as a standalone Node server in Docker (`Dockerfile`, listens on port 3000). The API is external (`https://api.synthovia.ai/public/api/v1`, set in `utils/api.js`), so no database is needed.

## 1. DNS
Point the apex `synthovia.ai` (A record) at the Coolify server IP. Add `www` too if you want `https://www.synthovia.ai` to redirect.
This domain is currently served by the old CyberPanel setup on the same VPS (see the GitHub workflow). Switch DNS/virtual host only when you are ready to cut over.

## 2. Application in Coolify
1. **New Resource -> Application -> Git repository** (GitHub App `boxinall-pallav`), repo `pallavbansal/synthovia2-web`, branch as chosen.
2. Build Pack: **Dockerfile**, Base Directory `/`, Dockerfile `/Dockerfile`.
3. **Ports Exposes: `3000`**.
4. **Domains:** `https://synthovia.ai` (add `https://www.synthovia.ai` if wanted). Coolify issues the Let's Encrypt certificate once DNS resolves.
5. **Environment variables:** `NEXT_PUBLIC_GOOGLE_CLIENT_ID` = your Google OAuth client ID. It is baked in at build time, so keep "Build Variable" enabled and redeploy after any change. Add `https://synthovia.ai` to the Authorized JavaScript origins of that Google client.
6. **Deploy.**

## Notes
- `next.config.mjs` now sets `output: "standalone"` and skips lint during `next build`.
- `npm run build` was run locally and passes.
- Docker is not installed on the machine that prepared this, so the image itself is untested. Check the first Coolify build log.
- `.github/workflows/deploy.yml` deploys to the CyberPanel VPS on every push to `main`, and it contains a hard-coded root SSH password. Rotate that password, delete the workflow (or move the secret into GitHub Secrets), and stop it from running once Coolify is live.
