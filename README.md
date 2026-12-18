# Programación Backend I · Comisión 94915 (Coderhouse)

Código de cada clase del curso. Durante todo el curso construimos el backend de **Spa Manantial**, un spa de barrio que hoy toma las reservas por WhatsApp: primero su catálogo de servicios, después una API (Application Programming Interface: la puerta por la que otras aplicaciones piden y envían datos), las reservas, la base de datos y las vistas en tiempo real.

Clases: sábados de 11 a 13 (hora de Argentina), desde el 12/12/2026.

## Cómo usar este repositorio

Cada clase tiene su carpeta:

| Carpeta | Qué tiene |
|---|---|
| `clase-NN/README.md` | Qué vimos, cómo ejecutarlo, los Tu turno con su respuesta y la tarea |
| `clase-NN/inicio/` | El proyecto como empieza la clase (desde la Clase 2): si no tienes el de la clase anterior, partes de acá |
| `clase-NN/pasos/paso-N/` | El proyecto completo tal como queda después de cada paso de la clase. Si te pierdes, copias el paso y sigues |
| `clase-NN/final/` | El resultado de la clase con comentarios que explican cada línea |

Para copiar un archivo: ábrelo en GitHub y usa el botón de copiar (los dos cuadraditos, arriba a la derecha del archivo).

## Qué necesitas instalar

| Programa | Para qué | Descarga | Documentación |
|---|---|---|---|
| Node.js (versión LTS: Long Term Support, la versión estable con soporte largo) | Ejecutar JavaScript fuera del navegador. Trae npm | [nodejs.org](https://nodejs.org/) | [nodejs.org/docs](https://nodejs.org/docs/latest/api/) |
| Visual Studio Code | Editor de código con terminal integrada | [code.visualstudio.com](https://code.visualstudio.com/) | [code.visualstudio.com/docs](https://code.visualstudio.com/docs) |
| Git | Subir tus pre-entregas a GitHub | [git-scm.com](https://git-scm.com/downloads) | [git-scm.com/doc](https://git-scm.com/doc) |
| Cuenta de GitHub | Cada pre-entrega se entrega como un repositorio público | [github.com/signup](https://github.com/signup) | [docs.github.com](https://docs.github.com/es) |

El material oficial nombra Node.js 24. Hoy la página oficial ofrece la 26 LTS: el código del curso funciona con las dos (y también con la 22).

**Comprobar la instalación.** En VS Code: menú **Terminal** > **New Terminal**, y escribe:

```bash
node -v
npm -v
```

Tienen que aparecer dos números de versión (por ejemplo, `v26.15.0` y `11.x.x`).

Si no aparecen, no pasa nada al escribir o sale un error, sigue la guía [Si node -v o npm -v no responden](ayuda/node-y-npm-no-responden.md) (Windows, macOS y Linux).

## Problemas frecuentes

| Síntoma | Causa | Solución |
|---|---|---|
| `node : El término 'node' no se reconoce...` | La terminal se abrió antes de instalar Node.js | Cierra VS Code por completo y vuelve a abrirlo. Si sigue, reinicia la computadora. Si aun así sigue, [esta guía](ayuda/node-y-npm-no-responden.md) |
| `npm : No se puede cargar el archivo C:\Program Files\nodejs\npm.ps1 porque la ejecución de scripts está deshabilitada` | Windows bloquea los scripts de PowerShell por defecto | Ejecuta una sola vez `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`, responde `S` y abre una terminal nueva |
| `code : El término 'code' no se reconoce...` (o `command not found: code` en macOS) | VS Code no está en el PATH | Windows: reinstala VS Code con la opción "Agregar a PATH". macOS: en VS Code, **Ctrl/Cmd + Shift + P** > `Shell Command: Install 'code' command in PATH` |
| `Error [ERR_MODULE_NOT_FOUND]: Cannot find module` | Falta la extensión `.js` en un `import`, o el nombre o la carpeta no coinciden | Revisa la ruta: `./managers/ServiceManager.js`, con mayúsculas iguales al archivo |
| `Cannot find package 'dotenv'` | No se instaló dotenv en esta carpeta | `npm install` dentro de la carpeta del proyecto |
| `npm error Missing script: "dev"` | El `package.json` no tiene ese script | Copia el `package.json` del paso de la clase |
| `Unexpected token` al leer `package.json` | JSON no acepta comentarios ni una coma después del último dato | Copia el `package.json` del paso de la clase |
| El archivo `.env` aparece como `.env.txt` | Se creó desde el Explorador de Windows | Créalo desde VS Code (**File** > **New File**) |
