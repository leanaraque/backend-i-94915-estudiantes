# Clase 1 · Node.js y el primer backend del spa

Sábado 12/12/2026. Módulo 1: Fundamentos de JavaScript Backend y Node.js.

## Qué vimos

- **Node.js** ejecuta JavaScript fuera del navegador: en tu computadora o en un servidor. No es un lenguaje ni un framework, es el entorno.
- **Event Loop:** lo que tarda (un temporizador, leer un archivo, consultar una base) no frena a lo demás. Node.js sigue y vuelve cuando el resultado está listo.
- **ESM** (ECMAScript Modules: el sistema de módulos estándar de JavaScript): `export` en un archivo, `import` en otro, siempre con `./` y la extensión `.js`. Se activa con `"type": "module"` en `package.json`.
- **`ServiceManager`**: la clase que administra el catálogo de Spa Manantial en memoria, con id automático y validación de campos obligatorios.
- **Variables de entorno** con dotenv: la configuración va en `.env` (no se sube) y `src/config/env.config.js` la valida al arrancar. Si algo está mal, la app se detiene con un mensaje claro: eso se llama **Fail-Fast**.

## Armar el proyecto desde cero

En VS Code: menú **Terminal** > **New Terminal**.

**1. Crear la carpeta y abrirla en VS Code**

```powershell
cd ~
mkdir backend-turnos-reservas
code -r backend-turnos-reservas
```

VS Code se recarga con la carpeta abierta. Abre una terminal nueva (**Terminal** > **New Terminal**): ya está ubicada en `backend-turnos-reservas`.

**2. Iniciar el proyecto y crear los archivos**

Windows (PowerShell, la terminal que abre VS Code):

```powershell
npm init -y
New-Item -ItemType Directory -Force src/config, src/managers
New-Item src/app.js, src/server.js, src/managers/ServiceManager.js
```

macOS o Linux:

```bash
npm init -y
mkdir -p src/config src/managers
touch src/app.js src/server.js src/managers/ServiceManager.js
```

## PASO 1 · El proyecto y el catálogo

**Qué hacer:** abre cada archivo en VS Code, borra todo su contenido, pega el bloque (botón de copiar, arriba a la derecha de cada bloque) y guarda con **Ctrl + S**. `package.json` se reemplaza entero: el que creó `npm init -y` no sirve.

