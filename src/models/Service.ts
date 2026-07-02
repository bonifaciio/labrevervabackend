import mongoose, { Document, Schema } from 'mongoose';

export interface IService extends Document {
  nombre: string;
  descripcion: string;
  duracion: number; // in minutes
  precio: number;
  estado: boolean;
}

const serviceSchema = new Schema<IService>(
  {
    nombre: { type: String, required: true },
    descripcion: { type: String, required: true },
    duracion: { type: Number, required: true },
    precio: { type: Number, required: true },
    estado: { type: Boolean, default: true }
  },
  {
    timestamps: true
  }
);

const Service = mongoose.model<IService>('Service', serviceSchema);

export default Service;
