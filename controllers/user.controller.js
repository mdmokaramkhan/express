import { users } from '../db/users.js';
import User from '../db/models/user.js';

export const getUsers = async (req, res) => {
    try {
        const users = await User.find({isActive: true}).sort({ name: 1 });
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export const getUser = (req, res) => {
    const { id, name } = req.params;
    console.log(id, name);
    if (!id) {
        return res.status(400).json({ message: 'ID is required' });
    }
    const user = users.find(user => user.id == id);
    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
}

export const createUser = async (req, res) => {
    const { name, email, password, role, isActive } = req.body;
    if (!name || !email) {
        return res.status(400).json({ message: 'Name and email are required' });
    }
    const user = await User.create({ name, email, password, role, isActive });
    res.status(201).json(user);
}

export const updateUser = (req, res) => {
    const { id } = req.params;
    const user = users.find(user => user.id == id);
    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }
    const { name, email } = req.body;
    if (!name || !email) {
        return res.status(400).json({ message: 'Name and email are required' });
    }
    user.name = name;
    user.email = email;
    res.json(user);
}

export const deleteUser = (req, res) => {
    const { id } = req.params;
    const user = users.find(user => user.id == id);
    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }
    users.slice(users.indexOf(user), 1);
    res.status(200).json({
        success: true,
        count: users.length,
        data: users
    });
}
