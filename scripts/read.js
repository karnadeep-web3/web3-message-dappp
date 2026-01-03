const hre = require("hardhat");

async function main() {
  const address = "0xFE0A2C4Eb988738F15519a458952A2b134de3449";
  const contract = await hre.ethers.getContractAt("HelloWeb3", address);
  console.log(await contract.greet());
}

main().catch(console.error);

