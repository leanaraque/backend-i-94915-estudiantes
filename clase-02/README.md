# Clase 2 · Express y API REST: el catálogo del spa responde solo

Hasta la Clase 1, el catálogo de Spa Manantial solo se veía en la terminal de quien ejecutaba el programa. Hoy el proyecto se convierte en un **servidor**: un programa que queda prendido, esperando pedidos, y que responde el catálogo a cualquier aplicación (la web del spa, una app, el navegador). Así Tomás deja de responder cada precio por WhatsApp.

**Cómo usar esta guía.** Cada paso dice **para qué** se hace y trae los archivos completos para copiar (botón de copiar, arriba a la derecha de cada bloque). Si te pierdes, copia el paso entero y sigue. Las palabras nuevas están explicadas en los desplegables de "Los conceptos...".

| Carpeta | Qué tiene |
|---|---|
| [`inicio/`](inicio/) | El proyecto como quedó en la Clase 1. Es el punto de partida |
| [`pasos/paso-1/`](pasos/paso-1/) | El proyecto después del PASO 1 |
| [`pasos/paso-2/`](pasos/paso-2/) | El proyecto después del PASO 2 |
| [`final/`](final/) | El resultado de la clase (con el Tu turno 2), con comentarios que explican cada línea |

## Qué vimos

1. **Pedido y respuesta.** Dos programas se hablan así: el **cliente** manda un pedido y el **servidor** responde. El pedido dice **qué** quiere hacer (el método: GET ver, POST crear, PUT cambiar, DELETE borrar) y **sobre qué** (la dirección, como `/api/services`). La respuesta dice **cómo salió** (el código: 200 bien, 201 creado, 400 pediste mal, 404 no existe, 500 falló el servidor) y trae el contenido en JSON.
2. **Express.** Una librería para armar servidores con Node.js. Cada pedido que atendemos es una **ruta**: "cuando llegue un GET a `/api/services`, responde la lista".
3. **El id viene como texto.** En `/api/services/3`, el `3` llega como `"3"`. Se convierte con `Number` antes de buscar. Si no es un número válido, 400; si no existe, 404.
4. **Crear con POST.** Los datos viajan en el body, en JSON. `express.json()` los deja en `req.body`.
5. **La query filtra.** En `/api/services?category=faciales`, lo que va después del `?` llega en `req.query`, siempre como texto.
6. **Memoria.** Lo que se crea se pierde cuando el servidor se reinicia. Lo resolvemos en la Clase 3.

<details>
<summary>Los conceptos de este bloque, en lenguaje sencillo y con ejemplos</summary>

- **Servidor:** un programa que queda prendido esperando pedidos y responde cada uno. Como Tomás en la recepción: no hace nada hasta que alguien le escribe, y entonces responde.
- **Cliente:** el programa que hace el pedido. Puede ser el navegador, la web del spa, una app del celular o la extensión REST Client. El cliente pregunta; el servidor responde.
- **Pedido (en inglés, request):** el mensaje que manda el cliente. Tiene un método (qué quiere hacer), una dirección (sobre qué) y, a veces, datos.
- **Respuesta (response):** el mensaje que devuelve el servidor. Tiene un código (cómo salió) y un contenido (casi siempre JSON).
- **HTTP** (HyperText Transfer Protocol, protocolo de transferencia de hipertexto): las reglas que usan cliente y servidor para entenderse, como un formulario con casilleros fijos. Es lo mismo que usa tu navegador para abrir cualquier página.
- **Método:** la palabra que dice qué quieres hacer. GET = ver, POST = crear, PUT = cambiar, DELETE = borrar. Con la misma dirección, otro método hace otra cosa.
- **Código de estado:** un número de tres cifras que dice cómo salió. Los que empiezan con 2 salieron bien (200, 201). Los que empiezan con 4 dicen que el pedido estaba mal (400, 404). Los que empiezan con 5 dicen que falló el servidor (500).
- **404:** "lo que pediste no existe". Es el que ves en una página web cuando escribes mal la dirección.
- **JSON** (JavaScript Object Notation, notación de objetos de JavaScript): texto con la forma de un objeto de JavaScript, con las claves entre comillas dobles: `{ "name": "Masaje relajante", "price": 18000 }`. Es el idioma en el que viajan los datos.
- **API** (Application Programming Interface, interfaz de programación de aplicaciones): la lista de pedidos que un servidor sabe atender. Como la carta de un restaurante: dice qué puedes pedir y cómo, sin mostrarte la cocina.
- **REST:** una forma acordada de armar una API: las direcciones nombran cosas en plural (`/api/services`) y el método dice la acción. Por eso no se escribe `/api/getServices` ni `/api/crearServicio`.
- **Endpoint:** una combinación de método y dirección que el servidor atiende. `GET /api/services` es un endpoint; `POST /api/services` es otro.

