const test = require('node:test');
const assert = require('node:assert/strict');
const { createServer } = require('../server');

test('serves the homepage and health endpoint', async () => {
  const server = createServer();
  await new Promise((resolve) => server.listen(0, resolve));

  const { port } = server.address();

  try {
    const healthResponse = await fetch(`http://127.0.0.1:${port}/health`);
    assert.equal(healthResponse.status, 200);
    const healthBody = await healthResponse.json();
    assert.equal(healthBody.status, 'ok');

    const indexResponse = await fetch(`http://127.0.0.1:${port}/`);
    assert.equal(indexResponse.status, 200);
    const html = await indexResponse.text();
    assert.match(html, /Movie Search/);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
