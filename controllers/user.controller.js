import { users } from '../db/users.js';
import User from '../db/models/user.js';

export const getUsers = async (req, res) => {
    try {
        const users = await User.find({ isActive: true, age: { $gt: 16 } }).sort({ name: 1 }).limit(10).skip(10);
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

export const getUsersByIsActive = async (req, res) => {
    try {
        const { isActive } = req.params;
        const users = await User.find({isActive: isActive}).sort({ name: 1 });
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export const createUser = async (req, res) => {
    const { name, email, password, role, isActive } = req.body;
    if (!name || !email) {
        return res.status(400).json({ message: 'Name and email are required' });
    }
    const user = await User.create({ name, email, password, role, isActive });
    res.status(201).json(user);
}

export const updateUser = async (req, res) => {
    const { id } = req.params;
    const { name, email, password, role, isActive } = req.body;
    const user = await User.findByIdAndUpdate(id, { name, email, password, role, isActive }, { new: true });
    res.status(200).json(user);
}

export const deleteUser = async (req, res) => {
    const { email } = req.body;
    const user = await User.findOneAndDelete({ email: email });
    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json(user);
}

export const updateUserUsingEmail = async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOneAndUpdate({ email: email }, { password }, { new: true });
    res.status(200).json(user);
}
