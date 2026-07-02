"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const serviceController_1 = require("../controllers/serviceController");
const authMiddleware_1 = require("../middleware/authMiddleware");
const User_1 = require("../models/User");
const router = express_1.default.Router();
router.route('/')
    .get(serviceController_1.getServices)
    .post(authMiddleware_1.protect, (0, authMiddleware_1.authorize)(User_1.Role.Admin), serviceController_1.createService);
router.route('/:id')
    .put(authMiddleware_1.protect, (0, authMiddleware_1.authorize)(User_1.Role.Admin), serviceController_1.updateService)
    .delete(authMiddleware_1.protect, (0, authMiddleware_1.authorize)(User_1.Role.Admin), serviceController_1.deleteService);
exports.default = router;
