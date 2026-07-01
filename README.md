# Arnav's Agent — All-in-One Setup

This folder contains everything: the chat page (`arnav_agent.html`) and a small
server (`server.js`) that both hosts that page AND proxies chat requests to
NVIDIA — keeping your API key out of the browser entirely and avoiding the
`file://` CORS issues you'd get from double-clicking the HTML file directly.

## Setup (one-time)

1. Install Node.js if you don't have it: https://nodejs.org (v18+)
2. Open a terminal in this `proxy` folder and run:
   ```
   npm install
   ```
3. Copy `.env.example` to `.env`:
   ```
   cp .env.example .env
   ```
4. Open `.env` and paste in a **freshly generated** NVIDIA key from
   build.nvidia.com:
   ```
   NVIDIA_API_KEY=nvapi-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   PORT=3000
   ```
   ⚠️ Use a new key — rotate/delete any key that was ever pasted into a chat.

## Run

```
npm start
```

You should see:
```
Server running — open this in your browser: http://localhost:3000/arnav_agent.html
```

## Use it

Open that exact URL — **http://localhost:3000/arnav_agent.html** — in your
browser. Do NOT double-click the HTML file directly; it needs to be loaded
through this server so the chat requests work.

Leave the terminal running while you use the page. To stop the server, press
Ctrl+C in that terminal.

## Troubleshooting

- **"Missing NVIDIA_API_KEY" on startup** → you haven't created `.env` yet, or
  it's empty. Redo step 3–4.
- **Chat says "Connection error"** → check the terminal running `npm start`
  for an error message printed there; it usually explains exactly what NVIDIA
  rejected (bad key, rate limit, etc).
- **Page looks unstyled or broken** → make sure you're loading it via
  `http://localhost:3000/arnav_agent.html`, not via a `file://` path.

## Notes

- `.env` is your local secret — never share it or commit it to version control.
- This setup is for local use. To let other people use the chat over the
  internet, this server needs to run somewhere public (Render, Railway,
  Fly.io, a VPS, etc.), and you should add rate limiting so no one can run up
  API costs on your key.

