const hre = require("hardhat");

async function main() {
  const [signer] = await hre.ethers.getSigners();

  console.log("Sender address:", signer.address);

  const tx = await signer.sendTransaction({
    to: signer.address,
    value: hre.ethers.parseUnits("1", "wei"),
  });

  console.log("Transaction hash:", tx.hash);

  await tx.wait();

  console.log("Transaction confirmed");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
