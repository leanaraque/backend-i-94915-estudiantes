// Express es una librería: no viene con Node.js, la descargó "npm install express@5".
// Se importa sin "./" porque está en node_modules, no es un archivo nuestro.
import express from "express";
// Nuestro ServiceManager de la Clase 1: no cambia nada. Express solo lo "atiende" por HTTP.
import { ServiceManager } from "./managers/ServiceManager.js";

// express() crea la aplicación: el "recepcionista" que va a recibir los pedidos.
// "export" para que server.js la pueda importar y prenderla.
export const app = express();
// UNA sola instancia del catálogo para todos los pedidos.
// Si la creáramos dentro de cada ruta, cada pedido empezaría con un catálogo vacío.
const serviceManager = new ServiceManager();

// El catálogo inicial del spa. Son los mismos cuatro servicios de la Clase 1:
// antes se cargaban en server.js; ahora server.js solo prende el servidor.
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

// Un middleware: una función que se ejecuta en TODOS los pedidos, antes de las rutas.
// Este anota en la terminal cada pedido que llega, como el cuaderno de la recepción.
// req (request) = el pedido que llegó. res (response) = la respuesta que vamos a mandar.
app.use((req, res, next) => {
  // req.method es el método (GET, POST...) y req.url la dirección pedida (/api/services).
  console.log(`${req.method} ${req.url}`);
  // next() significa "listo, sigue con lo que corresponde". Sin next(), el pedido queda
  // esperando para siempre y el navegador se queda cargando.
  next();
});

// Otro middleware, este viene con Express. Cuando un pedido trae datos en JSON
// (con el encabezado Content-Type: application/json), los convierte en un objeto
// y los deja en req.body. Sin esta línea, req.body llega vacío (undefined).
// Va antes de las rutas: Express ejecuta todo en el orden en que está escrito.
app.use(express.json());

// Una ruta: "cuando llegue un GET a /api/services, ejecuta esta función".
app.get("/api/services", (req, res) => {
  // Lo que va después del "?" en la URL es la query: /api/services?category=faciales.
  // req.query.category vale "faciales". Si la URL no trae category, vale undefined.
  const category = req.query.category;
  // "let" y no "const": la variable puede cambiar si hay que filtrar.
  // Le pedimos los datos al ServiceManager: la ruta no sabe cómo se guardan.
  let services = serviceManager.getServices();

  // Solo filtramos si vino una categoría. Sin category, se devuelve todo.
  if (category) {
    // filter se queda con los servicios de esa categoría (Clase 1).
    // Si ninguno coincide, devuelve un arreglo vacío: eso también es una respuesta 200.
    services = services.filter((service) => service.category === category);
  }

  // status(200) = "salió bien". json(...) arma la respuesta en JSON y la envía.
  // status solo no envía nada: hace falta json (o send) para que la respuesta salga.
  // "return" corta la función acá: después de responder no se hace nada más.
  return res.status(200).json({ status: "success", payload: services });
});

// ":sid" es un parámetro de ruta: un lugar variable en la dirección.
// En /api/services/3, req.params.sid vale "3". En /api/services/abc, vale "abc".
app.get("/api/services/:sid", (req, res) => {
  // Lo que viene en la URL siempre es texto: "3", no 3. Number lo convierte.
  // Hace falta porque getServiceById compara con ===, y 3 === "3" es false.
  const id = Number(req.params.sid);
  // Lo mismo que hicimos con PORT en la Clase 1: Number("abc") da NaN,
  // y NaN no es un entero. Tampoco aceptamos 0 ni negativos.
  if (!Number.isInteger(id) || id <= 0) {
    // 400 = "me pediste mal": el error está en el pedido, no en nuestro servidor.
    return res.status(400).json({ status: "error", message: "El id debe ser un número entero positivo" });
  }

  // getServiceById devuelve el servicio, o null si no lo encuentra (Clase 1).
  const service = serviceManager.getServiceById(id);
  if (!service) {
    // 404 = "pediste bien, pero eso no existe".
    return res.status(404).json({ status: "error", message: `No existe un servicio con id ${id}` });
  }

  return res.status(200).json({ status: "success", payload: service });
});

// Mismo camino que el GET, otro método: POST significa "crear".
// El método y la dirección juntos dicen qué hacer: GET /api/services lista, POST /api/services crea.
app.post("/api/services", (req, res) => {
  // Si el pedido no trajo datos, o no avisó que son JSON (falta el Content-Type),
  // express.json no completa req.body y queda undefined.
  if (!req.body) {
    return res.status(400).json({ status: "error", message: "Faltan los datos del servicio en formato JSON" });
  }

  // addService lanza un error (throw) si falta un campo. try/catch lo atrapa
  // para responder un 400 con el mensaje, en lugar de que el pedido falle.
  try {
    // El id no viene en el body: lo pone el ServiceManager.
    const newService = serviceManager.addService(req.body);
    // 201 = "creado". Devolvemos el servicio nuevo, con su id, para que el cliente lo sepa.
    return res.status(201).json({ status: "success", payload: newService });
  } catch (error) {
    // error.message es el texto del throw: "Faltan campos obligatorios: ...".
    return res.status(400).json({ status: "error", message: error.message });
  }
});
