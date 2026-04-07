import "@nomicfoundation/hardhat-toolbox";
import * as dotenv from "dotenv";
dotenv.config();

const URL = process.env.URL || "http://127.0.0.1:7545";
const PRIVATE_KEY = process.env.PRIVATE_KEY;

/** @type import('hardhat/config').HardhatUserConfig */
const config = {
  solidity: "0.8.20",
  networks: {
    ganache: {
      url: URL,
      ...(PRIVATE_KEY ? { accounts: [PRIVATE_KEY] } : {})
    }
  }
};

export default config;
