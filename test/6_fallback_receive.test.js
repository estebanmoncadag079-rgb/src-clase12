import { expect } from "chai";
import hre from "hardhat";

describe("TDD - Fallback y Receive (6_fallback_receive.sol)", function () {
  
  let fallbackReceive;
  let deployer;
  let sender;

  // Creamos un entorno atómico usando beforeEach. 
  // Esto asegura que la Blockchain se reinicia y cada "it" corre con un estado virgen.
  beforeEach(async function () {
    // 1. Hardhat nos provee carteras de prueba mediante getSigners()
    [deployer, sender] = await hre.ethers.getSigners();

    // 2. Extraemos el artefacto de tu Smart Contract
    const FallbackReceiveFactory = await hre.ethers.getContractFactory("Fallback_Receive");
    
    // 3. Desplegamos un nuevo contrato completamente aislado para la prueba actual
    fallbackReceive = await FallbackReceiveFactory.deploy();
    await fallbackReceive.waitForDeployment();
  });

  // =========================================================
  // SUITE 1: EVALUANDO FUNCION RECEIVE()
  // =========================================================
  describe("Comportamiento de la función receive()", function () {
    
    it("Debe interceptar el Ether entrante y emitir un log('receive') cuando NO hay datos adjuntos", async function () {
      // Configuramos 1 Ether entero
      const amount = hre.ethers.parseEther("1.0");

      // Mandamos una transacción "cruda" usando el objeto sender (una de las wallets).
      // Solo indicamos el "to" (destino) y el "value". Como no enviamos "data" (calldata),
      // Solidity automáticamente redirigirá esta llamada al bloque receive()
      const tx = await sender.sendTransaction({
        to: await fallbackReceive.getAddress(),
        value: amount,
      });

      // El evento debe atrapar: string "receive", la address del sender, el value, y bytes vacíos "0x"
      await expect(tx)
        .to.emit(fallbackReceive, "log")
        .withArgs("receive", sender.address, amount, "0x");
    });

  });

  // =========================================================
  // SUITE 2: EVALUANDO FUNCION FALLBACK()
  // =========================================================
  describe("Comportamiento de la función fallback()", function () {
    
    it("Debe interceptar llamadas desconocidas y emitir un log('fallback') cuando hay calldata", async function () {
      const amount = hre.ethers.parseEther("0.5");
      
      // Creamos un "calldata" totalmente aleatorio y falso. En Solidity, esto suele ser
      // similar a tratar de invocar una función que fue borrada o no existe en el contrato.
      const randomData = hre.ethers.hexlify(hre.ethers.randomBytes(4)); 

      // Enviamos dinero pero adjuntamos esa carga de bytes extraños
      const tx = await sender.sendTransaction({
        to: await fallbackReceive.getAddress(),
        value: amount,
        data: randomData,
      });

      // Verificamos que Solidity redirigió la carga y el dinero al bloque fallback()
      // interceptando el string "fallback", tu billetera, la cantidad de ETH y la data en sucio.
      await expect(tx)
        .to.emit(fallbackReceive, "log")
        .withArgs("fallback", sender.address, amount, randomData);
    });

  });

});
