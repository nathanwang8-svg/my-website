const express = require('express');
const path = require('path');
const app = express();

// Trust the first proxy hop (Cloudflare/Render)
app.set('trust proxy', 1);

app.get('/', (req, res) => {
  // Grabs only the very first IP in the list (the actual visitor)
  const forwarded = req.headers['x-forwarded-for'];
  const visitorIp = forwarded ? forwarded.split(',')[0].trim() : req.ip;
  const timestamp = new Date().toISOString();
  
  console.log(`[${timestamp}] Visitor IP: ${visitorIp}`);
  
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.use(express.static(__dirname, { index: false }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
