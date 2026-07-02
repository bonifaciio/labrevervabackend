"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const reservationController_1 = require("../controllers/reservationController");
const authMiddleware_1 = require("../middleware/authMiddleware");
const User_1 = require("../models/User");
const router = express_1.default.Router();
router.route('/')
    .get(authMiddleware_1.protect, reservationController_1.getReservations)
    .post(authMiddleware_1.protect, (0, authMiddleware_1.authorize)(User_1.Role.Client, User_1.Role.Admin, User_1.Role.Operator), reservationController_1.createReservation);
router.route('/:id')
    .put(authMiddleware_1.protect, (0, authMiddleware_1.authorize)(User_1.Role.Admin, User_1.Role.Operator, User_1.Role.Client), reservationController_1.updateReservation)
    .delete(authMiddleware_1.protect, (0, authMiddleware_1.authorize)(User_1.Role.Admin, User_1.Role.Operator, User_1.Role.Client), reservationController_1.deleteReservation);
exports.default = router;
