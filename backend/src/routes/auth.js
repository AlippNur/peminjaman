const express = require("express");
const router = express.Router();
const userController = require("../controllers/userControllers");

// LOGIN
router.post("/login", userController.login);

// REGISTER
router.post("/register", userController.register);

// USER CRUD
router.get("/users", userController.index);
router.post("/users", userController.storeUser);
router.get("/users/:id", userController.showUser);
router.put("/users/:id", userController.updateUser);
router.delete("/users/:id", userController.destroyUser);

module.exports = router;
