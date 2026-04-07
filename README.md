# ⛓️ Smart Contracts Development & Deployment

Este repositorio contiene la estructura y el código fuente para la compilación y despliegue de contratos inteligentes (Smart Contracts) utilizando las mejores prácticas de la industria con Node.js y Hardhat.

Los contratos han sido optimizados e integrados para correr dentro de una blockchain local (Ganache), logrando tener entornos de desarrollo limpios e iterativos.

## 🛠⚙️ Stack Tecnológico

- **Entorno de Red:** [Node.js](https://nodejs.org/en/) (Versión v24+)
- **Framework Blockchain:** [Hardhat](https://hardhat.org/) (Versión 2.x)
- **Bloque de Simulación Local:** [Ganache](https://trufflesuite.com/ganache/)
- **Librerías de Seguridad:** [OpenZeppelin Contracts v4.9.3](https://docs.openzeppelin.com/)

---

## 📋 Pre-requisitos

1. **Instalación de Node:** Asegúrate de tener Node.js versión `v24` o superior instalada en el equipo.
2. **Blockchain Local Viva:** Necesitarás descargar, instalar y ejecutar **Ganache** en tu equipo local.
3. **Workspace Activo:** Asegúrate de que los puertos de Ganache coincidan con los que Hardhat va a escuchar (comúnmente `127.0.0.1:7545`).

---

## 🚀 Configuración del Entorno de Trabajo

Clona el repositorio o úbicate sobre la carpeta raíz de tu proyecto Blockchain (`/src`), luego sigue los pasos:

### 1. Instalación de Dependencias
Instalamos todas las librerías, conectores y el entorno de Hardhat.

```bash
npm install
```

### 2. Variables de Entorno (`.env`)
En la raíz del proyecto, debes asegurarte de contar con un archivo oculto `.env` donde indiques el endpoint de la blockchain local (Ganache):

```env
# URL de la red Blockchain (En el caso de Ganache default)
URL=http://127.0.0.1:7545

# PRIV_KEY=tu_wallet_llave_privada_aqui (Opcional si Ganache está abierto)
```

> **Nota:** En Ganache las cuentas se desbloquean localmente de forma predeterminada, por eso Hardhat se encarga de usar automáticamente la primera cuenta sin exponer llaves privadas.

---

## 🔨 Compilación

La compilación validará la sintaxis de nuestros Smart Contracts (`.sol`) utilizando la versión de Solidity (`^0.8.20`) configurada en el `hardhat.config.js`.

Al compilar, se generarán los Artifacts o ABIs correspondientes. Para compilar, en la terminal corre el siguiente comando:

```bash
npx hardhat compile
```

Si todo transcurre bien verás un mensaje como: `Compiled X Solidity file successfully`.

---

## 📦 Despliegue (Deploy)

Poseemos un script automatizado `scripts/deploy.js` configurado explícitamente para listar y empujar de forma unitaria la inicialización de nuestros contratos a la Blockchain de Ganache.

Para mandar los Smart Contracts compilados hacia la red Ganache, usa el comando `run` definiendo el `--network ganache` al final de la línea:

```bash
npx hardhat run scripts/deploy.js --network ganache
```

### 📜 Contratos Incluidos
Actualmente el Deployment Script soporta el lanzamiento de los siguientes contratos:
1. **`FirstContract`**: Inicializa un Token NFT apoyado en la librería `ERC721` de OpenZeppelin, y es inicializado con 2 parámetros explícitos: `(_name, _symbol)`.
2. **`variables_modifiers`**: Contrato estático sin variables de constructor configuradas.

Toda la información del *Contract Address* que la Blockchain le asigne a cada contrato se imprimirá directamente en la consola luego de desplegarse. 

---

_Construido como parte de las mejores prácticas DevOps en la Clase 12 de Blockchain._
