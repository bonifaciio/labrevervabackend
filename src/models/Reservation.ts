import mongoose, { Document, Schema } from 'mongoose';

export enum ReservationStatus {
  Pending = 'Pendiente',
  Confirmed = 'Confirmada',
  Cancelled = 'Cancelada',
  Completed = 'Finalizada'
}

export interface IReservation extends Document {
  cliente: mongoose.Types.ObjectId;
  servicio: mongoose.Types.ObjectId;
  fecha: Date;
  hora: string;
  observaciones?: string;
  estado: ReservationStatus;
  operadorAsignado?: mongoose.Types.ObjectId;
}

const reservationSchema = new Schema<IReservation>(
  {
    cliente: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    servicio: { type: Schema.Types.ObjectId, ref: 'Service', required: true },
    fecha: { type: Date, required: true },
    hora: { type: String, required: true },
    observaciones: { type: String },
    estado: {
      type: String,
      enum: Object.values(ReservationStatus),
      default: ReservationStatus.Pending
    },
    operadorAsignado: { type: Schema.Types.ObjectId, ref: 'User' }
  },
  {
    timestamps: true
  }
);

const Reservation = mongoose.model<IReservation>('Reservation', reservationSchema);

export default Reservation;
