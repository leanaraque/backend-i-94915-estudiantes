import express from "express";
import { ServiceManager } from "./managers/ServiceManager.js";

export const app = express();
const serviceManager = new ServiceManager();

serviceManager.addService({
  name: "Masaje relajante",
  description: "Masaje corporal completo con aceites tibios",
  duration: 60,
  price: 18000,
  category: "masajes",
  available: true,
});

serviceManager.addService({
  name: "Masaje descontracturante",
  description: "Trabajo profundo en espalda, cuello y hombros",
  duration: 50,
  price: 20000,
  category: "masajes",
  available: true,
});

serviceManager.addService({
  name: "Piedras calientes",
  description: "Masaje con piedras volcánicas templadas",
  duration: 75,
  price: 25000,
  category: "masajes",
  available: false,
});

serviceManager.addService({
  name: "Limpieza facial profunda",
  description: "Limpieza, extracción y mascarilla según tipo de piel",
  duration: 45,
  price: 16000,
  category: "faciales",
  available: true,
});

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.use(express.json());

app.get("/api/services", (req, res) => {
  const category = req.query.category;
  const available = req.query.available;
  let services = serviceManager.getServices();

  if (category) {
    services = services.filter((service) => service.category === category);
  }

  if (available === "true") {
    services = services.filter((service) => service.available === true);
  } else if (available === "false") {
    services = services.filter((service) => service.available === false);
  } else if (available !== undefined) {
    return res.status(400).json({ status: "error", message: "available debe ser true o false" });
  }

  return res.status(200).json({ status: "success", payload: services });
});

app.get("/api/services/:sid", (req, res) => {
  const id = Number(req.params.sid);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ status: "error", message: "El id debe ser un número entero positivo" });
  }

  const service = serviceManager.getServiceById(id);
  if (!service) {
    return res.status(404).json({ status: "error", message: `No existe un servicio con id ${id}` });
  }

  return res.status(200).json({ status: "success", payload: service });
});

app.post("/api/services", (req, res) => {
  if (!req.body) {
    return res.status(400).json({ status: "error", message: "Faltan los datos del servicio en formato JSON" });
  }

  try {
    const newService = serviceManager.addService(req.body);
    return res.status(201).json({ status: "success", payload: newService });
  } catch (error) {
    return res.status(400).json({ status: "error", message: error.message });
  }
});
