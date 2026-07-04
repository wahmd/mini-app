const os = require('os');
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;
const VERSION = 'v1';

app.get('/health', (req, res) => {
  res.json({ version: VERSION, hostname: os.hostname() });
});

app.listen(PORT, () => {
  console.log(`mini-app ${VERSION} listening on port ${PORT}`);
});
