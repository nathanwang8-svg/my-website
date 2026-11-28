const express = require('express');
const app = express();

app.set('trust proxy', true);

app.get('/', (req, res) => {
  const visitorIp = req.ip;
  const timestamp = new Date().toISOString();
  
  // Prints to your hosting dashboard's live logs
  console.log(`[${timestamp}] Visitor IP: ${visitorIp}`);
  
  res.send('<h1>Welcome to the website!</h1>');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
