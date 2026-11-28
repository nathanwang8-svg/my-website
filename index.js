const express = require('express');
const path = require('path');
const app = express();

app.set('trust proxy', true);
app.use(express.static(__dirname)); // Allows your site to load images and CSS files

app.get('/', (req, res) => {
  const visitorIp = req.ip;
  const timestamp = new Date().toISOString();
  
  console.log(`[${timestamp}] Visitor IP: ${visitorIp}`);
  
  res.sendFile(path.join(__dirname, 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
