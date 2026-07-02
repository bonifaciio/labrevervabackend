import express from 'express';
import { getReservations, createReservation, updateReservation, deleteReservation } from '../controllers/reservationController';
import { protect, authorize } from '../middleware/authMiddleware';
import { Role } from '../models/User';

const router = express.Router();

router.route('/')
  .get(protect, getReservations)
  .post(protect, authorize(Role.Client, Role.Admin, Role.Operator), createReservation);

router.route('/:id')
  .put(protect, authorize(Role.Admin, Role.Operator, Role.Client), updateReservation)
  .delete(protect, authorize(Role.Admin, Role.Operator, Role.Client), deleteReservation);

export default router;
