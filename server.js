const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
app.get('/', (req, res) => {
  res.send('<!doctype html><html><head><meta charset="utf-8"><title>Orca Playground</title></head><body style="font-family:system-ui;background:#0b0f14;color:#e6edf3;display:grid;place-items:center;height:100vh;margin:0"><main style="text-align:center"><h1>🐋 Orca Playground</h1><p>Built by AI agents · Deployed by Coolify (v2 auto-deploy)</p><p><code>GET /health</code></p></main></body></html>');
});
app.get('/health', (req, res) => res.json({ ok: true, ts: Date.now() }));
app.listen(port, () => console.log('listening on ' + port));
