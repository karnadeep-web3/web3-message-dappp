const hre = require("hardhat");

async function main() {
  const CONTRACT_ADDRESS = "0xfB2374606c3f4fE654576e3b39dE36a03F085Df3";

  const MessageStorage = await hre.ethers.getContractFactory("MessageStorage");
  const contract = MessageStorage.attach(CONTRACT_ADDRESS);

  // Read message
  const currentMessage = await contract.getMessage();
  console.log("Current message:", currentMessage);

  // Update message
  const tx = await contract.setMessage("Message updated from Hardhat");
  await tx.wait();

  console.log("Message updated");

  // Read again
  const updatedMessage = await contract.getMessage();
  console.log("Updated message:", updatedMessage);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
