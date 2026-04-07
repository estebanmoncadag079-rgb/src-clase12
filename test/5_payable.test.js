import { expect } from "chai";
import hre from "hardhat";

describe("TDD - Envíos con Payables (5_payable.sol)", function () {
  
  let ethSend;
  let ethReceiver;
  let deployer;

  // Arquitectura de Alto Aislamiento: Antes de CADA prueba, creamos dos contratos limpios y fondeados.
  beforeEach(async function () {
    [deployer] = await hre.ethers.getSigners();

    // 1. Despliegue de ethSend (Emisor)
    const EthSendFactory = await hre.ethers.getContractFactory("ethSend");
    
    // Aprovechando que su constructor posee el tag "payable", 
    // lo precargamos con 5 Ethers igual que cuando inyectas Value antes del Deploy en Remix.
    ethSend = await EthSendFactory.deploy({ value: hre.ethers.parseEther("5.0") });
    await ethSend.waitForDeployment();

    // 2. Despliegue de ethReceiver (Receptor)
    const EthReceiverFactory = await hre.ethers.getContractFactory("ethReceiver");
    
    // Este inicia con 0 Ethers en su billetera
    ethReceiver = await EthReceiverFactory.deploy();
    await ethReceiver.waitForDeployment();
  });

  // =========================================================
  // SUITE 1: ANÁLISIS DE ENRUTAMIENTO Y BALANCE
  // =========================================================
  describe("Patrones de Transferencia de Fondos", function () {
    
    it("Debe enviar exitosamente usando .transfer() y aumentar en 1 ETH el balance del receptor", async function () {
      const targetAddress = await ethReceiver.getAddress();

      // Invocamos la función del emisor interactuando bajo las reglas de la EVM sin enviar valor extra
      // pues el contrato emisor usará 1 ETH de sus propios 5 ETHs fondeados inicialmente.
      const tx = await ethSend.sendViaTransfer(targetAddress);
      
      // Ethers V6 detecta eventos incluso en contratos secundarios de la misma cadena
      await expect(tx).to.emit(ethReceiver, "log");

      // Verificamos que el contrato destino ahora posee 1 ETH exactamente.
      const receiverBalance = await hre.ethers.provider.getBalance(targetAddress);
      expect(receiverBalance).to.equal(hre.ethers.parseEther("1.0"));
    });

    it("Debe enviar usando .send() emitiendo estado true al ser atrapado en el flujo", async function () {
      const targetAddress = await ethReceiver.getAddress();

      const tx = await ethSend.sendViaSend(targetAddress);
      
      // Comprobamos el evento local del contrato emisor confirmando el success booleano en "true"
      await expect(tx).to.emit(ethSend, "sendStatus").withArgs(true);
      
      // Comprobamos la emisión de log() en el Smart Contract destino 
      await expect(tx).to.emit(ethReceiver, "log");

      const receiverBalance = await hre.ethers.provider.getBalance(targetAddress);
      expect(receiverBalance).to.equal(hre.ethers.parseEther("1.0"));
    });

    it("Debe enviar usando dinámicamente .call() sin limitantes agresivos de gas", async function () {
      const targetAddress = await ethReceiver.getAddress();

      const tx = await ethSend.sendViaCall(targetAddress);
      
      // Cuando la llamada .call recae explícitamente sobre el bloque receive() de destino 
      // sin funciones ejecutadas, el calldata de respuesta viaja en formato "0x".
      await expect(tx).to.emit(ethSend, "callStatus").withArgs(true, "0x");
      
      await expect(tx).to.emit(ethReceiver, "log");

      const receiverBalance = await hre.ethers.provider.getBalance(targetAddress);
      expect(receiverBalance).to.equal(hre.ethers.parseEther("1.0"));
    });
  });

  describe("Rechazo ante Insolvencia Matemática", function () {
    
    it("Debe rechazar la transacción si el contrato emisor se queda sin Ether propio", async function () {
      const targetAddress = await ethReceiver.getAddress();

      // Si llamamos esto 6 veces, siendo que lo fondeamos con 5 ETH en el beforeEach,
      // la 6ta vez el contrato perderá la capacidad de pagar y saltará una excepcion de la EVM nativa.
      for (let i = 0; i < 5; i++) {
        await ethSend.sendViaTransfer(targetAddress);
      }
      
      // La 6ta falla. 
      await expect(ethSend.sendViaTransfer(targetAddress)).to.be.reverted;
    });

  });

});
