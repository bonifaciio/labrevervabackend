"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const userController_1 = require("../controllers/userController");
const authMiddleware_1 = require("../middleware/authMiddleware");
const User_1 = require("../models/User");
const router = express_1.default.Router();
router.route('/')
    .get(authMiddleware_1.protect, (0, authMiddleware_1.authorize)(User_1.Role.Admin), userController_1.getUsers)
    .post(authMiddleware_1.protect, (0, authMiddleware_1.authorize)(User_1.Role.Admin), userController_1.createUser);
router.route('/:id')
    .put(authMiddleware_1.protect, (0, authMiddleware_1.authorize)(User_1.Role.Admin), userController_1.updateUser)
    .delete(authMiddleware_1.protect, (0, authMiddleware_1.authorize)(User_1.Role.Admin), userController_1.deleteUser);
exports.default = router;
