// Primero la configuración: si al .env le falta algo, la app se detiene acá (Fail-Fast, Clase 1).
import { config } from "./config/env.config.js";
// La aplicación de Express que armamos en app.js.
import { app } from "./app.js";

// Se borraron las pruebas de la Clase 1 (console.log del catálogo, del servicio 3 y 99,
// y el try/catch de la Hidratación facial): ahora los servicios se piden por HTTP.
// listen "prende" el servidor: se queda escuchando pedidos en el puerto del .env (8080).
// El programa ya no termina solo: la terminal queda ocupada esperando pedidos. Se corta con Ctrl + C.
app.listen(config.port, (error) => {
  // Si el puerto está ocupado (por ejemplo, otra terminal con el servidor prendido),
  // Express avisa el error acá en vez de decir que arrancó.
  if (error) {
    console.log(`No se pudo iniciar el servidor: ${error.message}`);
    return;
  }
  console.log(`Entorno: ${config.nodeEnv}`);
  // localhost = "esta misma computadora". Es la dirección para probar desde el navegador.
  console.log(`Servidor escuchando en http://localhost:${config.port}`);
});
