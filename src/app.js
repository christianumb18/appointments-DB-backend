import express from 'express';
import appointmentsRoutes from './routes/appointments.routes.js'

const app = express();

app.use(express.json());
app.use(appointmentsRoutes);

export default app;