</details>

## Antes de empezar: el proyecto de la Clase 1

**Para qué:** hoy no empezamos de cero. Seguimos el mismo proyecto, que es el que se entrega en la pre-entrega 2.

**Si tienes tu proyecto de la Clase 1:** en VS Code, menú **File** > **Open Folder** > `backend-turnos-reservas` > **Seleccionar carpeta**. Sigue en el PASO 1.

**Si no lo tienes (o no te funciona):** abre una terminal en VS Code (menú **Terminal** > **New Terminal**) y pega estos comandos **de a uno**, en orden. Cada uno tiene su caja con el botón de copiar. Entre todos descargan el repositorio del curso y copian el proyecto de la Clase 1 a tu carpeta de usuario. Tardan unos segundos.

1. (Ir a tu carpeta de usuario, `C:\Users\tu-nombre`. Ahí va a quedar el proyecto.)

   ```powershell
   cd ~
   ```

2. (Descargar todo el repositorio del curso en un solo archivo comprimido, `curso.zip`.)

   ```powershell
   Invoke-WebRequest https://github.com/leanaraque/backend-i-94915-estudiantes/archive/refs/heads/main.zip -OutFile curso.zip -UseBasicParsing
   ```

3. (Descomprimir ese archivo en una carpeta de paso, `curso-temp`.)

   ```powershell
   Expand-Archive curso.zip -DestinationPath curso-temp
   ```

4. (Copiar solo el proyecto de la Clase 1 a una carpeta nueva llamada `backend-turnos-reservas`. Si ya tienes una carpeta con ese nombre que no funciona, renómbrala antes, por ejemplo a `backend-viejo`: si no, la copia queda adentro.)

   ```powershell
   Copy-Item curso-temp/backend-i-94915-estudiantes-main/clase-02/inicio backend-turnos-reservas -Recurse
   ```

5. (Borrar el archivo comprimido y la carpeta de paso: ya no hacen falta.)

   ```powershell
   Remove-Item curso.zip, curso-temp -Recurse -Force
   ```

6. (Abrir el proyecto en esta misma ventana de VS Code. La ventana se recarga.)

   ```powershell
   code -r backend-turnos-reservas
   ```

Ya con el proyecto abierto, abre una terminal nueva (menú **Terminal** > **New Terminal**) y sigue con estos dos:

7. (Crear el archivo `.env` con el puerto y el entorno, igual que en la Clase 1. No vino en la descarga porque nunca se sube a GitHub.)

   ```powershell
   Set-Content .env "PORT=8080", "NODE_ENV=development"
   ```

8. (Descargar las librerías que pide `package.json`, por ahora solo dotenv, en la carpeta `node_modules`, que tampoco se sube a GitHub.)

   ```powershell
   npm install
   ```

<details>
<summary>En macOS o Linux</summary>

```bash
cd ~
curl -L -o curso.zip https://github.com/leanaraque/backend-i-94915-estudiantes/archive/refs/heads/main.zip
unzip -q curso.zip -d curso-temp
cp -R curso-temp/backend-i-94915-estudiantes-main/clase-02/inicio backend-turnos-reservas
rm -rf curso.zip curso-temp
cd backend-turnos-reservas
printf "PORT=8080\nNODE_ENV=development\n" > .env
npm install
code .
```

</details>

**Tienes que ver:** en el Explorador de VS Code, `src`, `.env`, `.env.example`, `.gitignore`, `package.json`, `package-lock.json` y `node_modules`.

## PASO 1 · El primer servidor

### 1. Instalar Express

**Para qué:** Express no viene con Node.js. npm lo descarga y lo anota en `package.json`, como hicimos con dotenv.

```powershell
npm install express@5
```

Tiene que terminar con `found 0 vulnerabilities`. En `package.json` aparece `"express": "^5.3.0"`.

### 2. `src/app.js`: la recepción

**Para qué:** acá decimos qué pedidos atiende el servidor y qué responde a cada uno. Tiene el catálogo inicial del spa, un middleware que anota cada pedido en la terminal y la primera ruta.

**Qué hacer:** reemplaza **todo** el contenido de `src/app.js` por este archivo (el objeto `name`, `version`, `status` de la Clase 1 ya no se usa) y guarda con **Ctrl + S**.

