import { getConnection } from "../database/connection.js";
import sql from 'mssql'

export const getAppointments = async (req, res) => {

    const pool =  await getConnection();
    const result = await pool.request().query('SELECT TOP(10) appointmentID, DATEADD(DAY, 1, [date]) as showDate, [subject], activity FROM appointments');
    res.json(result.recordset);
}

export const getAppointment = async (req, res) => {
    
    const pool =  await getConnection();
    const result = await pool.request()
    .input('appointmentID', sql.Int, req.params.id)
    .query('SELECT TOP(1) AppointmentID, DATEADD(DAY, 1, [date]) as showDate, [subject], activity FROM appointments WHERE AppointmentID = @appointmentID');

    if (result.rowsAffected[0] === 0)  {
        res.status(404).end();
    }
    res.json(result.recordset[0]);
}

export const deleteAppointment = async (req, res) => {
    
    const pool =  await getConnection();
    const result = await pool.request()
    .input('appointmentID', sql.Int, req.params.id)
    .query('DELETE appointments WHERE AppointmentID = @appointmentID');

    if (result.rowsAffected[0] === 0)  {
        res.status(404).end();
    }
    res.status(200).end();
}

export const deleteAppointments = async (req, res) => {
    
    const pool =  await getConnection();
    const result = await pool.request()
    .query('DELETE appointments');

    if (result.rowsAffected[0] === 0)  {
        res.status(404).end();
    }
    res.status(200).end();
}

export const addAppointment = async (req, res) => {

    const pool =  await getConnection();
    const result = await pool.request()
    .input('date', sql.Date, req.body.date)
    .input('subject', sql.VarChar, req.body.subject)
    .input('activity', sql.VarChar, req.body.activity)
    .query('INSERT INTO appointments ([date], [subject], activity) VALUES (@date, @subject, @activity)');

    const statusCode = result.rowsAffected[0] >= 1 ? 200 : 500;
    res.status(statusCode).end()   
}