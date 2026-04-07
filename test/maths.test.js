import { expect } from "chai";
import hre from "hardhat";

describe("TDD - Contrato de Matemáticas (7_maths.sol)", function () {
  
  let MathsFactory;
  let maths;

  // Utilizamos beforeEach para asegurarnos de que en cada prueba ('it') 
  // tengamos un contrato en blanco y un entorno limpio sin acoplamiento.
  beforeEach(async function () {
    // 1. Obtener la 'fábrica' del contrato
    MathsFactory = await hre.ethers.getContractFactory("maths");
    
    // 2. Desplegar una instancia completamente nueva para cada bloque de prueba
    maths = await MathsFactory.deploy();
    
    // 3. Esperar a que la transacción de despliegue finalice en la red local de prueba (reemplazo del VM de Remix)
    await maths.waitForDeployment();
  });

  // =========================================================
  // SUITE 1: OPERACIONES ARITMÉTICAS BÁSICAS
  // =========================================================
  describe("Operaciones Básicas", function () {
    
    it("Debe realizar la suma de 10 y 15 devolviendo 25", async function () {
      // Como estamos trabajando en la Blockchain, los enteros son BigInt.
      // Por eso utilizamos la "n" minúscula (10n).
      const resultado = await maths.suma(10n, 15n);
      expect(resultado).to.equal(25n);
    });

    it("Debe realizar la resta de 50 menos 20 devolviendo 30", async function () {
      const resultado = await maths.resta(50n, 20n);
      expect(resultado).to.equal(30n);
    });

    it("Debe realizar el producto de 9 por 8 devolviendo 72", async function () {
      const resultado = await maths.prod(9n, 8n);
      expect(resultado).to.equal(72n);
    });

    it("Debe dividir 100 entre 4 devolviendo 25", async function () {
      const resultado = await maths.div(100n, 4n);
      expect(resultado).to.equal(25n);
    });

    it("Debe lanzar una excepcion (revert) al tratar de dividir por cero", async function () {
      // Gracias a la EVM, intentar dividir entre 0 causará un panic/revert.
      // Evaluaremos que nuestra llamada explícitamente se rechace.
      await expect(maths.div(10n, 0n)).to.be.reverted;
    });

  });

  // =========================================================
  // SUITE 2: OPERACIONES COMPLEJAS Y MÓDULOS
  // =========================================================
  describe("Operaciones Avanzadas y Exponenciación", function () {
    
    it("Debe calcular correctamente la exponenciación (2^3 = 8)", async function () {
      const resultado = await maths.expon(2n, 3n);
      expect(resultado).to.equal(8n);
    });

    it("Debe extraer el módulo o residuo de una division inexacta (10%3 = 1)", async function () {
      const resultado = await maths.mod(10n, 3n);
      expect(resultado).to.equal(1n);
    });
  });

  // =========================================================
  // SUITE 3: OPERACIONES NATIVAS EN SOLIDITY
  // =========================================================
  describe("Operaciones Integradas (addmod y mulmod)", function () {
    
    it("Debe calcular _addmod devolviendo los cálculos a nivel matemático e integrada de solidity", async function () {
      // addmod(x, y, k) resuelve -> (x + y) % k operando con mayor precisión
      // (5 + 5) % 3 === 10 % 3 === 1
      const [addmodOpc, mathmodOpc] = await maths._addmod(5n, 5n, 3n);
      
      expect(addmodOpc).to.equal(1n);
      expect(mathmodOpc).to.equal(1n);
      
      // Asegurar que ambos métodos en su tupla de retorno coinciden
      expect(addmodOpc).to.equal(mathmodOpc);
    });

    it("Debe calcular _mulmod devolviendo los cálculos con alta precisión geométrica", async function () {
      // mulmod(x, y, k) resuelve -> (x * y) % k operando con mayor precisión
      // (4 * 3) % 5 === 12 % 5 === 2
      const [mulmodOpc, mathmodOpc] = await maths._mulmod(4n, 3n, 5n);
      
      expect(mulmodOpc).to.equal(2n);
      expect(mathmodOpc).to.equal(2n);
    });
  });

});
