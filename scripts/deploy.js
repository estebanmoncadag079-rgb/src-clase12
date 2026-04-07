import hre from "hardhat";

async function main() {
  console.log("Iniciando el despliegue de los contratos explícitamente en Ganache...\n");

  // ==============================================================
  // 1. DESPLIEGUE DE: FirstContract (del archivo primeros_pasos.sol)
  // ==============================================================
  console.log("⏳ Preparando: FirstContract...");
  try {
    // FirstContract hereda de ERC721, por lo que su constructor pide 2 strings (name, symbol)
    const name = "MiPrimerToken";
    const symbol = "MPT";

    // El string dentro de getContractFactory DEBE ser exactamente el nombre de tu "contract XYZ { ... }"
    const FirstContractFactory = await hre.ethers.getContractFactory("FirstContract");

    const firstContract = await FirstContractFactory.deploy(name, symbol);
    await firstContract.waitForDeployment();

    const address1 = await firstContract.getAddress();
    console.log(`✅ ¡FirstContract desplegado con éxito!`);
    console.log(`📌 Dirección: ${address1}`);
    console.log(`📌 Argumentos: "${name}", "${symbol}"\n`);
  } catch (error) {
    console.error(`❌ Error desplegando FirstContract: ${error.message}\n`);
  }

  // ==============================================================
  // 2. DESPLIEGUE DE: variables_modifiers (del archivo variables_modifers.sol)
  // ==============================================================
  console.log("⏳ Preparando: variables_modifiers...");
  try {
    // El nombre que buscamos es "variables_modifiers" (tal cual declaraste en contract variables_modifiers)
    const VariablesModifiersFactory = await hre.ethers.getContractFactory("variables_modifiers");

    // IMPORTANT: Este contrato NO tiene un constructor que reciba parámetros explicados.
    // Intentar pasar ["variables_modifiers", "VM"] aquí causaría un error "Too many arguments".
    // Por ende, llamamos a deploy() vacío.
    const variablesModifiers = await VariablesModifiersFactory.deploy();
    await variablesModifiers.waitForDeployment();

    const address2 = await variablesModifiers.getAddress();
    console.log(`✅ ¡variables_modifiers desplegado con éxito!`);
    console.log(`📌 Dirección: ${address2}`);
    console.log(`📌 Argumentos: Ninguno (No tiene constructor que los requiera)\n`);
  } catch (error) {
    console.error(`❌ Error desplegando variables_modifiers: ${error.message}\n`);
  }

  // ==============================================================
  // 3. DESPLIEGUE DE: data_structures (del archivo 3_estructuras_datos.sol)
  // ==============================================================
  console.log("⏳ Preparando: data_structures...");
  try {
    // El nombre que buscamos es "data_structures" (tal cual declaraste en contract data_structures)
    const DataStructuresFactory = await hre.ethers.getContractFactory("data_structures");

    // IMPORTANT: Este contrato NO tiene un constructor que reciba parámetros explicados.
    // Por ende, llamamos a deploy() vacío.
    const dataStructures = await DataStructuresFactory.deploy();
    await dataStructures.waitForDeployment();

    const address3 = await dataStructures.getAddress();
    console.log(`✅ ¡data_structures desplegado con éxito!`);
    console.log(`📌 Dirección: ${address3}`);
    console.log(`📌 Argumentos: Ninguno (No tiene constructor que los requiera)\n`);
  } catch (error) {
    console.error(`❌ Error desplegando data_structures: ${error.message}\n`);
  }

  // ==============================================================
  // 4. DESPLIEGUE DE: functions (del archivo 4_funciones.sol)
  // ==============================================================
  console.log("⏳ Preparando: functions...");
  try {
    // El nombre que buscamos es "functions" (tal cual declaraste en contract functions)
    const FunctionsFactory = await hre.ethers.getContractFactory("functions");

    // IMPORTANT: Este contrato NO tiene un constructor que reciba parámetros explicados.
    // Por ende, llamamos a deploy() vacío.
    const functions = await FunctionsFactory.deploy();
    await functions.waitForDeployment();

    const address4 = await functions.getAddress();
    console.log(`✅ ¡functions desplegado con éxito!`);
    console.log(`📌 Dirección: ${address4}`);
    console.log(`📌 Argumentos: Ninguno (No tiene constructor que los requiera)\n`);
  } catch (error) {
    console.error(`❌ Error desplegando functions: ${error.message}\n`);
  }

  // ==============================================================
  // 5. DESPLIEGUE DE: ethSend (del archivo 5_payable.sol)
  // ==============================================================
  console.log("⏳ Preparando: ethSend...");
  try {
    // El nombre que buscamos es "ethSend" (tal cual declaraste en contract ethSend)
    const EthSendFactory = await hre.ethers.getContractFactory("ethSend");

    // IMPORTANT: Este contrato tiene un constructor payable, pero no recibe parámetros explícitos.
    // Por ende, llamamos a deploy() vacío.
    const ethSend = await EthSendFactory.deploy();
    await ethSend.waitForDeployment();

    const address5 = await ethSend.getAddress();
    console.log(`✅ ¡ethSend desplegado con éxito!`);
    console.log(`📌 Dirección: ${address5}`);
    console.log(`📌 Argumentos: Ninguno (No tiene constructor que los requiera)\n`);
  } catch (error) {
    console.error(`❌ Error desplegando ethSend: ${error.message}\n`);
  }

  // ==============================================================
  // 6. DESPLIEGUE DE: ethReceiver (del archivo 5_payable.sol)
  // ==============================================================
  console.log("⏳ Preparando: ethReceiver...");
  try {
    // El nombre que buscamos es "ethReceiver" (tal cual declaraste en contract ethReceiver)
    const EthReceiverFactory = await hre.ethers.getContractFactory("ethReceiver");

    // IMPORTANT: Este contrato tiene un constructor payable, pero no recibe parámetros explícitos.
    // Por ende, llamamos a deploy() vacío.
    const ethReceiver = await EthReceiverFactory.deploy();
    await ethReceiver.waitForDeployment();

    const address6 = await ethReceiver.getAddress();
    console.log(`✅ ¡ethReceiver desplegado con éxito!`);
    console.log(`📌 Dirección: ${address6}`);
    console.log(`📌 Argumentos: Ninguno (No tiene constructor que los requiera)\n`);
  } catch (error) {
    console.error(`❌ Error desplegando ethReceiver: ${error.message}\n`);
  }

  // ==============================================================
  // 7. DESPLIEGUE DE: Fallback_Receive (del archivo 6_fallback_receive.sol)
  // ==============================================================
  console.log("⏳ Preparando: Fallback_Receive...");
  try {
    // El nombre que buscamos es "Fallback_Receive" (tal cual declaraste en contract Fallback_Receive)
    const FallbackReceiveFactory = await hre.ethers.getContractFactory("Fallback_Receive");

    // IMPORTANT: Este contrato tiene un constructor payable, pero no recibe parámetros explícitos.
    // Por ende, llamamos a deploy() vacío.
    const fallbackReceive = await FallbackReceiveFactory.deploy();
    await fallbackReceive.waitForDeployment();

    const address7 = await fallbackReceive.getAddress();
    console.log(`✅ ¡Fallback_Receive desplegado con éxito!`);
    console.log(`📌 Dirección: ${address7}`);
    console.log(`📌 Argumentos: Ninguno (No tiene constructor que los requiera)\n`);
  } catch (error) {
    console.error(`❌ Error desplegando Fallback_Receive: ${error.message}\n`);
  }

  // ==============================================================
  // 8. DESPLIEGUE DE: maths (del archivo 7_maths.sol)
  // ==============================================================
  console.log("⏳ Preparando: maths...");
  try {
    // El nombre que buscamos es "maths" (tal cual declaraste en contract maths)
    const MathsFactory = await hre.ethers.getContractFactory("maths");

    // IMPORTANT: Este contrato tiene un constructor payable, pero no recibe parámetros explícitos.
    // Por ende, llamamos a deploy() vacío.
    const maths = await MathsFactory.deploy();
    await maths.waitForDeployment();

    const address8 = await maths.getAddress();
    console.log(`✅ ¡maths desplegado con éxito!`);
    console.log(`📌 Dirección: ${address8}`);
    console.log(`📌 Argumentos: Ninguno (No tiene constructor que los requiera)\n`);
  } catch (error) {
    console.error(`❌ Error desplegando maths: ${error.message}\n`);
  }






  console.log(`=================================================`);
  console.log(`🎉 PROCESO DE DESPLIEGUE FINALIZADO`);
  console.log(`=================================================`);
}

main().catch((error) => {
  console.error("Error crítico durante el despliegue:", error);
  process.exitCode = 1;
});
