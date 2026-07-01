# NVIDIA Chat Proxy

Tiny local server that keeps your NVIDIA API key out of the browser and fixes the
CORS "Failed to fetch" error you were hitting when calling NVIDIA's API directly
from the page.

## Setup (one-time)

1. Make sure you have Node.js installed (v18+): https://nodejs.org
2. In this `proxy` folder, install dependencies:
   ```
   npm install
   ```
3. Copy `.env.example` to `.env` and paste in your real NVIDIA key:
   ```
   cp .env.example .env
   ```
   Then edit `.env` so it looks like:
   ```
   NVIDIA_API_KEY=nvapi-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   PORT=3000
   ```

   ⚠️ Use a **freshly generated** key from build.nvidia.com — rotate/delete any key
   that was ever pasted into a chat or committed to a public repo.

## Run

```
npm start
```

You should see:
```
Proxy server running at http://localhost:3000
```

Leave this running in a terminal.

## Use it

Open `index_ai_ultimate_gallery.html` in your browser (just double-click it, or
serve it with any static file server). The page is already configured to call
`http://localhost:3000/api/chat`, which forwards to NVIDIA and streams the
response back — your API key never appears in the browser or page source.

## Notes

- `.env` is your local secret file — never commit it or share it. Add it to
  `.gitignore` if you put this in version control.
- This proxy is for local development. If you want to deploy this publicly
  (e.g. so others can use the chat over the internet), it needs to run on a
  real server (Render, Railway, Fly.io, a VPS, etc.) rather than your laptop,
  and you should add basic rate limiting so no one can rack up API usage on
  your key.
