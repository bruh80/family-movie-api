import express from 'express';
import { findByUsername } from '../utils/db.js';
import bcrypt from 'bcryptjs';
import { signToken } from '../utils/jwt.js';

const router = express.Router();
router.post('/api/auth/login' , async (req, res) => {
    const {username , password} = req.body || {};
    if(!username||!password){
        return res.status(400).json({error : "email and password are required"});
    }

    const user = findByUsername(username);
    if (!user) {
        return res.status(401).json({ error: "Invalid credentials." });
    }
  
    const match = await bcrypt.compare(password, user.passwordHash);
    if(!match){
        return res.status(401).json({ error: "Invalid username or password." });
    };
    const token = signToken({
        id : user.id,
        name : user.name,
        username : user.username,
        role : user.role,
    });
    return res.status(200).json({token})
});


export default router;