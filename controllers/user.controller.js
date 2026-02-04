import { users } from '../db/users.js';

export const getUsers = (req, res) => {
    res.status(200).json({
        success: true,
        count: users.length,
        data: users
    });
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

export const createUser = (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) {
        return res.status(400).json({ message: 'Name and email are required' });
    }
    const user = { id: users.length + 1, name, email };
    users.push(user);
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
