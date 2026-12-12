# Clase 1 · Node.js y el primer backend del spa

Sábado 12/12/2026. Módulo 1: Fundamentos de JavaScript Backend y Node.js.

## Qué vimos

- **Node.js** ejecuta JavaScript fuera del navegador: en tu computadora o en un servidor. No es un lenguaje ni un framework, es el programa que lo ejecuta.
- **Event Loop** (bucle de eventos): lo que tarda (un temporizador, leer un archivo, consultar una base) no frena a lo demás. Node.js sigue y vuelve cuando el resultado está listo.
- **ESM** (ECMAScript Modules: la forma estándar de JavaScript para compartir código entre archivos): `export` en el archivo que comparte, `import` en el que usa, siempre con `./` y la extensión `.js`. Se activa con `"type": "module"` en `package.json`.
- **`ServiceManager`**: la clase que administra el catálogo de Spa Manantial en memoria, con id automático y validación de campos obligatorios.
- **Variables de entorno** con dotenv: la configuración va en `.env` (no se sube) y `src/config/env.config.js` la valida al arrancar. Si algo está mal, la app se detiene con un mensaje claro: eso se llama **Fail-Fast** (fallar rápido).

Cada concepto, explicado en lenguaje sencillo y con ejemplos:

**El caso y los datos**

<details>
<summary>Los conceptos de este bloque, en lenguaje sencillo y con ejemplos</summary>

- **Backend:** la parte de un sistema que no se ve. Guarda los datos, aplica las reglas del negocio y responde a las aplicaciones. Ejemplo: cuando una web muestra "Masaje relajante, $18.000", ese dato se lo dio un backend.
- **API** (Application Programming Interface, interfaz de programación de aplicaciones): la "ventanilla" por la que una aplicación le pide datos a otra. Ejemplo: la app del spa pregunta "¿qué servicios hay?" y la API responde con la lista.
- **Objeto:** un conjunto de datos con nombre, escrito entre llaves. Cada dato es un **campo** (o propiedad): `{ name: "Masaje relajante", price: 18000 }` tiene dos campos, `name` y `price`.
- **id** (identificador): un número que no se repite y sirve para encontrar un servicio. Como el número de DNI de una persona: dos servicios pueden llamarse parecido, pero nunca tienen el mismo id.
- **Booleano:** un dato que solo puede ser `true` (verdadero) o `false` (falso). `available: false` dice "no está disponible": es una respuesta, no un dato que falta.

</details>

**Node.js, las herramientas y el Event Loop**

<details>
<summary>Los conceptos de este bloque, en lenguaje sencillo y con ejemplos</summary>

- **Node.js:** un programa que ejecuta JavaScript fuera del navegador. Ejemplo: escribes `console.log("Hola")` en un archivo `hola.js` y, en la terminal, `node hola.js` muestra `Hola`. No hace falta ninguna página web.
- **Navegador y servidor:** el navegador (Chrome) es el programa con el que la clienta ve la web. El servidor es la computadora que contesta los pedidos de esa web. Node.js corre en el servidor.
- **DOM** (Document Object Model, modelo de objetos del documento): la página web vista desde JavaScript: botones, textos, formularios. Existe en el navegador; en Node.js no hay DOM, porque no hay página.
- **V8:** el "motor" que entiende y ejecuta JavaScript. Es el mismo en Chrome y en Node.js.
- **HTTP** (HyperText Transfer Protocol, protocolo de transferencia de hipertexto): el idioma con el que el navegador y el servidor se piden y se mandan cosas. Lo usamos desde la Clase 2.
- **JSON** (JavaScript Object Notation, notación de objetos de JavaScript): una forma de escribir datos como texto, parecida a un objeto de JavaScript: `{ "name": "Masaje relajante", "price": 18000 }`. Es lo que viaja entre el servidor y la web.
- **LTS** (Long Term Support, soporte a largo plazo): la versión de Node.js recomendada, que recibe correcciones durante años. Siempre se baja esa.
- **npm** (Node Package Manager, administrador de paquetes de Node): el programa que descarga librerías hechas por otras personas. Ejemplo: `npm install dotenv` baja la librería dotenv para tu proyecto. Viene con Node.js.
- **Terminal:** la ventana donde se escriben comandos en lugar de hacer clic. En VS Code está abajo (menú **Terminal** > **New Terminal**).
- **Código asíncrono:** código que empieza algo que tarda y sigue con lo demás sin esperar. `setTimeout(() => {...}, 2000)` es el ejemplo más simple: "dentro de 2 segundos, haz esto".
- **Event Loop** (bucle de eventos): la parte de Node.js que se acuerda de las tareas pendientes y las ejecuta cuando están listas. Como Tomás: deja el pedido a la agenda, atiende al siguiente cliente y, cuando la agenda responde, vuelve a ese pedido.
- **libuv:** la parte interna de Node.js que hace las esperas (temporizadores, archivos) mientras tu código sigue. No se usa directamente; se nombra para saber que existe.

