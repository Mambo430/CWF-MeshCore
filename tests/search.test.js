const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function setup() {
  const form = { hidden: true, addEventListener(type, handler) { this[type] = handler; } };
  const query = { value: '', addEventListener(type, handler) { this[type] = handler; } };
  const status = { textContent: '' };
  const topics = [
    { textContent: 'Florida radio settings', dataset: { keywords: '910.525 preset' } },
    { textContent: 'Florida observer', dataset: { keywords: 'flmesh mqtt' } },
    { textContent: 'Antennas and accessories', dataset: { keywords: 'connector' } },
  ];
  const elements = { 'topic-search': form, 'topic-query': query, 'search-status': status };
  const document = {
    getElementById(id) { return elements[id]; },
    querySelectorAll() { return topics; },
  };
  const script = fs.readFileSync(path.join(__dirname, '..', 'search.js'), 'utf8');
  vm.runInNewContext(script, { document });
  return { form, query, status, topics };
}

test('shows every topic initially and after clearing a search', () => {
  const { form, query, status, topics } = setup();
  assert.equal(form.hidden, false);
  assert.equal(status.textContent, '3 topics found.');
  query.value = 'antenna';
  query.input();
  assert.equal(status.textContent, '1 topic found.');
  query.value = '   ';
  query.input();
  assert.equal(topics.filter(topic => !topic.hidden).length, 3);
  assert.equal(status.textContent, '3 topics found.');
});

test('matches all case-insensitive terms across titles and keywords', () => {
  const { query, status, topics } = setup();
  query.value = '  FLORIDA  FlMeSh ';
  query.input();
  assert.deepEqual(topics.map(topic => topic.hidden), [true, false, true]);
  assert.equal(status.textContent, '1 topic found.');
});

test('reports no matches and prevents form navigation', () => {
  const { form, query, status, topics } = setup();
  query.value = 'not-a-topic';
  query.input();
  assert.equal(topics.filter(topic => !topic.hidden).length, 0);
  assert.equal(status.textContent, '0 topics found.');
  let prevented = false;
  form.submit({ preventDefault() { prevented = true; } });
  assert.equal(prevented, true);
});
