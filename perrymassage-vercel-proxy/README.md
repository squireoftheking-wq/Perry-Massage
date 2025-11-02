# Perry Massage Live Availability Proxy (for Vercel)

This simple proxy lets you securely fetch available appointment slots from the Setmore API 
without exposing your token to browsers. Deploy to Vercel and point your Squarespace widget at it.

## Steps

1. Create a new project at https://vercel.com (or import this ZIP).
2. In the project, go to **Settings → Environment Variables** and add:
   - `SETMORE_ACCESS_TOKEN`: your Setmore API token
3. Deploy the project.
4. Your proxy URL will look like:
   `https://your-vercel-project.vercel.app/api/setmore-proxy`

5. Paste that URL into your Squarespace code snippet:
   ```js
   const proxyUrl = "https://your-vercel-project.vercel.app/api/setmore-proxy";
   ```

---

## File structure

```
api/
  setmore-proxy.js
vercel.json
README.md
```

---

© 2025 Perry Massage Availability Widget Helper
