import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import ms from 'ms';

export type JWTPayload = { id: string, user: string };


class JWTService {
    private readonly KEY: string = process.env.JWT_SECRET_KEY || "SECRET";
    private readonly MAX_AGE: string = process.env.JWT_MAX_AGE || "15m";

    public getKey(id: string, password: string, credential: string): string {
        const rawKey = id + password + credential;
        const key = this.hashHmacSha256(rawKey);
        return key;
    }

    public verifyToken(token: string): JWTPayload | null {
        try {
            const Payload = jwt.verify(token, this.KEY);
            if (typeof Payload === "string") return null;
            else return Payload as JWTPayload;
        } catch {
            // Expired or invalid token 
            return null;
        }
    }

    public getAccessToken(id: string, user: string): { token: string, expiresInSeconds: number } {
        const tokenPayload: JWTPayload = { id, user };
        const lifeSpan = <ms.StringValue>this.MAX_AGE;
        const lifeSpanSeconds = ms(lifeSpan) / 1000;
        const accessToken = jwt.sign(tokenPayload, this.KEY, { expiresIn: lifeSpan });
        return { token: accessToken, expiresInSeconds: lifeSpanSeconds };
    }

    private hashHmacSha256(data: crypto.BinaryLike): string {
        return crypto
            .createHmac('sha256', this.KEY)
            .update(data)
            .digest('hex');
    }
}

export const jwtService = new JWTService();
export default jwtService;