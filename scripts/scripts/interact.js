const hre = require("hardhat");

async function main() {
  const CONTRACT_ADDRESS = "0xd87506B52f0a0d2E44C76e486abe3B926A505c45";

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