</details>

**ESM, el proyecto y el ServiceManager**

<details>
<summary>Los conceptos de este bloque, en lenguaje sencillo y con ejemplos</summary>

- **Módulo:** un archivo de código que comparte algo con otros archivos. Sirve para no tener todo en un solo archivo gigante.
- **ESM** (ECMAScript Modules, módulos de ECMAScript; ECMAScript es el nombre oficial del estándar de JavaScript): la forma estándar de compartir código entre archivos, con dos palabras:
  - `export` en el archivo que comparte: `export class ServiceManager { ... }` dice "esta clase se puede usar desde otros archivos".
  - `import` en el archivo que usa: `import { ServiceManager } from "./managers/ServiceManager.js";` dice "trae la clase ServiceManager de ese archivo".
  - `./` significa "desde la carpeta donde estoy", y la extensión `.js` es obligatoria: sin ella, Node.js no encuentra el archivo (`ERR_MODULE_NOT_FOUND`).
  - Existe otra forma más vieja, CommonJS (`require` y `module.exports`). En el curso no se usa.
- **package.json:** la "ficha" del proyecto: nombre, versión, librerías que usa y comandos.
- **`"type": "module"`:** la línea de `package.json` que le dice a Node.js "en este proyecto se usa ESM". Sin ella, Node.js avisa que no sabe qué sistema de módulos usar.
- **Script de npm:** un comando con nombre corto, definido en `package.json`. `npm start` ejecuta lo que dice `"start"` (`node src/server.js`). `npm run dev` ejecuta lo que dice `"dev"`.
- **`--watch`** (observar): modo en el que Node.js vuelve a ejecutar el programa cada vez que guardas un archivo de código. Se detiene con **Ctrl + C**.
- **Clase e instancia:** una clase es un molde; una instancia es lo que sale del molde. `class ServiceManager` es el molde; `new ServiceManager()` crea un administrador real, con su propia lista de servicios.
- **Arreglo:** una lista de valores entre corchetes. `this.services = []` empieza vacía; `push` agrega al final.
- **`find` y `filter`:** recorren un arreglo. `find` devuelve el primer elemento que cumple la condición (o `undefined` si ninguno la cumple). `filter` devuelve todos los que la cumplen, en un arreglo nuevo.
- **`undefined` y `null`:** los dos significan "no hay nada". `undefined` es lo que JavaScript devuelve solo cuando algo no existe (un campo que no se escribió). `null` lo escribimos nosotros a propósito, para decir "busqué y no está".
- **`throw` y `try/catch`:** `throw new Error("mensaje")` detiene lo que se estaba haciendo y avisa un error. `try { ... } catch (error) { ... }` "atrapa" ese error para que el programa no se corte y puedas mostrar `error.message`.
- **Template literal** (texto con comillas invertidas): `` `Hola ${nombre}` `` mete el valor de una variable dentro de un texto. Las comillas invertidas están en la tecla a la derecha de la P (o con **Alt + 96** en Windows).
- **El orden importa:** JavaScript ejecuta las líneas de arriba hacia abajo. Si agregas un servicio **después** de `console.log("Catálogo:", ...)`, se agrega, pero el catálogo ya se mostró sin él.

