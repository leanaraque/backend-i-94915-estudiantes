// En ESM, las importaciones de archivos propios llevan "./" y la extensión .js.
// Sin la extensión, Node responde ERR_MODULE_NOT_FOUND.
// Se importa primero: si la configuración es inválida, la app se detiene antes de hacer nada.
import { config } from "./config/env.config.js";
import { app } from "./app.js";
import { ServiceManager } from "./managers/ServiceManager.js";

// Las comillas invertidas (template literal) permiten meter valores con ${...}.
console.log(`${app.name} · versión ${app.version}`);
// config.port ya es un número: env.config.js lo convirtió y lo validó.
console.log(`Entorno: ${config.nodeEnv} · Puerto: ${config.port}`);

// "new" crea una instancia: un ServiceManager con su propio arreglo vacío.
const manager = new ServiceManager();

// Los servicios de Spa Manantial, en el orden del catálogo: reciben los ids 1, 2, 3 y 4.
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

// available: false es un dato válido (la terapeuta está de licencia), no un campo faltante.
manager.addService({
  name: "Piedras calientes",
  description: "Masaje con piedras volcánicas templadas",
  duration: 75,
  price: 25000,
  category: "masajes",
  available: false,
});

// El servicio que agregaste en el Tu turno 1: recibe el id 4.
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
// Un id que no existe devuelve null, sin romper el programa.
console.log("Servicio 99:", manager.getServiceById(99));

// try/catch atrapa el error que lanza addService con throw.
// Sin try/catch, el programa se detendría en esta línea.
try {
  manager.addService({ name: "Hidratación facial", price: 12000 });
} catch (error) {
  // error.message es el texto que escribimos en new Error(...).
  console.log("Rechazado:", error.message);
}
