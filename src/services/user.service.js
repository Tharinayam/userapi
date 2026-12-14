const pool = require("../config/db");
const bcrypt = require("bcryptjs");

const columns = `
    id, full_name, username, email, role,
    phone, is_active, last_login_at,
    created_at, updated_at
`;

// CREATE USER
async function createUser(data) {
    const passwordHash = await bcrypt.hash(data.password, 12);

    const result = await pool.query(
        `INSERT INTO public.users
        (full_name, username, email, password_hash, role, phone)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING ${columns}`,
        [
            data.full_name,
            data.username,
            data.email.toLowerCase(),
            passwordHash,
            data.role || "staff",
            data.phone || null
        ]
    );

    return result.rows[0];
}

// GET ALL USERS
async function getAllUsers() {
    const result = await pool.query(
        `SELECT ${columns}
         FROM public.users
         ORDER BY id DESC`
    );

    return result.rows;
}

// UPDATE USER
async function updateUser(id, data) {
    const result = await pool.query(
        `UPDATE public.users
         SET full_name = $1,
             username = $2,
             email = $3,
             phone = $4,
             updated_at = NOW()
         WHERE id = $5
         RETURNING ${columns}`,
        [
            data.full_name,
            data.username,
            data.email.toLowerCase(),
            data.phone || null,
            id
        ]
    );

    return result.rows[0] || null;
}

// DELETE USER
async function deleteUser(id) {
    const result = await pool.query(
        `DELETE FROM public.users
         WHERE id = $1
         RETURNING id`,
        [id]
    );

    return result.rows[0] || null;
}

module.exports = {
    createUser,
    getAllUsers,
    updateUser,
    deleteUser
};
