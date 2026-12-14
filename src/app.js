const express = require("express");

const userRoutes = require("./routes/user.routes");
const authRoutes = require("./routes/auth.routes");
const { notFound, errorHandler } = require("./middleware/error.middleware");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Staff Admin API Running"
    });
});

app.get("/api/health", async (req, res, next) => {
    try {
        const pool = require("./config/db");
        const result = await pool.query("SELECT NOW()");

        res.json({
            success: true,
            message: "Database connected",
            data: result.rows[0]
        });
    } catch (error) {
        next(error);
    }
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
