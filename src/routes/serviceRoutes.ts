import express from 'express';
import { getServices, createService, updateService, deleteService } from '../controllers/serviceController';
import { protect, authorize } from '../middleware/authMiddleware';
import { Role } from '../models/User';

const router = express.Router();

router.route('/')
  .get(getServices)
  .post(protect, authorize(Role.Admin), createService);

router.route('/:id')
  .put(protect, authorize(Role.Admin), updateService)
  .delete(protect, authorize(Role.Admin), deleteService);

export default router;
