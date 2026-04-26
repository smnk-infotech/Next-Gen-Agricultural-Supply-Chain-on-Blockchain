const hre = require("hardhat");
const fs = require("fs");

async function main() {
    const AgriTrade = await hre.ethers.getContractFactory("AgriTrade");
    const agriTrade = await AgriTrade.deploy();

    await agriTrade.waitForDeployment();
    const address = await agriTrade.getAddress();

    console.log("AgriTrade deployed to:", address);

    const config = `
  export const CONTRACT_ADDRESS = "${address}";
  `;

    const dir = "../frontend/src/config";
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync("../frontend/src/config/contract.js", config);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
