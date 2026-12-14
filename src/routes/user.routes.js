const express = require("express");
const router = express.Router();

const userController = require("../controllers/user.controller");

const {
    authenticateToken,
    requireAdmin
} = require("../middleware/auth.middleware");

router.use(authenticateToken);

router.post("/", requireAdmin, userController.createUser);

router.get("/", userController.getAllUsers);

router.put("/:id", userController.updateUser);

router.delete("/:id", requireAdmin, userController.deleteUser);

module.exports = router;
