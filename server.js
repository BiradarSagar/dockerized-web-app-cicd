
const express = require('express');

const app = express();

const PORT = 3000;

// Home endpoint
app.get('/', (req, res) => {
    res.send('Hello! My Docker CI/CD application is running!');
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({
        status: 'healthy',
        application: 'Docker CI/CD Project'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
