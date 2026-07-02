import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User, { Role } from './models/User';
import Service from './models/Service';

dotenv.config();

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/reservapro');
    console.log('MongoDB Connected');

    // Eliminar usuarios existentes con estos emails para evitar duplicados
    await User.deleteMany({ email: { $in: ['admin@villamar.com', 'operador@villamar.com', 'cliente@villamar.com'] } });

    // Crear Administrador
    await User.create({
      nombre: 'Admin',
      apellido: 'Villa Mar',
      email: 'admin@villamar.com',
      password: 'admin123',
      rol: Role.Admin,
      estado: true,
    });

    // Crear Operador
    await User.create({
      nombre: 'Operador',
      apellido: 'Villa Mar',
      email: 'operador@villamar.com',
      password: 'operador123',
      rol: Role.Operator,
      estado: true,
    });

    // Crear Cliente de prueba
    await User.create({
      nombre: 'Cliente',
      apellido: 'Prueba',
      email: 'cliente@villamar.com',
      password: 'cliente123',
      rol: Role.Client,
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
      await Service.updateOne(
        { nombre: service.nombre },
        { $setOnInsert: service, $set: { descripcion: service.descripcion, duracion: service.duracion, precio: service.precio, estado: service.estado } },
        { upsert: true }
      );
    }

    console.log('✅ Servicios base sincronizados');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error en seed:', error);
    process.exit(1);
  }
};

seed();
