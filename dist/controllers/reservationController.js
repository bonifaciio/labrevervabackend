"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteReservation = exports.updateReservation = exports.createReservation = exports.getReservations = void 0;
const Reservation_1 = __importDefault(require("../models/Reservation"));
const isPastDate = (dateValue) => {
    const [year, month, day] = dateValue.split('-').map(Number);
    if (!year || !month || !day) {
        return true;
    }
    const inputDate = new Date(year, month - 1, day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return inputDate < today;
};
const getReservations = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const userRole = req.user.rol;
        let reservations;
        if (userRole === 'Administrador' || userRole === 'Operador') {
            reservations = yield Reservation_1.default.find({}).populate('cliente', 'nombre email').populate('servicio', 'nombre precio');
        }
        else {
            reservations = yield Reservation_1.default.find({ cliente: req.user._id }).populate('servicio', 'nombre precio');
        }
        res.json(reservations);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});
exports.getReservations = getReservations;
const createReservation = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { cliente, servicio, fecha, hora, observaciones } = req.body;
        const user = req.user;
        const canAssignClient = user.rol === 'Administrador' || user.rol === 'Operador';
        if (!fecha || isPastDate(fecha)) {
            res.status(400).json({ message: 'No se puede crear una reserva con fecha pasada' });
            return;
        }
        const reservation = new Reservation_1.default({
            cliente: canAssignClient && cliente ? cliente : user._id,
            servicio,
            fecha,
            hora,
            observaciones
        });
        const createdReservation = yield reservation.save();
        res.status(201).json(createdReservation);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});
exports.createReservation = createReservation;
const updateReservation = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { estado, operadorAsignado, observaciones, fecha, hora } = req.body;
        if (fecha && isPastDate(fecha)) {
            res.status(400).json({ message: 'No se puede actualizar una reserva con fecha pasada' });
            return;
        }
        const reservation = yield Reservation_1.default.findById(req.params.id);
        if (reservation) {
            if (estado)
                reservation.estado = estado;
            if (operadorAsignado)
                reservation.operadorAsignado = operadorAsignado;
            if (observaciones)
                reservation.observaciones = observaciones;
            if (fecha)
                reservation.fecha = fecha;
            if (hora)
                reservation.hora = hora;
            const updatedReservation = yield reservation.save();
            res.json(updatedReservation);
        }
        else {
            res.status(404).json({ message: 'Reservation not found' });
        }
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});
exports.updateReservation = updateReservation;
const deleteReservation = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const reservation = yield Reservation_1.default.findById(req.params.id);
        if (reservation) {
            yield Reservation_1.default.deleteOne({ _id: reservation._id });
            res.json({ message: 'Reservation removed' });
        }
        else {
            res.status(404).json({ message: 'Reservation not found' });
        }
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});
exports.deleteReservation = deleteReservation;
