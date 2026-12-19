import { config } from "./config/env.config.js";
import { app } from "./app.js";

app.listen(config.port, (error) => {
  if (error) {
    console.log(`No se pudo iniciar el servidor: ${error.message}`);
    return;
  }
  console.log(`Entorno: ${config.nodeEnv}`);
  console.log(`Servidor escuchando en http://localhost:${config.port}`);
});
