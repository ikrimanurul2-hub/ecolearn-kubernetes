const express = require('express');
const os = require('os');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;
const appTitle = process.env.APP_TITLE || 'EcoLearn SDGs';
const sdgTheme = process.env.SDG_THEME || 'SDG 4 dan SDG 13';

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/info', (req, res) => {
  res.json({
    appTitle,
    sdgTheme,
    hostname: os.hostname(),
    message: 'Aplikasi berjalan di Kubernetes'
  });
});

app.get('/api/cpu', (req, res) => {
  const start = Date.now();
  let counter = 0;

  while (Date.now() - start < 200) {
    counter += Math.sqrt(Math.random() * 1000000);
  }

  res.json({
    message: 'CPU load generated',
    hostname: os.hostname(),
    counter
  });
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'UP' });
});

app.listen(port, () => {
  console.log(`${appTitle} berjalan pada port ${port}`);
});
