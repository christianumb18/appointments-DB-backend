import { Router } from "express";
import {
  getAppointments,
  getAppointment,
  deleteAppointment,
  addAppointment,
  deleteAppointments
} from "../controllers/appointments.controllers.js";

const router = Router();

router.get("/api/appointments", getAppointments);

router.get("/api/appointments/:id", getAppointment);

router.post("/api/appointments", addAppointment);

router.delete("/api/appointments/:id", deleteAppointment);

router.delete("/api/appointments", deleteAppointments);

export default router;
