const userService = require("../services/user.service");

function parseUserId(rawId) {
    const id = Number(rawId);
    return Number.isInteger(id) && id > 0 ? id : null;
}

// POST API
exports.createUser = async (req, res, next) => {
    try {
        const { full_name, username, email, password } = req.body || {};

        if (
            typeof full_name !== "string" || !full_name.trim() ||
            typeof username !== "string" || !username.trim() ||
            typeof email !== "string" || !email.trim() ||
            typeof password !== "string" || !password
        ) {
            return res.status(400).json({
                success: false,
                message: "Required fields are missing"
            });
        }

        const user = await userService.createUser(req.body);

        res.status(201).json({
            success: true,
            message: "User created successfully",
            data: user
        });

    } catch (error) {
        next(error);
    }
};

// GET API
exports.getAllUsers = async (req, res, next) => {
    try {
        const users = await userService.getAllUsers();

        res.status(200).json({
            success: true,
            data: users
        });

    } catch (error) {
        next(error);
    }
};

// PUT API
exports.updateUser = async (req, res, next) => {
    try {
        const id = parseUserId(req.params.id);
        if (!id) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID"
            });
        }

        const { full_name, username, email } = req.body || {};

        if (
            typeof full_name !== "string" || !full_name.trim() ||
            typeof username !== "string" || !username.trim() ||
            typeof email !== "string" || !email.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Required fields are missing"
            });
        }

        const user = await userService.updateUser(id, req.body);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "User updated successfully",
            data: user
        });
    } catch (error) {
        next(error);
    }
};

// DELETE API
exports.deleteUser = async (req, res, next) => {
    try {
        const id = parseUserId(req.params.id);
        if (!id) {
            return res.status(400).json({
                success: false,
                message: "Invalid user ID"
            });
        }

        const deletedUser = await userService.deleteUser(id);

        if (!deletedUser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "User deleted successfully",
            data: deletedUser
        });
    } catch (error) {
        next(error);
    }
};
