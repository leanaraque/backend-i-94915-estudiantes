# Si `node -v` o `npm -v` no responden

Esta guía es para cuando escribes `node -v` y `npm -v` en la terminal de VS Code y no aparece lo esperado: no pasa nada, sale un error o aparece algo raro. Está pensada para Windows. Los pasos para macOS y para Linux están al final, en desplegables.

Ve en orden: primero mira qué ves en la pantalla (sección 1) y salta a la parte que te toca.

## Lo que tendrías que ver

En VS Code: menú **Terminal** > **New Terminal**. Abajo se abre un panel con una línea parecida a esta (el "prompt": el lugar donde la terminal espera que escribas):

```text
PS C:\Users\tu-usuario>
```

Escribe **a mano** el primer comando y presiona **Enter**. Después, el segundo y **Enter**:

```bash
node -v
npm -v
```

Tienen que aparecer dos números, uno debajo de cada comando. Por ejemplo:

```text
v26.15.0
11.6.2
```

Tus números pueden ser otros. Sirve cualquier `v22`, `v24` o `v26`, o una versión más nueva.

> **Escríbelos a mano, no los copies del chat de Zoom.** Si copias el mensaje entero, se pegan también el nombre de quien lo escribió y la hora (por ejemplo `Usted 11:48`). La terminal intenta ejecutar esa palabra como si fuera un comando y falla.

## 1. Qué ves y adónde ir