</details>

**La configuración**

<details>
<summary>Los conceptos de este bloque, en lenguaje sencillo y con ejemplos</summary>

- **Variable de entorno:** un dato de configuración que vive fuera del código, en la computadora donde corre el programa. Ejemplo: el puerto o la contraseña de la base de datos. Así el mismo código sirve en tu computadora y en el servidor, cada uno con sus valores.
- **`.env`:** un archivo de texto con una variable por línea, `NOMBRE=valor`. Ejemplo: `PORT=8080`. No lleva comillas ni espacios alrededor del `=`, y **nunca se sube a GitHub**.
- **`process.env`:** el lugar donde Node.js guarda las variables de entorno. `process.env.PORT` lee el valor de `PORT`.
- **dotenv:** la librería que lee el `.env` y copia cada línea en `process.env`. Sin dotenv, Node.js no mira ese archivo.
- **Texto y número:** todo lo que viene de `process.env` es texto (string): `"8080"`, con comillas. `Number("8080")` lo convierte en el número `8080`. Si el texto no es un número, `Number("abc")` da `NaN` (Not a Number, "no es un número").
- **`Number.isInteger`:** responde si un valor es un número entero. `Number.isInteger(8080)` es `true`; `Number.isInteger(NaN)` y `Number.isInteger(80.5)` son `false`.
- **Puerto:** el número de "puerta" por la que un programa recibe pedidos en una computadora. Va de 1 a 65535; los servidores de prueba suelen usar 8080 o 3000.
- **Fail-Fast** (fallar rápido): si falta un dato indispensable, el programa se detiene **al arrancar**, con un mensaje claro, en lugar de arrancar y fallar más tarde, con una clienta esperando. Ejemplo: sin `PORT`, la app ni siquiera empieza.
- **`.gitignore`:** la lista de archivos y carpetas que Git no sube a GitHub. Ejemplo: `.env` y `node_modules/`.
- **`.env.example`:** una copia del `.env` con los nombres de las variables y sin valores. Sí se sube: le dice a quien descarga el proyecto qué variables tiene que completar.
- **`node_modules`:** la carpeta donde npm guarda las librerías descargadas. Es pesada y se recupera con `npm install`: no se sube.
- **`package-lock.json`:** anota la versión exacta de cada librería instalada. Sí se sube, para que todos instalen lo mismo.
- **Stack trace** (rastro de la pila): el texto largo que muestra Node.js cuando hay un error. Arriba dice el archivo y la línea; la línea clave empieza con `Error:`; las líneas con `at` son el camino que siguió el programa y casi nunca hacen falta.

</details>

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

Agrega la Limpieza facial profunda en `src/server.js`. Pégala **justo antes** de la línea `console.log("Catálogo:", manager.getServices());`, para que aparezca en el catálogo:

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

Antes de ejecutar `npm start`, piensa: ¿qué id le va a tocar?

**Extra:** agrega también un servicio con los seis campos y `price: 0`. ¿Lo rechaza?

<details>
<summary>Respuesta</summary>

Le toca el **id 4**: el contador sube con cada servicio que se guarda (1, 2, 3 y 4).

**Si no aparece en el catálogo:** seguramente lo pegaste al final del archivo. JavaScript ejecuta las líneas de arriba hacia abajo: el servicio se agrega, pero después de que el catálogo ya se mostró. Así queda el archivo completo:

**`src/server.js`** ([ver el archivo](https://github.com/leanaraque/backend-i-94915-estudiantes/blob/main/clase-01/pasos/tu-turno-1/src/server.js))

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

**Extra:** un servicio con los seis campos y `price: 0` **se acepta** (recibe el id 5). `addService` compara cada campo con `undefined` ("no está"), y `0` sí está. Si comparara con `!serviceData[field]`, rechazaría el precio 0 y también `available: false`, porque para JavaScript `0` y `false` cuentan como "vacíos".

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
