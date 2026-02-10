const hre = require("hardhat");

async function main() {
const CONTRACT_ADDRESS = ethers.getAddress(
  "0x3647cba47e0a81c2b87479a8ebe7b5a720d9858"
);


  const HelloWeb3 = await hre.ethers.getContractAt(
    "HelloWeb3",
    CONTRACT_ADDRESS
  );

  const message = await HelloWeb3.greet();
  console.log("Contract says:", message);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
