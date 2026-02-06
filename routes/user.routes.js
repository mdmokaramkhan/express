import express from 'express';
import { getUsers, getUser, createUser, updateUser, getUsersByIsActive, updateUserUsingEmail, deleteUser } from '../controllers/user.controller.js';
const router = express.Router();

router.get('/', getUsers);

router.get('/:id', getUser);

router.get('/isActive/:isActive', getUsersByIsActive);

router.post('/', createUser);

router.put('/:id', updateUser);

router.patch('/email', updateUserUsingEmail);

router.patch('/:id', (req, res) => {
    res.send(`Patch the user ${req.params.id}`);
});

router.delete('/', deleteUser);

export default router;
