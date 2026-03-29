const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const path = require('path');

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/search', async (req, res) => {
  try {
    const { query } = req.body;

    if (!query || !query.trim()) {
      return res.status(400).json({ error: 'Query is required.' });
    }

    const { fetchGoogleResultsViaSerpDev } = require('./searchSerpDev');
    const results = await fetchGoogleResultsViaSerpDev(query.trim());

    return res.json(results);
  } catch (error) {
    return res.status(500).json({
      error: error.message || 'Internal server error.'
    });
  }
});

module.exports = { app };