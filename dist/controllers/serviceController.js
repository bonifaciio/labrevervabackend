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
exports.deleteService = exports.updateService = exports.createService = exports.getServices = void 0;
const Service_1 = __importDefault(require("../models/Service"));
const getServices = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const services = yield Service_1.default.find({});
        res.json(services);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});
exports.getServices = getServices;
const createService = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { nombre, descripcion, duracion, precio, estado } = req.body;
        const service = new Service_1.default({
            nombre,
            descripcion,
            duracion,
            precio,
            estado
        });
        const createdService = yield service.save();
        res.status(201).json(createdService);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});
exports.createService = createService;
const updateService = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { nombre, descripcion, duracion, precio, estado } = req.body;
        const service = yield Service_1.default.findById(req.params.id);
        if (service) {
            service.nombre = nombre || service.nombre;
            service.descripcion = descripcion || service.descripcion;
            service.duracion = duracion || service.duracion;
            service.precio = precio || service.precio;
            if (estado !== undefined) {
                service.estado = estado;
            }
            const updatedService = yield service.save();
            res.json(updatedService);
        }
        else {
            res.status(404).json({ message: 'Service not found' });
        }
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});
exports.updateService = updateService;
const deleteService = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const service = yield Service_1.default.findById(req.params.id);
        if (service) {
            yield Service_1.default.deleteOne({ _id: service._id });
            res.json({ message: 'Service removed' });
        }
        else {
            res.status(404).json({ message: 'Service not found' });
        }
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
});
exports.deleteService = deleteService;
