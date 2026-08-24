import mariadb from 'mariadb';

class DatabaseService {
    public pool = mariadb.createPool({
        host: process.env.DATABASE_HOST,
        port: Number(process.env.DATABASE_PORT),
        user: process.env.DATABASE_USER,
        password: process.env.DATABASE_PASSWORD,
        database: process.env.DATABASE_NAME
    });

    public getConnection() {
        return this.pool.getConnection();
    }
}

export const databaseService = new DatabaseService();
export default databaseService;