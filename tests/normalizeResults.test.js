const test = require('node:test');
const assert = require('node:assert/strict');

const { normalizeResults } = require('../src/normalizeResults');

test('normalizeResults returns normalized organic results only', () => {
  const query = 'kotlin spring boot';

  const apiResponse = {
    organic: [
      {
        position: 1,
        title: 'Result 1',
        link: 'https://example.com/1',
        snippet: 'Snippet 1'
      },
      {
        position: 2,
        title: 'Result 2',
        link: 'https://example.com/2',
        snippet: 'Snippet 2'
      }
    ],
    peopleAlsoAsk: [
      { question: 'What is Kotlin?' }
    ]
  };

  const result = normalizeResults(apiResponse, query);

  assert.equal(result.query, query);
  assert.equal(typeof result.fetchedAt, 'string');
  assert.equal(result.results.length, 2);

  assert.deepEqual(result.results[0], {
    position: 1,
    title: 'Result 1',
    link: 'https://example.com/1',
    snippet: 'Snippet 1'
  });

  assert.deepEqual(result.results[1], {
    position: 2,
    title: 'Result 2',
    link: 'https://example.com/2',
    snippet: 'Snippet 2'
  });
});

test('normalizeResults returns empty results when organic is missing', () => {
  const result = normalizeResults({}, 'test query');
  assert.equal(result.query, 'test query');
  assert.deepEqual(result.results, []);
});

test('normalizeResults fills missing fields with empty strings', () => {
  const result = normalizeResults({
    organic: [{ position: 1 }]
  }, 'test query');

  assert.deepEqual(result.results[0], {
    position: 1,
    title: '',
    link: '',
    snippet: ''
  });
});