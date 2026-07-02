import { Request, Response } from 'express';
import Service from '../models/Service';

export const getServices = async (req: Request, res: Response): Promise<void> => {
  try {
    const services = await Service.find({});
    res.json(services);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const createService = async (req: Request, res: Response): Promise<void> => {
  try {
    const { nombre, descripcion, duracion, precio, estado } = req.body;
    const service = new Service({
      nombre,
      descripcion,
      duracion,
      precio,
      estado
    });

    const createdService = await service.save();
    res.status(201).json(createdService);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const updateService = async (req: Request, res: Response): Promise<void> => {
  try {
    const { nombre, descripcion, duracion, precio, estado } = req.body;

    const service = await Service.findById(req.params.id);

    if (service) {
      service.nombre = nombre || service.nombre;
      service.descripcion = descripcion || service.descripcion;
      service.duracion = duracion || service.duracion;
      service.precio = precio || service.precio;
      if (estado !== undefined) {
        service.estado = estado;
      }

      const updatedService = await service.save();
      res.json(updatedService);
    } else {
      res.status(404).json({ message: 'Service not found' });
    }
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

export const deleteService = async (req: Request, res: Response): Promise<void> => {
  try {
    const service = await Service.findById(req.params.id);

    if (service) {
      await Service.deleteOne({ _id: service._id });
      res.json({ message: 'Service removed' });
    } else {
      res.status(404).json({ message: 'Service not found' });
    }
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};
