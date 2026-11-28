
const test = require('node:test');
const assert = require('node:assert');

// First test
test('Health endpoint should return healthy status', async () => {

    const response = await fetch('http://localhost:3000/health');

    assert.strictEqual(response.status, 200);

    const data = await response.json();

    assert.strictEqual(data.status, 'healthy');
    assert.strictEqual(data.application, 'Docker CI/CD Project');

});
