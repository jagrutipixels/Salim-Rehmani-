const https = require('https');
https.get('https://faisalroofing.com/assets/css/style.css', (res) => {
  let data = '';
  res.on('data', (chunk) => data += chunk);
  res.on('end', () => {
    const hexRegex = /#([a-f0-9]{6}|[a-f0-9]{3})\b/ig;
    const matches = data.match(hexRegex) || [];
    const counts = {};
    matches.forEach(m => {
       m = m.toLowerCase();
       counts[m] = (counts[m] || 0) + 1;
    });
    const sorted = Object.entries(counts).sort((a,b) => b[1] - a[1]);
    console.log(sorted.slice(0, 20));
  });
});
