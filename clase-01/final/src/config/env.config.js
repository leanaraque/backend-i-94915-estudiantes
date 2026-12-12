// dotenv lee el archivo .env y copia cada línea a process.env.
import dotenv from "dotenv";

// quiet: true evita que dotenv imprima su propio aviso en la terminal.
// Sin esto, la primera línea de la salida sería "◇ injected env (2) from .env".
dotenv.config({ quiet: true });

// Los tres entornos que acepta el proyecto.
const ENVIRONMENTS = ["development", "production", "test"];

// Fail-Fast: si falta algo indispensable, la app se detiene al arrancar.
// ?. evita un error si PORT no existe; trim() quita espacios: "   " cuenta como vacío.
if (!process.env.PORT?.trim()) {
  throw new Error("La variable PORT es requerida. Revisa tu archivo .env");
}

// Todo lo que viene de process.env es texto: "8080", no 8080.
// Number lo convierte; si no es un número ("abc"), devuelve NaN.
const port = Number(process.env.PORT);
// Number.isInteger(NaN) es false, así que "abc" también entra en este if.
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error(`PORT debe ser un número entero entre 1 y 65535. Recibido: ${process.env.PORT}`);
}

if (!process.env.NODE_ENV?.trim()) {
  throw new Error("La variable NODE_ENV es requerida. Revisa tu archivo .env");
}

const nodeEnv = process.env.NODE_ENV.trim();
// includes devuelve true si el valor está en la lista.
if (!ENVIRONMENTS.includes(nodeEnv)) {
  throw new Error(`NODE_ENV debe ser development, production o test. Recibido: ${nodeEnv}`);
}

// Si llegamos hasta acá, la configuración es válida y el puerto ya es un número.
// El resto del proyecto usa config.port y config.nodeEnv, nunca process.env directo.
export const config = { port, nodeEnv };
