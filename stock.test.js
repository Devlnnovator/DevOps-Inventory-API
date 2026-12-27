const test = require('node:test');
const request = require('supertest');
const app = require('./index');

// Test 1: Intentionally failing stock calculation
test('Valid stock calculation', async () => {
    await request(app)
        .post('/stock')
        .send({ quantity: 10, sold: 3 })
        .expect(200)
        .expect({ remaining: 8 });
});

// Test 2: Invalid stock calculation
test('Invalid stock calculation', async () => {
    await request(app)
        .post('/stock')
        .send({ quantity: 5, sold: 10 })
        .expect(400)
        .expect({ error: 'Invalid input' });
});