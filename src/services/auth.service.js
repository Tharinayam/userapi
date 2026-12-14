const pool = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

async function login(identifier, password) {

    // Find user by username or email
    const result = await pool.query(
        `SELECT id, full_name, username, email,
                password_hash, role, is_active
         FROM public.users
         WHERE LOWER(username) = LOWER($1)
            OR LOWER(email) = LOWER($1)
         LIMIT 1`,
        [identifier]
    );

    const user = result.rows[0];

    // Check user exists and active
    if (!user || !user.is_active) {
        return null;
    }

    // Compare password
    const passwordMatch = await bcrypt.compare(
        password,
        user.password_hash
    );

    if (!passwordMatch) {
        return null;
    }

    // Update last login
    await pool.query(
        `UPDATE public.users
         SET last_login_at = NOW()
         WHERE id = $1`,
        [user.id]
    );

    // Generate JWT
    const token = jwt.sign(
        {
            id: user.id,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN || "1h"
        }
    );

    // Remove password hash from response
    const {
        password_hash,
        ...safeUser
    } = user;

    return {
        token,
        user: safeUser
    };
}

module.exports = {
    login
};
