import fs from 'fs';
import path from 'path';
import jwt from 'jsonwebtoken';

function getJwtSecret() {
    if (process.env.JWT_SECRET) {
        return process.env.JWT_SECRET;
    }

    try {
        process.loadEnvFile(path.join(import.meta.dirname, '../.env'));
        if (process.env.JWT_SECRET) {
            return process.env.JWT_SECRET;
        }
    } catch {
        // Ignore if .env does not exist
    }



    return 'family-watchlist-secret';
}

export function signToken(payload) {
    return jwt.sign(payload, getJwtSecret(), { expiresIn: "1d" });
}

export function verifyToken(token) {
    try {
        return jwt.verify(token, getJwtSecret());
    } catch (error) {
        return null;
    }
}