**`package.json`** ([ver el archivo](https://github.com/leanaraque/backend-i-94915-estudiantes/blob/main/clase-01/pasos/paso-1/package.json))

```json
{
  "name": "backend-turnos-reservas",
  "version": "1.0.0",
  "description": "Sistema backend de turnos y reservas de Spa Manantial",
  "type": "module",
  "main": "src/server.js",
  "scripts": {
    "start": "node src/server.js",
    "dev": "node --watch src/server.js"
  },
  "author": "",
  "license": "ISC"
}
```

**`src/app.js`** ([ver el archivo](https://github.com/leanaraque/backend-i-94915-estudiantes/blob/main/clase-01/pasos/paso-1/src/app.js))

```js
export const app = {
  name: "Sistema Backend de Turnos y Reservas",
  version: "1.0.0",
  status: "initialized",
};
```

**`src/managers/ServiceManager.js`** ([ver el archivo](https://github.com/leanaraque/backend-i-94915-estudiantes/blob/main/clase-01/pasos/paso-1/src/managers/ServiceManager.js))

```js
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
```

**`src/server.js`** ([ver el archivo](https://github.com/leanaraque/backend-i-94915-estudiantes/blob/main/clase-01/pasos/paso-1/src/server.js))

```js
import { app } from "./app.js";
import { ServiceManager } from "./managers/ServiceManager.js";

console.log(`${app.name} · versión ${app.version}`);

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

console.log("Catálogo:", manager.getServices());
console.log("Servicio 3:", manager.getServiceById(3));
console.log("Servicio 99:", manager.getServiceById(99));

try {
  manager.addService({ name: "Hidratación facial", price: 12000 });
} catch (error) {
  console.log("Rechazado:", error.message);
}
```

Ejecuta:

```bash
npm start
```

Tienes que ver el catálogo con tres servicios, `Servicio 99: null` y al final `Rechazado: Faltan campos obligatorios: description, duration, category, available`.

Si te perdiste, la carpeta [`pasos/paso-1/`](pasos/paso-1/) tiene el proyecto completo de este paso.

## PASO 2 · La configuración con Fail-Fast

**1. Instala dotenv y crea los archivos de configuración.**

Windows:

```powershell
npm install dotenv
New-Item .env, .env.example, .gitignore, src/config/env.config.js
```

macOS o Linux:

```bash
npm install dotenv
touch .env .env.example .gitignore src/config/env.config.js
```

**2. Pega el contenido de cada archivo** y guarda con **Ctrl + S**. `package.json` no se toca: `npm install dotenv` ya le agregó la dependencia (`"dotenv"` dentro de `"dependencies"`).

El archivo `.env` **no está en el repositorio** (nunca se sube): lo escribes tú, son estas dos líneas.

**`.env`** (en la raíz del proyecto, al lado de `package.json`)

```text
PORT=8080
NODE_ENV=development
```

| Variable | Valor | Qué es |
|---|---|---|
| `PORT` | `8080` | El puerto donde va a escuchar el servidor desde la Clase 2 |
| `NODE_ENV` | `development` | El entorno: `development`, `production` o `test` |

**`.env.example`** ([ver el archivo](https://github.com/leanaraque/backend-i-94915-estudiantes/blob/main/clase-01/pasos/paso-2/.env.example))

```text
PORT=
NODE_ENV=
```

**`.gitignore`** ([ver el archivo](https://github.com/leanaraque/backend-i-94915-estudiantes/blob/main/clase-01/pasos/paso-2/.gitignore))

```text
node_modules/
.env
.env.*
!.env.example
.DS_Store
npm-debug.log*
```

**`src/config/env.config.js`** ([ver el archivo](https://github.com/leanaraque/backend-i-94915-estudiantes/blob/main/clase-01/pasos/paso-2/src/config/env.config.js))

```js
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
```

**3. Reemplaza `src/server.js`.** Cambia respecto al PASO 1: la primera línea importa `config`, se muestra el entorno y el puerto, y ya trae la Limpieza facial profunda del Tu turno 1.

**`src/server.js`** ([ver el archivo](https://github.com/leanaraque/backend-i-94915-estudiantes/blob/main/clase-01/pasos/paso-2/src/server.js))

```js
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
```

`src/app.js` y `src/managers/ServiceManager.js` no cambian.

```bash
npm start
```

Las dos primeras líneas después del encabezado de npm tienen que ser:

```text
Sistema Backend de Turnos y Reservas · versión 1.0.0
Entorno: development · Puerto: 8080
```

Si te perdiste, la carpeta [`pasos/paso-2/`](pasos/paso-2/) tiene el proyecto completo (sin el `.env`, que escribes tú). La versión con comentarios que explican cada línea está en [`final/`](final/).

## Tu turno 1 · Un servicio más

Agrega la Limpieza facial profunda en `src/server.js`, después de Piedras calientes:

```js
manager.addService({
  name: "Limpieza facial profunda",
  description: "Limpieza, extracción y mascarilla según tipo de piel",
  duration: 45,
  price: 16000,
  category: "faciales",
  available: true,
});
```

<details>
<summary>Respuesta</summary>

Le toca el **id 4**: el contador sube con cada servicio que se guarda (1, 2, 3 y 4).

**Extra:** un servicio con los seis campos y `price: 0` **se acepta**. `addService` compara cada campo con `undefined`, y `0` no es `undefined`. Si comparara con `!serviceData[field]`, rechazaría el precio 0 y también `available: false`, que son datos válidos.

</details>

## Tu turno 2 · Rompe la configuración

Cambia el `.env`, guarda (**Ctrl + S**) y ejecuta `npm start`. Una prueba por vez:

1. `PORT=abc`
2. `PORT=70000`
3. `NODE_ENV=produccion`

<details>
<summary>Respuesta</summary>

En las tres, la app se detiene. Entre las líneas del error aparece:

```text
Error: PORT debe ser un número entero entre 1 y 65535. Recibido: abc
Error: PORT debe ser un número entero entre 1 y 65535. Recibido: 70000
Error: NODE_ENV debe ser development, production o test. Recibido: produccion
```

`Number("abc")` da `NaN`, que no es un entero. 70000 es un entero, pero fuera del rango de puertos. Al terminar, deja el `.env` como estaba: `PORT=8080` y `NODE_ENV=development`.

</details>

## Pre-entrega 1 · Administrador de servicios

Lo que ya hiciste en clase:

- [x] `package.json` con `"type": "module"` y sintaxis ESM.
- [x] dotenv instalado; `.env` con `PORT=8080` y `NODE_ENV=development`; `.env.example` sin valores.
- [x] `src/config/env.config.js` valida las variables y detiene la app con un mensaje claro.
- [x] `.gitignore` con `node_modules` y `.env`.
- [x] `ServiceManager` con `getServices()`, `getServiceById(id)` (devuelve `null` si no existe) y `addService(serviceData)` (id automático, rechaza servicios incompletos).

Lo que te falta:

- [ ] `updateService(id, updatedData)`: actualiza un servicio existente **sin permitir cambiar el id**. Si no existe, devuelve `null`.
- [ ] `deleteService(id)`: elimina un servicio. Si no existe, devuelve `null`.
- [ ] Probar los dos métodos desde `src/server.js` (también con un id que no existe).
- [ ] `README.md` con: nombre y descripción del proyecto, cómo instalar, cómo ejecutar, variables de entorno, descripción del recurso `services` y ejemplos de uso de cada método.

No hace falta (y la consigna pide no hacerlo): Express, archivos JSON ni base de datos.

**Pistas:** `findIndex` devuelve la posición de un elemento en el arreglo (o `-1` si no está) y `splice(posicion, 1)` lo quita. Para que `updateService` no cambie el id, puedes volver a escribir el id original después de copiar los datos nuevos.

## Subir la pre-entrega a GitHub

1. En GitHub: **New repository** > nombre `backend-turnos-reservas` > **Public** > sin README > **Create repository**.
2. En la terminal, dentro de la carpeta del proyecto (la primera vez en tu computadora, configura tu nombre y correo con `git config --global user.name "Tu Nombre"` y `git config --global user.email "tu@correo.com"`):

```bash
git init
git add .
git status
```

En la lista de `git status` **no** tienen que aparecer `.env` ni `node_modules`. Si aparecen, revisa el `.gitignore` antes de seguir.

```bash
git commit -m "Pre-entrega 1: administrador de servicios"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/backend-turnos-reservas.git
git push -u origin main
```

Reemplaza `TU_USUARIO` por tu usuario de GitHub. Entrega el link del repositorio en la plataforma.

## Próxima clase

Sábado 19/12: **Express y API REST**. El catálogo del spa empieza a responder por HTTP. Trae este mismo proyecto funcionando.
