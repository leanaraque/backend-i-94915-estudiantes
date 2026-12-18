import { config } from "./config/env.config.js";
import { app } from "./app.js";
import { ServiceManager } from "./managers/ServiceManager.js";

console.log(`${app.name} · versión ${app.version}`);
console.log(`Entorno: ${config.nodeEnv} · Puerto: ${config.port}`);

const manager = new ServiceManager();

manager.addService({
  name: "Masaje relajante",
  description: "Masaje corporal completo con aceites tibios",
  duration: 60,
  price: 18000,
  category: "masajes",
  available: true,
});

manager.addService({
  name: "Masaje descontracturante",
  description: "Trabajo profundo en espalda, cuello y hombros",
  duration: 50,
  price: 20000,
  category: "masajes",
  available: true,
});

manager.addService({
  name: "Piedras calientes",
  description: "Masaje con piedras volcánicas templadas",
  duration: 75,
  price: 25000,
  category: "masajes",
  available: false,
});

manager.addService({
  name: "Limpieza facial profunda",
  description: "Limpieza, extracción y mascarilla según tipo de piel",
  duration: 45,
  price: 16000,
  category: "faciales",
  available: true,
});

console.log("Catálogo:", manager.getServices());
console.log("Servicio 3:", manager.getServiceById(3));
console.log("Servicio 99:", manager.getServiceById(99));

try {
  manager.addService({ name: "Hidratación facial", price: 12000 });
} catch (error) {
  console.log("Rechazado:", error.message);
}
