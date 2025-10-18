import sql from 'mssql'

const dbSettings = {
    user: 'sa',
    password: 'P4$$w0rd',
    server: 'localhost',
    port: 52215,
    database: 'AppointmentsUMB',
    options: {
        encrypt: false,
        trustServerCertificate: true
    }
}

export const getConnection = async () => {
    try {
        const pool = await sql.connect(dbSettings);
        return pool;
    } catch (error) {
        console.error(error);
    }
}