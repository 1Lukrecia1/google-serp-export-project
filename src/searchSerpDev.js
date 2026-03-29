const { normalizeResults } = require("./normalizeResults");

async function fetchGoogleResultsViaSerpDev(query) {
  const apiKey = process.env.SERPDEV_KEY;

  if (!apiKey) {
    throw new Error("Missing SERPDEV_KEY environment variable.");
  }

  if (!query || !query.trim()) {
    throw new Error("Query is required.");
  }

  const response = await fetch("https://google.serper.dev/search", {
    method: "POST",
    headers: {
      "X-API-KEY": apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      q: query.trim(),
      gl: "cz",
      hl: "cs",
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Serper request failed: ${response.status} ${errorText}`);
  }

  const data = await response.json();
  console.log(data)
  return normalizeResults(data ,query.trim());
}

module.exports = { fetchGoogleResultsViaSerpDev };
