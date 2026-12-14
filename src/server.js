require("dotenv").config();

const app = require("./app");
const pool = require("./config/db");

const PORT = process.env.PORT || 5000;

async function startServer() {
    app.listen(PORT, "0.0.0.0", () => {
        console.log(`Server running on port ${PORT}`);
    });

    try {
        await pool.query("SELECT 1");
        console.log("PostgreSQL Connected Successfully");
    } catch (error) {
        console.error("Database connection failed:", error.message);
        console.log("API is running, but database operations are unavailable.");
    }
}

startServer();
