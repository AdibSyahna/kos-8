export interface LoginCredentials {
    user: string;
    password: string;
}

export interface RegisterData extends LoginCredentials {
    name?: string;
}

export interface AuthResponse {
    user: User;
    token: string;
    expiresInSeconds: number;
}

interface User {
    id: string;
    name: string;
    password: string;
    [key: string]: unknown;
}

import databaseService from '@/services/db.service';
import jwtService from '@/services/jwt.service';
import bcrypt from 'bcrypt';

class AuthService {
    public async login(credentials: LoginCredentials): Promise<AuthResponse> {
        const Connection = await databaseService.getConnection();
        const User = credentials.user;

        const Query = /*sql*/`SELECT id, name, password FROM users WHERE name = ?`;
        const Values = [User];

        const Rows = await Connection.query(Query, Values);
        Connection.release();

        if (Rows.length === 0) {
            throw new Error('Invalid credentials');
        } else {
            const user = Rows[0] as User;
            if (!(await bcrypt.compare(credentials.password, user.password))) {
                throw new Error('Invalid credentials');
            }
            const { token, expiresInSeconds } = jwtService.getAccessToken(user.id, user.name);
            return { user, token, expiresInSeconds };
        }
    }
}

export const authService = new AuthService();
export default authService;
