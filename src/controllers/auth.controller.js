const authService = require("../services/auth.service");

async function login(req, res, next) {

    try {

        const { identifier, password } = req.body || {};

        if (
            typeof identifier !== "string" ||
            !identifier.trim() ||
            typeof password !== "string" ||
            !password
        ) {
            return res.status(400).json({
                success: false,
                message: "Username/email and password are required"
            });
        }

        const result = await authService.login(
            identifier.trim(),
            password
        );

        if (!result) {
            return res.status(401).json({
                success: false,
                message: "Invalid credentials or inactive account"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Login successful",
            data: result
        });

    } catch (error) {
        next(error);
    }
}

module.exports = {
    login
};
