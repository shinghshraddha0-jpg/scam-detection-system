const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
app.use(cors()); // Allows your frontend to talk to this backend
app.use(express.json());

// Connect to your PostgreSQL database
const pool = new Pool({
    connectionString: 'postgresql://neondb_owner:npg_7E5UXcORGTQB@ep-steep-meadow-aoni99ar.c-2.ap-southeast-1.aws.neon.tech/neondb?sslmode=require',
    ssl: { rejectUnauthorized: false } // Required for most cloud databases
});

// Create an API endpoint to check for scams
app.post('/api/check-scam', async (req, res) => {

    console.log("📥 Received a request from the frontend! Data:", req.body);
    const { userInput } = req.body;

    try {
        // Query the database to see if the user's input matches any known scam values
        const query = 'SELECT * FROM scam_blocklist WHERE value = $1';
        const result = await pool.query(query, [userInput]);

        if (result.rows.length > 0) {
            // It's in the blocklist!
            res.json({ safe: false, details: result.rows[0] });
        } else {
            // Not in the database
            res.json({ safe: true, message: "Not found in our known blocklist." });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Database error' });
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});