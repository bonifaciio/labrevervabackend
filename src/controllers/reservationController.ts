import type { Request, Response } from 'express';
import Reservation from '../models/Reservation';

const isPastDate = (dateValue: string): boolean => {
  const [year, month, day] = dateValue.split('-').map(Number);

  if (!year || !month || !day) {
    return true;
  }

  const inputDate = new Date(year, month - 1, day);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return inputDate < today;
};

export const getReservations = async (req: Request, res: Response): Promise<void> => {
  try {
    const userRole = (req as any).user.rol;
    let reservations;

    if (userRole === 'Administrador' || userRole === 'Operador') {
      reservations = await Reservation.find({}).populate('cliente', 'nombre email').populate('servicio', 'nombre precio');
    } else {
      reservations = await Reservation.find({ cliente: (req as any).user._id }).populate('servicio', 'nombre precio');
    }
    
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const createReservation = async (req: Request, res: Response): Promise<void> => {
  try {
    const { cliente, servicio, fecha, hora, observaciones } = req.body;
    const user = (req as any).user;
    const canAssignClient = user.rol === 'Administrador' || user.rol === 'Operador';

    if (!fecha || isPastDate(fecha)) {
      res.status(400).json({ message: 'No se puede crear una reserva con fecha pasada' });
      return;
    }
    
    const reservation = new Reservation({
      cliente: canAssignClient && cliente ? cliente : user._id,
      servicio,
      fecha,
      hora,
      observaciones
    });

    const createdReservation = await reservation.save();
    res.status(201).json(createdReservation);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const updateReservation = async (req: Request, res: Response): Promise<void> => {
  try {
    const { estado, operadorAsignado, observaciones, fecha, hora } = req.body;

    if (fecha && isPastDate(fecha)) {
      res.status(400).json({ message: 'No se puede actualizar una reserva con fecha pasada' });
      return;
    }
    
    const reservation = await Reservation.findById(req.params.id);

    if (reservation) {
      if (estado) reservation.estado = estado;
      if (operadorAsignado) reservation.operadorAsignado = operadorAsignado;
      if (observaciones) reservation.observaciones = observaciones;
      if (fecha) reservation.fecha = fecha;
      if (hora) reservation.hora = hora;

      const updatedReservation = await reservation.save();
      res.json(updatedReservation);
    } else {
      res.status(404).json({ message: 'Reservation not found' });
    }
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const deleteReservation = async (req: Request, res: Response): Promise<void> => {
  try {
    const reservation = await Reservation.findById(req.params.id);

    if (reservation) {
      await Reservation.deleteOne({ _id: reservation._id });
      res.json({ message: 'Reservation removed' });
    } else {
      res.status(404).json({ message: 'Reservation not found' });
    }
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};
