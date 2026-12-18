const REQUIRED_FIELDS = ["name", "description", "duration", "price", "category", "available"];

export class ServiceManager {
  constructor() {
    this.services = [];
    this.nextId = 1;
  }

  getServices() {
    return this.services;
  }

  getServiceById(id) {
    const service = this.services.find((s) => s.id === id);
    if (!service) return null;
    return service;
  }

  addService(serviceData) {
    const missing = REQUIRED_FIELDS.filter((field) => serviceData[field] === undefined);
    if (missing.length > 0) {
      throw new Error(`Faltan campos obligatorios: ${missing.join(", ")}`);
    }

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
    this.nextId++;
    return newService;
  }
}
