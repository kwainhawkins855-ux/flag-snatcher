const https = require('https');
const express = require('express');

const app = express();

app.get('/', (req, res) => {
  const options = {
    hostname: 'dumb-flag.onrender.com',
    path: '/flag',
    method: 'PURGE',
    headers: {
      'Content-Type': 'application/flagseeker'
    }
  };

  const flagReq = https.request(options, flagRes => {
    let data = '';
    flagRes.on('data', chunk => data += chunk);
    flagRes.on('end', () => res.send(data));
  });

  flagReq.on('error', e => res.send(`Error: ${e.message}`));
  flagReq.end();
});

app.listen(3000, () => {
  console.log("Flag snatcher ready on :3000");
});
