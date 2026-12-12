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

**3. PASO 1.** Copia el contenido de cada archivo de [`pasos/paso-1/`](pasos/paso-1/) en el tuyo (reemplaza todo `package.json`) y ejecuta:

```bash
npm start
```

Tienes que ver el catálogo con tres servicios, `Servicio 99: null` y al final `Rechazado: Faltan campos obligatorios: description, duration, category, available`.

**4. PASO 2.** Instala dotenv y crea los archivos de configuración.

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

Copia los archivos de [`pasos/paso-2/`](pasos/paso-2/): `.env.example`, `.gitignore`, `src/config/env.config.js` y `src/server.js`. `package.json` no se copia: `npm install dotenv` ya le agregó la dependencia.

El archivo `.env` **no está en el repositorio** (nunca se sube). Escríbelo tú, con estas dos líneas:

| Variable | Valor | Qué es |
|---|---|---|
| `PORT` | `8080` | El puerto donde va a escuchar el servidor desde la Clase 2 |
| `NODE_ENV` | `development` | El entorno: `development`, `production` o `test` |

```text
PORT=8080
NODE_ENV=development
```

```bash
npm start
```

Las dos primeras líneas tienen que ser:

```text
Sistema Backend de Turnos y Reservas · versión 1.0.0
Entorno: development · Puerto: 8080
```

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
