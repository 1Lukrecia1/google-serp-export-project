const test = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');

const { app } = require('../src/app');
const searchSerpDev = require('../src/searchService');

test('POST /search returns 400 when query is missing', async () => {
  const response = await request(app)
    .post('/search')
    .send({ query: '' });

  assert.equal(response.status, 400);
  assert.deepEqual(response.body, {
    error: 'Query is required.'
  });
});

test('POST /search returns normalized results for valid query', async (t) => {
  const mockedResult = {
    query: 'kotlin',
    fetchedAt: '2026-03-29T10:00:00.000Z',
    results: [
      {
        position: 1,
        title: 'Kotlin Official',
        link: 'https://kotlinlang.org',
        snippet: 'The official Kotlin website.'
      }
    ]
  };

  const originalFn = searchSerpDev.fetchGoogleResultsViaSerpDev;
  searchSerpDev.fetchGoogleResultsViaSerpDev = async () => mockedResult;

  t.after(() => {
    searchSerpDev.fetchGoogleResultsViaSerpDev = originalFn;
  });

  const response = await request(app)
    .post('/search')
    .send({ query: 'kotlin' });

  assert.equal(response.status, 200);
  assert.deepEqual(response.body, mockedResult);
});

test('POST /search returns 500 when service throws an error', async (t) => {
  const originalFn = searchSerpDev.fetchGoogleResultsViaSerpDev;
  searchSerpDev.fetchGoogleResultsViaSerpDev = async () => {
    throw new Error('Failed to fetch search results from Serper.');
  };

  t.after(() => {
    searchSerpDev.fetchGoogleResultsViaSerpDev = originalFn;
  });

  const response = await request(app)
    .post('/search')
    .send({ query: 'kotlin' });

  assert.equal(response.status, 500);
  assert.deepEqual(response.body, {
    error: 'Failed to fetch search results from Serper.'
  });
});