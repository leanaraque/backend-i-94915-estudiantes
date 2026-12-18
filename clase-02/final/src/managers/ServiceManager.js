// Los seis campos que pide la pre-entrega. El id no está: lo genera la clase.
const REQUIRED_FIELDS = ["name", "description", "duration", "price", "category", "available"];

// "export" hace que otro archivo pueda escribir:
// import { ServiceManager } from "./managers/ServiceManager.js";
export class ServiceManager {
  // El constructor se ejecuta una vez, cuando hacemos "new ServiceManager()".
  constructor() {
    // Los servicios viven en memoria: al terminar el programa, se pierden.
    this.services = [];
    // Contador para el próximo id. Sube solo cuando se agrega un servicio válido.
    this.nextId = 1;
  }

  // Devuelve el arreglo completo de servicios.
  getServices() {
    return this.services;
  }

  getServiceById(id) {
    // find devuelve el primer servicio que cumple la condición, o undefined si no hay ninguno.
    // === compara también el tipo: el número 3 no es igual al texto "3".
    const service = this.services.find((s) => s.id === id);
    // La pre-entrega pide null cuando no existe, por eso no devolvemos undefined.
    if (!service) return null;
    return service;
  }

  addService(serviceData) {
    // filter se queda con los campos que NO vinieron.
    // Se compara con undefined a propósito: false (no disponible) y 0 son valores válidos.
    // Con "!serviceData[field]", un servicio con available: false se rechazaría por error.
    const missing = REQUIRED_FIELDS.filter((field) => serviceData[field] === undefined);
    if (missing.length > 0) {
      // throw corta la ejecución del método: el servicio incompleto nunca se guarda.
      // join arma un texto con los campos faltantes separados por coma.
      throw new Error(`Faltan campos obligatorios: ${missing.join(", ")}`);
    }

    // Armamos el servicio campo por campo. Si alguien manda un id desde afuera,
    // se ignora: el id siempre sale del contador.
    const newService = {
      id: this.nextId,
      name: serviceData.name,
      description: serviceData.description,
      duration: serviceData.duration,
      price: serviceData.price,
      category: serviceData.category,
      available: serviceData.available,
    };
    this.services.push(newService);
    // El contador sube recién cuando el servicio se guardó.
    this.nextId++;
    return newService;
  }
}
