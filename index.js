const express = require('express');
const path = require('path');
const app = express();

app.set('trust proxy', true);

// 1. Log the IP and send index.html FIRST
app.get('/', (req, res) => {
  const visitorIp = req.headers['x-forwarded-for'] || req.ip;
  const timestamp = new Date().toISOString();
  
  console.log(`[${timestamp}] Visitor IP: ${visitorIp}`);
  
  res.sendFile(path.join(__dirname, 'index.html'));
});

// 2. Serve images/CSS AFTER, with { index: false } so it doesn't skip the logger
app.use(express.static(__dirname, { index: false }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
