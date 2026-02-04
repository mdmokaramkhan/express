import express from 'express';
import { getUsers, getUser, createUser, updateUser } from '../controllers/user.controller.js';
const router = express.Router();

router.get('/', getUsers);

router.get('/:id', getUser);

router.post('/', createUser);

router.put('/:id', updateUser);

router.patch('/:id', (req, res) => {
    res.send(`Patch the user ${req.params.id}`);
});

router.delete('/:id', (req, res) => {
    res.send(`Delete the user ${req.params.id}`);
});

export default router;