| Qué ves | Ve a |
|---|---|
| Escribo y no aparece nada, ni siquiera lo que tecleo | [2. No aparece lo que escribes](#2-no-aparece-lo-que-escribes) |
| Aparece lo que escribí, presiono Enter y no pasa nada | [3. La terminal está ocupada o colgada](#3-la-terminal-está-ocupada-o-colgada) |
| Aparece un `>` solo, o el texto `Welcome to Node.js` | [3. La terminal está ocupada o colgada](#3-la-terminal-está-ocupada-o-colgada) |
| `node : El término 'node' no se reconoce...` (o `is not recognized`) | [4. Windows no encuentra Node.js](#4-windows-no-encuentra-nodejs) |
| `node -v` funciona pero `npm -v` da error | [5. Node.js responde y npm no](#5-nodejs-responde-y-npm-no) |
| Aparece una versión, pero es `v20` o menor | [6. Aparece una versión vieja](#6-aparece-una-versión-vieja) |
| `Acceso denegado`, `no es una aplicación Win32 válida` o el antivirus avisa algo | [7. Windows o el antivirus bloquean Node.js](#7-windows-o-el-antivirus-bloquean-nodejs) |
| El prompt se ve como `usuario@PC:~$` o `$` en vez de `PS C:\...>` | [8. La terminal no es PowerShell](#8-la-terminal-no-es-powershell) |
| Probé todo y sigue sin funcionar | [9. Qué enviarle al profesor](#9-qué-enviarle-al-profesor) |

## 2. No aparece lo que escribes

Lo que tecleas se está escribiendo en otro lado.

1. **Haz clic dentro del panel de la terminal**, justo sobre la línea del prompt, y vuelve a escribir.
2. Mira las pestañas de arriba del panel: tienen que decir **TERMINAL** y esa tiene que estar marcada. Si estás en **OUTPUT**, **DEBUG CONSOLE** o **PROBLEMS**, haz clic en **TERMINAL**. Esas otras pestañas solo muestran información y no aceptan comandos.
3. Si el panel está vacío y sin prompt, espera unos segundos: la primera vez PowerShell puede tardar en cargar.
4. Si después de 30 segundos sigue vacío, cierra esa terminal con el ícono del tacho de basura (arriba a la derecha del panel) y abre otra con **Terminal** > **New Terminal**.

## 3. La terminal está ocupada o colgada

Una terminal hace una sola cosa a la vez. Si quedó un programa corriendo, no acepta comandos nuevos hasta que lo detengas.

- **Si ves un `>` solo o el texto `Welcome to Node.js`:** escribiste `node` sin el `-v` y entraste al REPL (Read-Eval-Print Loop: una consola de Node.js para probar JavaScript línea por línea). Ahí `node -v` no es un comando válido. Para salir, presiona **Ctrl + C** dos veces (o escribe `.exit` y Enter). Vuelve a aparecer el prompt `PS C:\...>`.
- **Si hay un programa corriendo** (por ejemplo, dejaste un `npm start` o un `npm run dev` funcionando): presiona **Ctrl + C**. Si pregunta `¿Desea terminar el trabajo por lotes (S/N)?`, responde `S` y Enter.
- **Si no responde a nada:** ciérrala con el tacho de basura y abre otra (**Terminal** > **New Terminal**).

## 4. Windows no encuentra Node.js

El mensaje puede verse de cualquiera de estas formas, según el idioma de Windows y el tipo de terminal:

```text
node : El término 'node' no se reconoce como nombre de un cmdlet, función, archivo de script o programa ejecutable.
'node' no se reconoce como un comando interno o externo, programa o archivo por lotes ejecutable.
node : The term 'node' is not recognized as the name of a cmdlet, function, script file, or operable program.
'node' is not recognized as an internal or external command, operable program or batch file.
bash: node: command not found
```

Todos dicen lo mismo: **la terminal no encuentra el programa `node`**. Hay dos causas posibles: Node.js no está instalado, o está instalado pero su carpeta no está en el PATH.

> **Qué es el PATH.** Es una lista de carpetas donde la terminal busca un programa cuando escribes su nombre. Cuando escribes `node`, Windows revisa esas carpetas una por una buscando `node.exe`. Si la carpeta donde se instaló Node.js no está en la lista, la terminal responde "no se reconoce", aunque el programa esté instalado.

### 4.1 ¿Instalaste Node.js después de abrir VS Code?

Es la causa más común. La terminal de VS Code recibe el PATH una sola vez, cuando se abre VS Code. Si instalaste Node.js con VS Code abierto, esa terminal no se entera.

1. Cierra **todas** las ventanas de VS Code (menú **File** > **Exit**). Cerrar solo la terminal no alcanza.
2. Vuelve a abrir VS Code, abre una terminal nueva y prueba `node -v`.
3. Si sigue igual, **reinicia la computadora** y prueba de nuevo.

### 4.2 Comprueba si Node.js está instalado

En la terminal de VS Code, escribe:

```powershell
Test-Path "C:\Program Files\nodejs\node.exe"
```

- Si responde **`True`**: Node.js está instalado, pero su carpeta no está en el PATH. Ve a [4.4](#44-agregar-nodejs-al-path).
- Si responde **`False`**: Node.js no está en la carpeta de siempre. Sigue con 4.3.

### 4.3 Instalar (o reinstalar) Node.js

1. Entra a [nodejs.org/es/download](https://nodejs.org/es/download) y descarga el **Instalador de Windows (.msi)** de la versión **LTS** (Long Term Support: la versión estable, con soporte largo).
   - Si tu computadora tiene procesador ARM (por ejemplo, algunas Surface o notebooks con Snapdragon), elige **ARM64**. Si no sabes, es **x64**. Lo puedes ver en **Configuración** > **Sistema** > **Información** > **Tipo de sistema**.
2. Ejecuta el instalador y deja todas las opciones como vienen. En la pantalla **Custom Setup** comprueba que **Add to PATH** no tenga una cruz roja. Si la tiene, haz clic y elige **Will be installed on local hard drive**.
3. Si el instalador ofrece **Repair** (porque ya estaba instalado), elige esa opción.
4. Cuando termine, cierra **todas** las ventanas de VS Code (**File** > **Exit**), vuelve a abrirlo y prueba `node -v` y `npm -v` en una terminal nueva.

Si el instalador te pide una contraseña de administrador que no tienes (pasa en computadoras del trabajo), ve a [7.3](#73-computadora-sin-permisos-de-administrador).

### 4.4 Agregar Node.js al PATH

Primero prueba la forma más simple: reinstalar con la opción **Repair** ([4.3](#43-instalar-o-reinstalar-nodejs)). Si aun así no funciona, agrégalo a mano:

1. Presiona **Windows + R**, escribe `sysdm.cpl` y Enter.
2. Pestaña **Opciones avanzadas** > botón **Variables de entorno**.
3. En el cuadro de arriba (**Variables de usuario**), selecciona **Path** y haz clic en **Editar**. Si no existe, haz clic en **Nueva**, escribe `Path` como nombre y `C:\Program Files\nodejs\` como valor, y salta al paso 5.
4. Haz clic en **Nuevo** y escribe:

   ```text
   C:\Program Files\nodejs\
   ```

5. **Aceptar** en las tres ventanas.
6. Cierra **todas** las ventanas de VS Code, vuelve a abrirlo y prueba de nuevo.

<details>
<summary>Recargar el PATH sin cerrar VS Code (opcional)</summary>

Si no quieres cerrar VS Code, este comando le pide a Windows el PATH actualizado y se lo da a la terminal que tienes abierta. Solo sirve para esa terminal: las nuevas lo toman solas después de reiniciar VS Code.

```powershell
$env:Path = [Environment]::GetEnvironmentVariable("Path", "Machine") + ";" + [Environment]::GetEnvironmentVariable("Path", "User")
```

Después prueba `node -v`.

</details>

### 4.5 Si instalaste Node.js con nvm-windows

nvm-windows (Node Version Manager para Windows) es un programa para tener varias versiones de Node.js y cambiar entre ellas. Si lo usas, Node.js no queda en `C:\Program Files\nodejs`, y `node` solo funciona después de elegir una versión:

```powershell
nvm list
nvm use 26.15.0
```

Cambia `26.15.0` por un número de los que muestra `nvm list`. Si la lista está vacía, primero instala la LTS con `nvm install lts`. `nvm use` necesita una terminal con permisos de administrador: abre PowerShell desde el menú Inicio con clic derecho > **Ejecutar como administrador**, ejecuta `nvm use` ahí y después vuelve a abrir VS Code.

Si no sabes qué es nvm, no lo usas: ignora este punto.

## 5. Node.js responde y npm no

### 5.1 `npm.ps1 no se puede cargar porque la ejecución de scripts está deshabilitada`

```text
npm : No se puede cargar el archivo C:\Program Files\nodejs\npm.ps1 porque la ejecución de scripts está deshabilitada en este sistema.
```

Windows bloquea por defecto los scripts de PowerShell (archivos `.ps1`), y npm se abre con uno de ellos. Para permitir los scripts de tu usuario, ejecuta **una sola vez**:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

Si pregunta, responde `S` (o `Y` si Windows está en inglés) y Enter. Después abre una terminal nueva y prueba `npm -v`.

`RemoteSigned` deja ejecutar los scripts creados en tu computadora y los descargados que tengan firma. Es el valor que Microsoft recomienda para quien programa. `-Scope CurrentUser` hace que el cambio sea solo para tu usuario y no necesite permisos de administrador.

Si no puedes cambiarlo (computadora del trabajo), usa `npm.cmd` en lugar de `npm`. Funciona igual y no depende de esa regla:

```powershell
npm.cmd -v
```

### 5.2 `npm` no se reconoce, pero `node` sí

npm viene dentro del instalador de Node.js. Si falta, la instalación quedó incompleta: reinstala con la opción **Repair** ([4.3](#43-instalar-o-reinstalar-nodejs)).

### 5.3 `Cannot find module` con una ruta que termina en `npm-cli.js`

La instalación de npm está dañada, casi siempre porque quedaron restos de una versión anterior:

1. **Configuración** > **Aplicaciones** > **Aplicaciones instaladas** > **Node.js** > **Desinstalar**.
2. Si después de desinstalar todavía existe la carpeta `C:\Program Files\nodejs`, bórrala.
3. Reinicia la computadora e instala de nuevo ([4.3](#43-instalar-o-reinstalar-nodejs)).

## 6. Aparece una versión vieja

Si `node -v` muestra `v20` o un número menor, tienes una versión que el curso no usa. Instala la LTS ([4.3](#43-instalar-o-reinstalar-nodejs)).

Si después de instalarla sigue apareciendo la vieja, hay dos instalaciones y Windows encuentra primero la vieja. Para verlas:

```powershell
where.exe node
```

Si aparecen dos rutas, la de arriba es la que se usa. Desinstala la vieja desde **Configuración** > **Aplicaciones** (o, si es de nvm-windows, cambia de versión con `nvm use`), cierra VS Code y vuelve a probar.

## 7. Windows o el antivirus bloquean Node.js

### 7.1 `Acceso denegado` o aviso del antivirus

Algunos antivirus bloquean `node.exe` la primera vez. Abre el antivirus, busca el aviso en el historial o la cuarentena y marca `node.exe` como permitido. Después cierra VS Code y vuelve a probar.

### 7.2 `no es una aplicación Win32 válida`

Descargaste el instalador de otra arquitectura (por ejemplo, ARM64 en una computadora x64). Desinstala Node.js e instala el que corresponde a tu computadora ([4.3](#43-instalar-o-reinstalar-nodejs), paso 1).

### 7.3 Computadora sin permisos de administrador

El instalador `.msi` necesita permisos de administrador. Sin ellos puedes usar la versión portable, que no se instala:

1. En [nodejs.org/es/download](https://nodejs.org/es/download), descarga el **Binario independiente (.zip)** de la versión LTS.
2. Descomprímelo en una carpeta tuya, por ejemplo `C:\Users\tu-usuario\node`. Adentro tiene que estar `node.exe`, directo en esa carpeta y no dentro de otra subcarpeta.
3. Agrega esa carpeta al PATH de tu usuario como en [4.4](#44-agregar-nodejs-al-path): en el paso 4, escribe esa ruta en lugar de `C:\Program Files\nodejs\`.
4. Cierra VS Code, vuelve a abrirlo y prueba. Si `npm -v` da el error de scripts, usa `npm.cmd -v` ([5.1](#51-npmps1-no-se-puede-cargar-porque-la-ejecución-de-scripts-está-deshabilitada)).

## 8. La terminal no es PowerShell

Los comandos `node -v` y `npm -v` son iguales en cualquier terminal, pero en el curso usamos PowerShell. Mira el prompt:

| Prompt | Terminal | Qué hacer |
|---|---|---|
| `PS C:\Users\...>` | PowerShell | Es la correcta |
| `C:\Users\...>` (sin `PS`) | Símbolo del sistema (cmd) | Funciona, pero los mensajes de error son otros. Mejor cambia a PowerShell |
| `usuario@PC MINGW64 ~` | Git Bash | Funciona, pero los mensajes de error son otros. Mejor cambia a PowerShell |
| `usuario@PC:~$` | WSL (Windows Subsystem for Linux: un Linux dentro de Windows) | Es otro sistema: no ve el Node.js que instalaste en Windows. Cambia a PowerShell o sigue los pasos de Linux |

Para que VS Code abra siempre PowerShell: **Ctrl + Shift + P**, escribe `Terminal: Select Default Profile`, Enter, elige **PowerShell**. Después cierra la terminal con el tacho de basura y abre otra.

## 9. Qué enviarle al profesor

Si probaste todo y sigue sin funcionar, abre una terminal nueva en VS Code, ejecuta estos comandos y envía **una captura de pantalla de la terminal completa**:

```powershell
node -v
npm -v
where.exe node
$env:Path -split ";"
```

Indica también qué versión de Windows usas (**Configuración** > **Sistema** > **Información**) y si la computadora es tuya o del trabajo.

<details>
<summary>macOS</summary>

En macOS la terminal de VS Code usa zsh. Abre una con **Terminal** > **New Terminal** y escribe `node -v` y `npm -v`, cada uno seguido de Enter. Los puntos 2 (pestaña TERMINAL) y 3 (Ctrl + C para salir del REPL o de un programa corriendo) son iguales que en Windows.

### "No se encuentra el comando"

```text
zsh: command not found: node
```

1. **Si instalaste Node.js con VS Code abierto:** ciérralo con **Cmd + Q**. Cerrar la ventana con el botón rojo no alcanza: VS Code sigue abierto en el Dock. Vuelve a abrirlo y prueba en una terminal nueva.
2. **Comprueba si está instalado:**

   ```bash
   ls /usr/local/bin/node
   ```

   Si responde `No such file or directory`, no está instalado (o lo instalaste con Homebrew o nvm, ver más abajo).
3. **Instalar:** en [nodejs.org/es/download](https://nodejs.org/es/download), descarga el **Instalador de macOS (.pkg)** de la versión LTS, ejecútalo con todas las opciones como vienen, cierra VS Code con **Cmd + Q** y vuelve a abrirlo.

### Si lo instalaste con Homebrew

Homebrew es un instalador de programas por terminal (`brew install node`). En las Mac con procesador Apple (M1 o posteriores) guarda los programas en `/opt/homebrew/bin`. Esa carpeta tiene que estar en el PATH (la lista de carpetas donde la terminal busca los programas). Si `brew` tampoco se reconoce, ejecuta una vez:

```bash
echo 'eval "$(/opt/homebrew/bin/brew shellenv)"' >> ~/.zprofile
eval "$(/opt/homebrew/bin/brew shellenv)"
```

Después abre una terminal nueva y prueba `node -v`. Si sigue sin aparecer, `brew install node`.

### Si lo instalaste con nvm

nvm (Node Version Manager) maneja varias versiones de Node.js. Si `nvm` responde `command not found`, falta cargarlo en `~/.zshrc`. El instalador de nvm agrega esas líneas al final de la instalación: vuelve a ejecutarlo ([instrucciones de nvm](https://github.com/nvm-sh/nvm#installing-and-updating)) y abre una terminal nueva. Después:

```bash
nvm install --lts
nvm alias default 'lts/*'
```

La segunda línea hace que cada terminal nueva use esa versión sin tener que elegirla.

### Versión vieja o dos instalaciones

```bash
which -a node
```

Muestra todas las copias de `node` que encuentra la terminal. La primera es la que se usa. Si es vieja (`v20` o menor), instala la LTS y desinstala la otra (o cámbiala con `nvm use --lts` si es de nvm).

### Qué enviarle al profesor

Una captura de la terminal después de ejecutar:

```bash
node -v
npm -v
which -a node
echo $PATH
sw_vers
```

</details>

<details>
<summary>Linux</summary>

En Linux la terminal de VS Code usa bash (o la que tengas configurada). Abre una con **Terminal** > **New Terminal** y escribe `node -v` y `npm -v`, cada uno seguido de Enter. Los puntos 2 (pestaña TERMINAL) y 3 (Ctrl + C para salir del REPL o de un programa corriendo) son iguales que en Windows.

### "No se encuentra el comando"

```text
node: command not found
Command 'node' not found, but can be installed with: sudo apt install nodejs
```

**No instales con `sudo apt install nodejs`.** Los repositorios de muchas distribuciones (Ubuntu, Debian, Linux Mint) traen una versión vieja de Node.js, y a veces sin npm. Usa nvm (Node Version Manager), que es la opción que recomienda [nodejs.org/es/download](https://nodejs.org/es/download) para Linux y no necesita `sudo`:

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.42.0/install.sh | bash
```

Cierra la terminal y abre otra (o ejecuta `source ~/.bashrc`). Después:

```bash
nvm install --lts
nvm alias default 'lts/*'
node -v
npm -v
```

La línea `nvm alias default` hace que cada terminal nueva use esa versión sin tener que elegirla. Si `curl` no está instalado: `sudo apt install curl` (Ubuntu, Debian, Mint) o `sudo dnf install curl` (Fedora).

### `nvm: command not found` después de instalarlo

La terminal que tienes abierta no cargó nvm. Abre una terminal nueva. Si sigue, comprueba que al final de `~/.bashrc` (o `~/.zshrc` si usas zsh) estén estas líneas, y si no están, agrégalas:

```bash
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
```

### Funciona en la terminal del sistema pero no en la de VS Code

- **Si instalaste VS Code desde Flathub (Flatpak)**, su terminal corre aislada del sistema y no ve el Node.js que instalaste. Desinstala esa versión e instala la de [code.visualstudio.com](https://code.visualstudio.com/) (paquete `.deb` o `.rpm`).
- **Si instalaste Node.js con VS Code abierto**, ciérralo por completo y vuelve a abrirlo.

### `node` funciona y `npm` no, o la versión es vieja

Pasa cuando Node.js vino de `apt`. Quítalo e instala con nvm como arriba:

```bash
sudo apt remove nodejs npm
```

Para ver todas las copias de `node` y cuál se usa (la primera):

```bash
which -a node
```

### Qué enviarle al profesor

Una captura de la terminal después de ejecutar:

```bash
node -v
npm -v
which -a node
echo $PATH
cat /etc/os-release
```

</details>
