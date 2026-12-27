const express = require('express');
const client = require('prom-client');
const app = express();

app.use(express.json());

// Collect default Prometheus metrics
client.collectDefaultMetrics();

app.get('/health', (req, res) => {
    res.json({ status: 'running' });
});

app.post('/stock', (req, res) => {
    const { quantity, sold } = req.body || {};

    if (!Number.isInteger(quantity) ||
        !Number.isInteger(sold) ||
        quantity < 0 ||
        sold < 0 ||
        sold > quantity) {
        return res.status(400).json({
            error: 'Invalid input'
        });
    }

    res.json({ remaining: quantity - sold });
});

// Prometheus metrics endpoint
app.get('/metrics', async (req, res) => {
    res.set('Content-Type', client.register.contentType);
    res.end(await client.register.metrics());
});

if (require.main === module) {
    app.listen(3000, () => {
        console.log('Inventory API running on port 3000');
    });
}

module.exports = app;