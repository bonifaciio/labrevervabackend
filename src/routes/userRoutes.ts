import express from 'express';
import { getUsers, createUser, updateUser, deleteUser } from '../controllers/userController';
import { protect, authorize } from '../middleware/authMiddleware';
import { Role } from '../models/User';

const router = express.Router();

router.route('/')
  .get(protect, authorize(Role.Admin), getUsers)
  .post(protect, authorize(Role.Admin), createUser);

router.route('/:id')
  .put(protect, authorize(Role.Admin), updateUser)
  .delete(protect, authorize(Role.Admin), deleteUser);

export default router;
