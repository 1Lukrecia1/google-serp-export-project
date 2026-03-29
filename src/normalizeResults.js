function normalizeResults(apiResponse, query) {
  const organic = Array.isArray(apiResponse.organic) ? apiResponse.organic : [];
  return {
    query,
    fetchedAt: new Date().toISOString(),
    results: organic.map((item, index) => ({
      position: typeof item.position === 'number' ? item.position : index + 1,
      title: item.title || '',
      link: item.link || '',
      snippet: item.snippet || ''
    }))
    

  };
}

module.exports = { normalizeResults };
