import mongoose, { Document, Schema } from 'mongoose';
import bcrypt from 'bcrypt';

export enum Role {
  Admin = 'Administrador',
  Operator = 'Operador',
  Client = 'Cliente'
}

export interface IUser extends Document {
  nombre: string;
  apellido: string;
  email: string;
  telefono?: string;
  password?: string;
  rol: Role;
  estado: boolean;
  matchPassword(enteredPassword: string): Promise<boolean>;
}

const userSchema = new Schema<IUser>(
  {
    nombre: { type: String, required: true },
    apellido: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    telefono: { type: String },
    password: { type: String, required: true },
    rol: {
      type: String,
      enum: Object.values(Role),
      default: Role.Client
    },
    estado: { type: Boolean, default: true }
  },
  {
    timestamps: true
  }
);

userSchema.methods.matchPassword = async function (enteredPassword: string) {
  return await bcrypt.compare(enteredPassword, this.password || '');
};

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) {
    return;
  }
  if (this.password) {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
  }
});

const User = mongoose.model<IUser>('User', userSchema);

export default User;
