require("dotenv").config();

const bcrypt = require("bcryptjs");
const pool = require("../src/config/db");

async function createInitialAdmin() {

    try {
        const {
            BOOTSTRAP_ADMIN_FULL_NAME,
            BOOTSTRAP_ADMIN_USERNAME,
            BOOTSTRAP_ADMIN_EMAIL,
            BOOTSTRAP_ADMIN_PASSWORD
        } = process.env;

        if (
            !BOOTSTRAP_ADMIN_FULL_NAME ||
            !BOOTSTRAP_ADMIN_USERNAME ||
            !BOOTSTRAP_ADMIN_EMAIL ||
            !BOOTSTRAP_ADMIN_PASSWORD
        ) {
            throw new Error("Admin details missing in .env");
        }

        if (BOOTSTRAP_ADMIN_PASSWORD.length < 12) {
            throw new Error("Admin password must contain at least 12 characters");
        }

        // Check existing admin
        const existing = await pool.query(
            `SELECT id FROM public.users
             WHERE role = 'admin'
             LIMIT 1`
        );

        if (existing.rowCount > 0) {
            console.log("Admin already exists");
            return;
        }

        // Hash password
        const passwordHash = await bcrypt.hash(
            BOOTSTRAP_ADMIN_PASSWORD,
            12
        );

        // Insert admin
        const result = await pool.query(
            `INSERT INTO public.users
            (full_name, username, email, password_hash, role)
            VALUES ($1, $2, $3, $4, 'admin')
            RETURNING id, full_name, username, email, role`,
            [
                BOOTSTRAP_ADMIN_FULL_NAME.trim(),
                BOOTSTRAP_ADMIN_USERNAME.trim(),
                BOOTSTRAP_ADMIN_EMAIL.trim().toLowerCase(),
                passwordHash
            ]
        );

        console.log("Admin created successfully");
        console.log(result.rows[0]);

    } catch (error) {
        console.error("Admin creation failed:", error.message);

    } finally {
        await pool.end();
    }
}

createInitialAdmin();