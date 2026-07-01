require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const NVIDIA_API_KEY = process.env.NVIDIA_API_KEY;
const PORT = process.env.PORT || 3000;

if (!NVIDIA_API_KEY) {
  console.error('Missing NVIDIA_API_KEY. Copy .env.example to .env and fill in your key.');
  process.exit(1);
}

// The browser calls THIS endpoint. The key never leaves this server.
app.post('/api/chat', async (req, res) => {
  try {
    const { messages } = req.body;
    if (!Array.isArray(messages)) {
      return res.status(400).json({ error: 'messages array is required' });
    }

    const nvidiaResponse = await fetch('https://integrate.api.nvidia.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + NVIDIA_API_KEY,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'openai/gpt-oss-120b',
        max_tokens: 4096,
        temperature: 1,
        top_p: 1,
        stream: true,
        messages
      })
    });

    if (!nvidiaResponse.ok || !nvidiaResponse.body) {
      const errText = await nvidiaResponse.text().catch(() => '');
      res.status(nvidiaResponse.status).json({ error: errText || `NVIDIA API returned ${nvidiaResponse.status}` });
      return;
    }

    // Stream the SSE response straight through to the browser
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    const reader = nvidiaResponse.body.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      res.write(decoder.decode(value, { stream: true }));
    }
    res.end();
  } catch (err) {
    console.error('Proxy error:', err);
    if (!res.headersSent) {
      res.status(500).json({ error: err.message || 'Proxy failed to reach NVIDIA API' });
    } else {
      res.end();
    }
  }
});

app.listen(PORT, () => {
  console.log(`Proxy server running at http://localhost:${PORT}`);
  console.log('Point your HTML page at http://localhost:' + PORT + '/api/chat');
});
