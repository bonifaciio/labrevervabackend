"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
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
const mongoose_1 = __importDefault(require("mongoose"));
const dotenv_1 = __importDefault(require("dotenv"));
const User_1 = __importStar(require("./models/User"));
const Service_1 = __importDefault(require("./models/Service"));
dotenv_1.default.config();
const seed = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield mongoose_1.default.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/reservapro');
        console.log('MongoDB Connected');
        // Eliminar usuarios existentes con estos emails para evitar duplicados
        yield User_1.default.deleteMany({ email: { $in: ['admin@villamar.com', 'operador@villamar.com', 'cliente@villamar.com'] } });
        // Crear Administrador
        yield User_1.default.create({
            nombre: 'Admin',
            apellido: 'Villa Mar',
            email: 'admin@villamar.com',
            password: 'admin123',
            rol: User_1.Role.Admin,
            estado: true,
        });
        // Crear Operador
        yield User_1.default.create({
            nombre: 'Operador',
            apellido: 'Villa Mar',
            email: 'operador@villamar.com',
            password: 'operador123',
            rol: User_1.Role.Operator,
            estado: true,
        });
        // Crear Cliente de prueba
        yield User_1.default.create({
            nombre: 'Cliente',
            apellido: 'Prueba',
            email: 'cliente@villamar.com',
            password: 'cliente123',
            rol: User_1.Role.Client,
            estado: true,
        });
        console.log('✅ Usuarios creados:');
        console.log('   Admin:    admin@villamar.com     / admin123');
        console.log('   Operador: operador@villamar.com  / operador123');
        console.log('   Cliente:  cliente@villamar.com   / cliente123');
        const baseServices = [
            {
                nombre: 'Mesa para 2 personas',
                descripcion: 'Mesa íntima para parejas o visitas pequeñas',
                duracion: 90,
                precio: 0,
                estado: true,
            },
            {
                nombre: 'Mesa para 4 personas',
                descripcion: 'Mesa estándar para cuatro comensales',
                duracion: 120,
                precio: 0,
                estado: true,
            },
            {
                nombre: 'Mesa familiar (6 personas)',
                descripcion: 'Mesa amplia para familias o grupos medianos',
                duracion: 150,
                precio: 0,
                estado: true,
            },
            {
                nombre: 'Mesa grande (8 personas)',
                descripcion: 'Mesa amplia para celebraciones y grupos grandes',
                duracion: 180,
                precio: 0,
                estado: true,
            },
            {
                nombre: 'Mesa VIP frente al mar',
                descripcion: 'Ubicación preferente con ambiente especial',
                duracion: 180,
                precio: 0,
                estado: true,
            },
        ];
        for (const service of baseServices) {
            yield Service_1.default.updateOne({ nombre: service.nombre }, { $setOnInsert: service, $set: { descripcion: service.descripcion, duracion: service.duracion, precio: service.precio, estado: service.estado } }, { upsert: true });
        }
        console.log('✅ Servicios base sincronizados');
        process.exit(0);
    }
    catch (error) {
        console.error('❌ Error en seed:', error);
        process.exit(1);
    }
});
seed();
