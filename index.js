import express from 'express';
import fs from 'fs';
import path from 'path';
import cors from 'cors';
import { config as configDotenv } from 'dotenv';

configDotenv();

const app = express();
app.use(cors());
app.use(express.json());

// Use PORT from .env or default to 3000
const PORT = process.env.PORT || 3000;

// Path to JSON file
const DATA_FILE = path.join(process.cwd(), 'data.json');

// Load data
app.get('/data', (req, res) => {
    fs.readFile(DATA_FILE, 'utf-8', (err, data) => {
        if (err) {
            return res.status(500).json({ error: 'Cannot read file' });
        }
        res.json(JSON.parse(data));
    });
});

// Save data
app.post('/data', (req, res) => {
    fs.writeFile(DATA_FILE, JSON.stringify(req.body, null, 2), (err) => {
        if (err) {
            return res.status(500).json({ error: 'Cannot write file' });
        }
        res.json({ status: 'ok' });
    });
});

// Root endpoint
app.get('/', (req, res) => {
    res.send(`
        <h1>Welcome to the Spinning Wheel Backend!</h1>
        <p>Use the <code>/data</code> endpoint to interact with the spinning wheel data.</p>
    `);
});

// Start server
app.listen(PORT, () => {
    console.log(`✅ Server running on port ${PORT}`);
});
