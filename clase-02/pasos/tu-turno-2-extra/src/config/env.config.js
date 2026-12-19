import dotenv from "dotenv";

dotenv.config({ quiet: true });

const ENVIRONMENTS = ["development", "production", "test"];

if (!process.env.PORT?.trim()) {
  throw new Error("La variable PORT es requerida. Revisa tu archivo .env");
}

const port = Number(process.env.PORT);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error(`PORT debe ser un número entero entre 1 y 65535. Recibido: ${process.env.PORT}`);
}

if (!process.env.NODE_ENV?.trim()) {
  throw new Error("La variable NODE_ENV es requerida. Revisa tu archivo .env");
}

const nodeEnv = process.env.NODE_ENV.trim();
if (!ENVIRONMENTS.includes(nodeEnv)) {
  throw new Error(`NODE_ENV debe ser development, production o test. Recibido: ${nodeEnv}`);
}

export const config = { port, nodeEnv };