**`src/app.js`** ([ver el archivo](https://github.com/leanaraque/backend-i-94915-estudiantes/blob/main/clase-02/pasos/paso-1/src/app.js))

```js
import express from "express";
import { ServiceManager } from "./managers/ServiceManager.js";

export const app = express();
const serviceManager = new ServiceManager();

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

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.get("/api/services", (req, res) => {
  const services = serviceManager.getServices();
  return res.status(200).json({ status: "success", payload: services });
});
```

### 3. `src/server.js`: prender el servidor

**Para qué:** ahora `server.js` tiene una sola tarea: prender el servidor en el puerto del `.env`. Las pruebas de la Clase 1 (los `console.log` del catálogo y el `try/catch`) se borran: los servicios ahora se piden por HTTP.

**Qué hacer:** reemplaza **todo** el contenido de `src/server.js` por este archivo y guarda.

**`src/server.js`** ([ver el archivo](https://github.com/leanaraque/backend-i-94915-estudiantes/blob/main/clase-02/pasos/paso-1/src/server.js))

```js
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
```

**No cambian:** `src/managers/ServiceManager.js` (si hiciste la pre-entrega 1, ahí están tu `updateService` y tu `deleteService`: **no lo reemplaces**), `src/config/env.config.js`, `.env`, `.env.example` y `.gitignore`.

### 4. Prender el servidor

**Para qué:** `npm run dev` prende el servidor y lo reinicia solo cada vez que guardas un archivo.

```powershell
npm run dev
```

**Tienes que ver:**

```text
Entorno: development
Servidor escuchando en http://localhost:8080
```

La terminal queda ocupada, sin volver a mostrar `PS C:\...>`. **No está trabada: está esperando pedidos.** Para cortarla, **Ctrl + C**.

### 5. El primer pedido

**Para qué:** el navegador es un cliente: al escribir una dirección, hace un GET.

Abre en el navegador [http://localhost:8080/api/services](http://localhost:8080/api/services). Tienes que ver el JSON con los cuatro servicios (si aparece la casilla **Dar formato al texto**, márcala). En la terminal, el middleware anota `GET /api/services` (y a veces `GET /favicon.ico`: es el iconito de la pestaña, lo pide el navegador solo).

Si en la terminal aparece `No se pudo iniciar el servidor: listen EADDRINUSE`, hay otro servidor prendido en el puerto 8080 en otra terminal: córtalo con **Ctrl + C** (o cierra esa terminal con el tacho de basura).

<details>
<summary>Los conceptos de este bloque, en lenguaje sencillo y con ejemplos</summary>

- **Librería (o dependencia):** código que escribió otra persona y que instalamos con npm para no hacerlo nosotros. dotenv (Clase 1) es una; Express es otra. Quedan anotadas en `package.json` y se descargan en `node_modules`.
- **Express:** una librería para armar servidores con Node.js. Node.js solo ya puede hacerlo, pero hay que escribir mucho más. `@5` en `npm install express@5` pide la versión 5, la que usa el curso.
- **`app`:** lo que devuelve `express()`: la aplicación, el "recepcionista". Le decimos qué hacer con cada pedido.
- **Ruta:** la instrucción "cuando llegue este método a esta dirección, ejecuta esta función". `app.get("/api/services", ...)` es una ruta.
- **`req` y `res`:** los dos datos que Express le pasa a cada ruta. `req` (request) es el pedido que llegó: trae el método, la dirección y los datos. `res` (response) es la respuesta que vamos a mandar.
- **`res.status(200).json(...)`:** `status` anota el código y `json` envía el contenido. `status` solo no envía nada: si te olvidas el `json`, el navegador se queda esperando.
- **`return` antes de `res...`:** corta la función ahí mismo. Después de responder no hay nada más que hacer.
- **Middleware:** una función que Express ejecuta en todos los pedidos, antes de las rutas. Como el cuaderno de la recepción, donde se anota a todo el que entra antes de atenderlo. Se registra con `app.use(...)`.
- **`next()`:** lo que dice el middleware al terminar: "listo, sigue". Si no lo llama, el pedido queda esperando para siempre (el navegador se queda cargando).
- **`app.listen(puerto, ...)`:** prende el servidor. Desde ese momento el programa no termina solo: queda esperando pedidos.
- **Puerto:** el número de "puerta" por donde entran los pedidos. Una computadora tiene muchas; usamos la 8080, la del `.env`.
- **`localhost`:** "esta misma computadora". `http://localhost:8080` es "la puerta 8080 de mi computadora".
- **La terminal ocupada:** con el servidor prendido, la terminal no acepta comandos nuevos. No está trabada: está esperando pedidos. Se corta con **Ctrl + C**.
- **`EADDRINUSE`** (address in use, dirección en uso): el puerto ya está ocupado, casi siempre porque el servidor ya está prendido en otra terminal. Solo puede haber un programa por puerto.
- **`favicon.ico`:** el iconito de la pestaña. El navegador lo pide solo; por eso en la terminal aparece `GET /favicon.ico` aunque no lo hayas pedido.

</details>

## Tu turno 1 · ¿Qué responde?

Antes de abrir cada dirección, piensa qué va a pasar. Mira también la terminal.

1. [http://localhost:8080/api/services](http://localhost:8080/api/services)
2. [http://localhost:8080/api/servicios](http://localhost:8080/api/servicios)
3. [http://localhost:8080](http://localhost:8080)
4. Corta el servidor con **Ctrl + C** y recarga la 1. Después, vuelve a prenderlo con `npm run dev`.

**Extra:** en `src/app.js`, pon `//` delante de `next();`, guarda y recarga la 1. Después borra las `//`.

<details>
<summary>Respuesta</summary>

1. El JSON con los cuatro servicios. La terminal anota `GET /api/services`.
2. `Cannot GET /api/servicios`: es un **404** que responde Express, porque no hay ninguna ruta con esa dirección. Una letra distinta es otra dirección. La terminal lo anota igual: el middleware se ejecuta antes que las rutas.
3. `Cannot GET /`: tampoco hay una ruta para `/`.
4. **No se puede acceder a este sitio** (`ERR_CONNECTION_REFUSED`). No es un 404: no hay ningún servidor escuchando, así que no hay respuesta.

**Extra:** el navegador se queda cargando. El middleware recibió el pedido, pero sin `next()` no lo pasa a la ruta y nadie responde.

</details>

## PASO 2 · Buscar un servicio y crear uno

### 1. Instalar REST Client

**Para qué:** el navegador solo hace GET. Para crear un servicio hace falta un cliente que permita elegir el método y mandar datos. **REST Client** es una extensión gratuita de VS Code que envía pedidos escritos en un archivo de texto.

En VS Code: **Ctrl + Shift + X**, busca `REST Client` (de **Huachao Mao**) y haz clic en **Install**. Página de la extensión: [marketplace.visualstudio.com/items?itemName=humao.rest-client](https://marketplace.visualstudio.com/items?itemName=humao.rest-client).

### 2. `requests.http`: los pedidos de prueba

**Para qué:** todos los pedidos para probar la API, listos para enviar. Quedan en el proyecto para volver a usarlos.

Crea el archivo en la **raíz** del proyecto (al lado de `package.json`, no dentro de `src`). Si la terminal tiene el servidor prendido, abre otra con el **+**:

```powershell
New-Item requests.http
code requests.http
```

Pega este contenido y guarda. Arriba de cada pedido aparece **Send Request**: un clic lo envía y la respuesta se abre a la derecha.

**`requests.http`** ([ver el archivo](https://github.com/leanaraque/backend-i-94915-estudiantes/blob/main/clase-02/pasos/paso-2/requests.http))

```http
### 1. Todos los servicios
GET http://localhost:8080/api/services

### 2. Un servicio que existe
GET http://localhost:8080/api/services/3

### 3. Un servicio que no existe
GET http://localhost:8080/api/services/99

### 4. Un id que no es un número
GET http://localhost:8080/api/services/abc

### 5. Crear la Hidratación facial
POST http://localhost:8080/api/services
Content-Type: application/json

{
  "name": "Hidratación facial",
  "description": "Sérum y mascarilla hidratante",
  "duration": 30,
  "price": 12000,
  "category": "faciales",
  "available": true
}

### 6. Crear un servicio incompleto
POST http://localhost:8080/api/services
Content-Type: application/json

{
  "name": "Exfoliación corporal",
  "price": 15000
}

### 7. Solo los faciales (Tu turno 2)
GET http://localhost:8080/api/services?category=faciales

### 8. Una categoría que no existe (Tu turno 2)
GET http://localhost:8080/api/services?category=depilacion

### 9. Solo los no disponibles (extra del Tu turno 2)
GET http://localhost:8080/api/services?available=false
```

### 3. `src/app.js`: buscar por id y crear

**Para qué:** una ruta busca un servicio por su id (para que la web muestre la ficha de un masaje) y otra crea un servicio (para que Valeria cargue uno sin tocar el código).

**Qué cambia respecto al PASO 1:** se agrega `app.use(express.json());` debajo del middleware, y al final las rutas `GET /api/services/:sid` y `POST /api/services`.

**Qué hacer:** reemplaza todo el contenido de `src/app.js` por este archivo y guarda. El servidor se reinicia solo.

**`src/app.js`** ([ver el archivo](https://github.com/leanaraque/backend-i-94915-estudiantes/blob/main/clase-02/pasos/paso-2/src/app.js))

```js
import express from "express";
import { ServiceManager } from "./managers/ServiceManager.js";

export const app = express();
const serviceManager = new ServiceManager();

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

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.use(express.json());

app.get("/api/services", (req, res) => {
  const services = serviceManager.getServices();
  return res.status(200).json({ status: "success", payload: services });
});

app.get("/api/services/:sid", (req, res) => {
  const id = Number(req.params.sid);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ status: "error", message: "El id debe ser un número entero positivo" });
  }

  const service = serviceManager.getServiceById(id);
  if (!service) {
    return res.status(404).json({ status: "error", message: `No existe un servicio con id ${id}` });
  }

  return res.status(200).json({ status: "success", payload: service });
});

app.post("/api/services", (req, res) => {
  if (!req.body) {
    return res.status(400).json({ status: "error", message: "Faltan los datos del servicio en formato JSON" });
  }

  try {
    const newService = serviceManager.addService(req.body);
    return res.status(201).json({ status: "success", payload: newService });
  } catch (error) {
    return res.status(400).json({ status: "error", message: error.message });
  }
});
```

### 4. Probar

Envía los pedidos 1 a 6, de a uno. Antes de cada uno, piensa qué código va a responder.

| Pedido | Qué prueba | Código esperado |
|---|---|---|
| 1 | Todos los servicios | 200 |
| 2 | Un servicio que existe (3) | 200 |
| 3 | Un servicio que no existe (99) | 404 |
| 4 | Un id que no es un número (abc) | 400 |
| 5 | Crear la Hidratación facial | 201, con el id 5 |
| 6 | Crear un servicio incompleto | 400 |

<details>
<summary>Las respuestas exactas de los pedidos 2 a 6</summary>

Pedido 2:

```text
HTTP/1.1 200 OK
{
  "status": "success",
  "payload": {
    "id": 3,
    "name": "Piedras calientes",
    "description": "Masaje con piedras volcánicas templadas",
    "duration": 75,
    "price": 25000,
    "category": "masajes",
    "available": false
  }
}
```

Pedido 3:

```text
HTTP/1.1 404 Not Found
{
  "status": "error",
  "message": "No existe un servicio con id 99"
}
```

Pedido 4:

```text
HTTP/1.1 400 Bad Request
{
  "status": "error",
  "message": "El id debe ser un número entero positivo"
}
```

Pedido 5:

```text
HTTP/1.1 201 Created
{
  "status": "success",
  "payload": {
    "id": 5,
    "name": "Hidratación facial",
    "description": "Sérum y mascarilla hidratante",
    "duration": 30,
    "price": 12000,
    "category": "faciales",
    "available": true
  }
}
```

Pedido 6:

```text
HTTP/1.1 400 Bad Request
{
  "status": "error",
  "message": "Faltan campos obligatorios: description, duration, category, available"
}
```

</details>

**¿Dónde quedó la Hidratación facial?** Un experimento de un minuto:

1. Envía el **pedido 1**. Tienes que ver **cinco** servicios: al final, la Hidratación facial con `"id": 5`.
2. En la terminal del servidor, presiona **Ctrl + C** para apagarlo (si pregunta `¿Desea terminar el trabajo por lotes (S/N)?`, escribe **S** y Enter). Vuelve a aparecer `PS C:\...>`.
3. Prende el servidor otra vez:

   ```powershell
   npm run dev
   ```

4. Envía el **pedido 1** de nuevo. Solo hay **cuatro** servicios: **la Hidratación facial desapareció**.

**Por qué:** el catálogo vive en la memoria del programa. Cuando el servidor se reinicia, vuelve a los cuatro servicios iniciales. Lo mismo pasa cada vez que guardas un archivo con un cambio, porque `npm run dev` reinicia el servidor solo. No es un error de tu código: es lo esperado hasta la Clase 3, donde lo guardamos en un archivo.

<details>
<summary>Los conceptos de este bloque, en lenguaje sencillo y con ejemplos</summary>

- **Extensión de VS Code:** un agregado que le suma funciones al editor. REST Client es una: permite enviar pedidos HTTP desde un archivo de texto.
- **Archivo `.http`:** un archivo de texto con pedidos escritos tal como viajan: el método y la dirección en la primera línea, los encabezados abajo y, después de una línea en blanco, los datos. Cada pedido empieza con `###`. REST Client agrega arriba de cada uno el botón **Send Request**.
- **Por qué no alcanza el navegador:** al escribir una dirección, el navegador siempre hace un GET. Para un POST (crear) hace falta un cliente que permita elegir el método y mandar datos.
- **Parámetro de ruta:** una parte variable de la dirección. En la ruta `/api/services/:sid`, los dos puntos dicen "acá va cualquier valor". Si piden `/api/services/3`, Express guarda `"3"` en `req.params.sid`.
- **Texto contra número:** lo que viene en la dirección siempre es texto. `"3"` no es igual a `3` con `===` (Clase 1), por eso `getServiceById("3")` no encontraría nada. `Number("3")` lo convierte.
- **`NaN`** (Not a Number, "no es un número"): lo que devuelve `Number("abc")`. Es el resultado de una conversión que no se pudo hacer.
- **`Number.isInteger(id)`:** responde `true` solo si `id` es un número entero. Con `NaN` o con `2.5` responde `false`. Es la misma validación que hicimos con el `PORT`.
- **400 contra 404:** 400 es "pediste mal" (`abc` no puede ser un id). 404 es "pediste bien, pero eso no existe" (no hay servicio 99). La diferencia le dice a la app qué mostrar: "revisa lo que escribiste" o "ese servicio no está".
- **`null`:** lo que devuelve `getServiceById` cuando no encuentra el servicio. `!service` es verdadero cuando `service` es `null`.
- **Body (cuerpo):** los datos que viajan dentro del pedido, abajo de los encabezados. En un POST, es el servicio a crear, en JSON.
- **Encabezado `Content-Type: application/json`:** una línea del pedido que avisa "los datos que mando son JSON". Sin ella, el servidor no sabe cómo leerlos.
- **`express.json()`:** un middleware que viene con Express. Lee el body en JSON y lo deja como objeto en `req.body`. Sin él, o sin el `Content-Type`, `req.body` queda `undefined`.
- **201:** "creado". Se usa en lugar de 200 cuando el pedido agregó algo nuevo.
- **`try/catch` (Clase 1):** `addService` lanza un error si falta un campo; `catch` lo atrapa y respondemos un 400 con su mensaje, en lugar de que el pedido falle.
- **Memoria:** el catálogo vive mientras el programa está prendido. Cada vez que el servidor se reinicia (también cuando `npm run dev` lo reinicia al guardar), vuelve a los cuatro servicios iniciales.

</details>

## Tu turno 2 · Solo los faciales

En `src/app.js`, completa la ruta `GET /api/services` para que, si la dirección trae `?category=...`, devuelva solo los servicios de esa categoría. Si no la trae, todos. Prueba con los pedidos 7 y 8.

Pistas: `req.query.category` trae lo que va después de `category=`. `services.filter(...)` se queda con los que cumplen una condición (Clase 1). Hace falta `let` en lugar de `const`, porque `services` puede cambiar.

**Extra:** que `?available=false` devuelva solo los no disponibles (pedido 9). Cuidado: llega como texto.

<details>
<summary>Respuesta: <code>src/app.js</code> completo</summary>

**`src/app.js`** ([ver el archivo](https://github.com/leanaraque/backend-i-94915-estudiantes/blob/main/clase-02/pasos/tu-turno-2/src/app.js))

```js
import express from "express";
import { ServiceManager } from "./managers/ServiceManager.js";

export const app = express();
const serviceManager = new ServiceManager();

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

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.use(express.json());

app.get("/api/services", (req, res) => {
  const category = req.query.category;
  let services = serviceManager.getServices();

  if (category) {
    services = services.filter((service) => service.category === category);
  }

  return res.status(200).json({ status: "success", payload: services });
});

app.get("/api/services/:sid", (req, res) => {
  const id = Number(req.params.sid);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ status: "error", message: "El id debe ser un número entero positivo" });
  }

  const service = serviceManager.getServiceById(id);
  if (!service) {
    return res.status(404).json({ status: "error", message: `No existe un servicio con id ${id}` });
  }

  return res.status(200).json({ status: "success", payload: service });
});

app.post("/api/services", (req, res) => {
  if (!req.body) {
    return res.status(400).json({ status: "error", message: "Faltan los datos del servicio en formato JSON" });
  }

  try {
    const newService = serviceManager.addService(req.body);
    return res.status(201).json({ status: "success", payload: newService });
  } catch (error) {
    return res.status(400).json({ status: "error", message: error.message });
  }
});
```

Pedido 7 (si el servidor se reinició al guardar, la Hidratación facial no está: envía el 5 y después el 7 para ver las dos):

```text
HTTP/1.1 200 OK
{
  "status": "success",
  "payload": [
    {
      "id": 4,
      "name": "Limpieza facial profunda",
      "description": "Limpieza, extracción y mascarilla según tipo de piel",
      "duration": 45,
      "price": 16000,
      "category": "faciales",
      "available": true
    }
  ]
}
```

Pedido 8: una lista vacía con 200. "No hay servicios de esa categoría" no es un error.

```text
HTTP/1.1 200 OK
{
  "status": "success",
  "payload": []
}
```

</details>

<details>
<summary>Respuesta del extra: filtro por disponibilidad</summary>

La query siempre llega como texto: `?available=false` trae `"false"`. Y `Boolean("false")` da `true`, porque cualquier texto con algo adentro cuenta como verdadero. Por eso se compara con el texto exacto. Si llega otro valor, se responde 400.

**`src/app.js`** ([ver el archivo](https://github.com/leanaraque/backend-i-94915-estudiantes/blob/main/clase-02/pasos/tu-turno-2-extra/src/app.js))

```js
import express from "express";
import { ServiceManager } from "./managers/ServiceManager.js";

export const app = express();
const serviceManager = new ServiceManager();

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

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.use(express.json());

app.get("/api/services", (req, res) => {
  const category = req.query.category;
  const available = req.query.available;
  let services = serviceManager.getServices();

  if (category) {
    services = services.filter((service) => service.category === category);
  }

  if (available === "true") {
    services = services.filter((service) => service.available === true);
  } else if (available === "false") {
    services = services.filter((service) => service.available === false);
  } else if (available !== undefined) {
    return res.status(400).json({ status: "error", message: "available debe ser true o false" });
  }

  return res.status(200).json({ status: "success", payload: services });
});

app.get("/api/services/:sid", (req, res) => {
  const id = Number(req.params.sid);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ status: "error", message: "El id debe ser un número entero positivo" });
  }

  const service = serviceManager.getServiceById(id);
  if (!service) {
    return res.status(404).json({ status: "error", message: `No existe un servicio con id ${id}` });
  }

  return res.status(200).json({ status: "success", payload: service });
});

app.post("/api/services", (req, res) => {
  if (!req.body) {
    return res.status(400).json({ status: "error", message: "Faltan los datos del servicio en formato JSON" });
  }

  try {
    const newService = serviceManager.addService(req.body);
    return res.status(201).json({ status: "success", payload: newService });
  } catch (error) {
    return res.status(400).json({ status: "error", message: error.message });
  }
});
```

Pedido 9:

```text
HTTP/1.1 200 OK
{
  "status": "success",
  "payload": [
    {
      "id": 3,
      "name": "Piedras calientes",
      "description": "Masaje con piedras volcánicas templadas",
      "duration": 75,
      "price": 25000,
      "category": "masajes",
      "available": false
    }
  ]
}
```

</details>

<details>
<summary>Los conceptos de este bloque, en lenguaje sencillo y con ejemplos</summary>

- **Query:** la parte de la dirección que va después del `?`. Sirve para filtros u opciones, no para decir cuál. En `/api/services?category=faciales`, la query es `category=faciales`.
- **`req.query`:** donde Express deja la query, como objeto. Con `?category=faciales`, `req.query.category` vale `"faciales"`. Si la dirección no trae `category`, vale `undefined`.
- **Varias opciones en la query:** se separan con `&`: `?category=masajes&available=true`.
- **Parámetro contra query:** el parámetro (`/3`) dice **cuál** recurso. La query (`?category=faciales`) dice **cómo** filtrar la lista. Por eso el parámetro va en una ruta aparte (`/api/services/:sid`) y la query usa la misma ruta del listado.
- **`let` contra `const`:** `const` no se puede volver a asignar. `let` sí: `services` empieza con todo el catálogo y, si hay filtro, se reemplaza por la lista filtrada.
- **`if (category)`:** es verdadero si `category` tiene texto. Si es `undefined` (no vino) o `""` (vino vacío), es falso y no se filtra.
- **`filter` (Clase 1):** recorre el arreglo y devuelve uno nuevo con los elementos que cumplen la condición. Si ninguno la cumple, devuelve `[]`. Una lista vacía también es una respuesta correcta (200): "no hay servicios de esa categoría".
- **La trampa de `Boolean("false")`:** da `true`, porque para JavaScript cualquier texto con algo adentro cuenta como verdadero. Como la query siempre llega como texto, `available` vale `"false"` (con comillas) y hay que compararlo con el texto exacto: `available === "false"`.

</details>

## Pre-entrega 2 · Endpoints REST para servicios

Se entrega el **mismo repositorio** de la pre-entrega 1, con lo de hoy y lo que falta. La consigna completa está en la plataforma.

| Requisito | Estado |
|---|---|
| Express 5, ESM y dotenv; `app.js` con las rutas y `server.js` con el puerto de `env.config.js` | Hecho en clase |
| Una sola instancia de `ServiceManager` para todas las rutas | Hecho en clase |
| Middleware que anota cada pedido (método y dirección) | Hecho en clase |
| `GET /api/services` con filtro `?category=` | Hecho en clase (Tu turno 2) |
| `GET /api/services` con filtro `?available=true` o `false` | Extra de hoy. Si no lo hiciste, está resuelto arriba |
| `GET /api/services/:sid` con 200, 400 y 404 | Hecho en clase |
| `POST /api/services` con 201 y 400 | Hecho en clase |
| `PUT /api/services/:sid` sin cambiar el id | **Te falta** |
| `DELETE /api/services/:sid` con 200 y 404 | **Te falta** |
| README con instalación, variables, endpoints y ejemplos | **Te falta** |
| `.env.example` y `.gitignore`; sin `node_modules` ni `.env` en GitHub | Hecho en la Clase 1 |

### Cómo encarar PUT y DELETE (sin el código resuelto)

Los dos siguen el molde de `GET /api/services/:sid`. Usan el `updateService` y el `deleteService` de tu pre-entrega 1.

**`PUT /api/services/:sid`** (cambiar un servicio):
1. Escribe la ruta con `app.put(...)`, con la misma dirección que la de buscar por id.
2. Convierte y valida el id igual que en la ruta de buscar: si no es un entero positivo, **400**.
3. Si no llegó el body (`!req.body`), **400**, como en el POST.
4. Llama a `serviceManager.updateService(id, req.body)`. Si devuelve `null` (no existe), **404**.
5. Si salió bien, **200** con el servicio actualizado en `payload`.
6. El id no puede cambiar: si el body trae `"id": 99`, el servicio tiene que seguir con su id. Eso lo resuelve tu `updateService` (pre-entrega 1).

**`DELETE /api/services/:sid`** (borrar un servicio):
1. `app.delete(...)` con la misma dirección.
2. Mismo control del id: **400** si no es válido.
3. Llama a `serviceManager.deleteService(id)`. Si devuelve `null` (no existía), **404**.
4. Si se borró, **200** con un `message`, por ejemplo `"Servicio eliminado"`.

Agrega estos pedidos al final de tu `requests.http` para probarlos (no hace falta tocarlos):

```http
### 10. Cambiar el precio del masaje relajante
PUT http://localhost:8080/api/services/1
Content-Type: application/json

{
  "name": "Masaje relajante",
  "description": "Masaje corporal completo con aceites tibios",
  "duration": 60,
  "price": 19000,
  "category": "masajes",
  "available": true
}

### 11. Intentar cambiar el id (tiene que seguir siendo 2)
PUT http://localhost:8080/api/services/2
Content-Type: application/json

{
  "id": 99,
  "price": 21000
}

### 12. Cambiar un servicio que no existe
PUT http://localhost:8080/api/services/99
Content-Type: application/json

{
  "price": 1000
}

### 13. Borrar las piedras calientes
DELETE http://localhost:8080/api/services/3

### 14. Borrar un servicio que no existe
DELETE http://localhost:8080/api/services/99

### 15. Borrar con un id que no es un número
DELETE http://localhost:8080/api/services/abc
```

| Pedido | Código esperado |
|---|---|
| 10 | 200, con `price: 19000` |
| 11 | 200, y el servicio sigue con `id: 2` (si tu `updateService` exige los seis campos, puede ser 400: los dos son válidos si lo explicas en el README) |
| 12 | 404 |
| 13 | 200. Después, el pedido 2 da 404 |
| 14 | 404 |
| 15 | 400 |

### El README

Agrega al `README.md` de tu repositorio:
- Cómo instalar y ejecutar: `npm install` y `npm run dev` (o `npm start`).
- Las variables de entorno: `PORT` y `NODE_ENV`, y que se copian de `.env.example` a `.env`.
- Una tabla con los endpoints: método, dirección, qué hace y qué códigos responde.
- Un ejemplo de pedido y su respuesta (puedes copiar el pedido 5 y su respuesta).

Para subirlo a GitHub: [Clase 1 · Subir la pre-entrega a GitHub](../clase-01/README.md#subir-la-pre-entrega-a-github).

**Qué evitar** (lo pide la consigna): mandar el `id` en el POST, permitir cambiar el `id` con PUT, escribir la lógica del catálogo en `app.js` (va en `ServiceManager`), crear un `ServiceManager` dentro de cada ruta, responder errores con 200, y adelantar routers, controllers o archivos JSON.

## Problemas frecuentes

| Síntoma | Solución |
|---|---|
| `npm.ps1 no se puede cargar porque la ejecución de scripts está deshabilitada` | [Guía de ayuda, sección 5.1](../ayuda/node-y-npm-no-responden.md#51-npmps1-no-se-puede-cargar-porque-la-ejecución-de-scripts-está-deshabilitada) |
| `listen EADDRINUSE: address already in use :::8080` | Hay otro servidor prendido en otra terminal: córtalo con **Ctrl + C** o cierra esa terminal |
| `Cannot find package 'express'` | `npm install express@5` dentro de la carpeta del proyecto |
| `does not provide an export named 'app'` | Reemplaza `src/app.js` entero por el del paso |
| El navegador dice **No se puede acceder a este sitio** | El servidor no está prendido: mira la terminal y ejecuta `npm run dev` |
| `Cannot GET /api/...` | La dirección no coincide con ninguna ruta: revisa letra por letra |
| No aparece **Send Request** | Instala REST Client y revisa que el archivo se llame `requests.http` |
| El POST responde `Faltan los datos del servicio en formato JSON` | Falta la línea `Content-Type: application/json` o la línea en blanco antes de los datos |
| El POST responde una página con `SyntaxError` | El JSON tiene un error: comillas simples o una coma después del último dato |
| El servicio que creaste desapareció | El servidor se reinició: el catálogo vive en memoria (se resuelve en la Clase 3) |

## Próxima clase

**Clase 3 · sábado 9 de enero.** Guardamos el catálogo en un archivo para que no se pierda al reiniciar, y llegan las primeras reservas del spa. Empezamos con un repaso de 10 minutos.
