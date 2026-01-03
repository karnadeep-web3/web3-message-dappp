const hre = require("hardhat");

async function main() {
  const contractAddress = "0xFE0A2C4Eb988738F15519a458952A2b134de3449";

  const HelloWeb3 = await hre.ethers.getContractAt(
    "HelloWeb3",
    contractAddress
  );

  const message = await HelloWeb3.greet();
  console.log("Greeting from contract:", message);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });

