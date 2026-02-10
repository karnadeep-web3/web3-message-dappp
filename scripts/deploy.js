const hre = require("hardhat");

async function main() {
  const MessageStorage = await hre.ethers.getContractFactory("MessageStorage");

  const contract = await MessageStorage.deploy("Hello Web3");

  await contract.deployed();

  console.log("MessageStorage deployed to:", contract.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

