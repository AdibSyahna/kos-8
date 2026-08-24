const fs = require('fs/promises');
const path = require('path');
const mariadb = require('mariadb');
const dotenv = require('dotenv');
dotenv.config({ path: path.join(__dirname, '.env') });


const MigrationOrderList = [
    'create.users.sql',
    'insert.users.sql'
];

async function migrate() {
    const ddlDirectory = path.join(__dirname, 'ddl');

    const connection = await mariadb.createConnection({
        host: process.env.DATABASE_HOST || 'localhost',
        port: Number(process.env.DATABASE_PORT || 3306),
        user: process.env.DATABASE_USER,
        password: process.env.DATABASE_PASSWORD,
        database: process.env.DATABASE_NAME,
        multipleStatements: true,
    });

    try {
        for (let i = 0; i < MigrationOrderList.length; i++) {
            const file = MigrationOrderList[i];
            const sql = await fs.readFile(path.join(ddlDirectory, file), 'utf8');
            if (sql.trim()) {
                console.log(`Executing ${file}`);
                await connection.query(sql);
            }
        }
    } finally {
        await connection.end();
    }
}

migrate()
    .catch((error) => {
        console.error('Migration failed:', error);
        process.exitCode = 1;
    })
    .then(() => console.log("Migration finished."));
