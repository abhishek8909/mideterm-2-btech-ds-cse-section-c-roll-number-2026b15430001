const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

function servePage(res, filename) {
  const filePath = path.join(__dirname, 'pages', filename);

  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).send('Error loading page');
    }
    res.type('html').send(data);
  });
}

app.get('/', (req, res) => servePage(res, 'index.html'));
app.get('/about', (req, res) => servePage(res, 'about.html'));
app.get('/contact', (req, res) => servePage(res, 'contact.html'));

app.use((req, res) => {
  res.status(404).send('404 - Page Not Found');
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
