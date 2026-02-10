import { useState } from "react";
import { ethers } from "ethers";

// 🔴 REPLACE THIS WITH YOUR DEPLOYED CONTRACT ADDRESS
const CONTRACT_ADDRESS = "0xfB2374606c3f4fE654576e3b39dE36a03F085Df3";

// ABI of MessageStorage contract
const CONTRACT_ABI = [
  {
    "inputs": [
      {
        "internalType": "string",
        "name": "initialMessage",
        "type": "string"
      }
    ],
    "stateMutability": "nonpayable",
    "type": "constructor"
  },
  {
    "inputs": [],
    "name": "getMessage",
    "outputs": [
      {
        "internalType": "string",
        "name": "",
        "type": "string"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "string",
        "name": "newMessage",
        "type": "string"
      }
    ],
    "name": "setMessage",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  }
];

function App() {
  const [account, setAccount] = useState("");
  const [message, setMessage] = useState("");
  const [newMessage, setNewMessage] = useState("");

  // ✅ Connect Wallet
  async function connectWallet() {
    if (!window.ethereum) {
      alert("MetaMask not found");
      return;
    }

    const provider = new ethers.providers.Web3Provider(window.ethereum);
    const network = await provider.getNetwork();

    // Sepolia chainId = 11155111
    if (network.chainId !== 11155111) {
      alert("Please switch MetaMask to Sepolia testnet");
      return;
    }

    const accounts = await provider.send("eth_requestAccounts", []);
    setAccount(accounts[0]);
  }

  // ✅ Read message from blockchain
  async function readMessage() {
    const provider = new ethers.providers.Web3Provider(window.ethereum);
    const contract = new ethers.Contract(
      CONTRACT_ADDRESS,
      CONTRACT_ABI,
      provider
    );

    const msg = await contract.getMessage();
    setMessage(msg);
  }

  // ✅ Update message on blockchain
  async function updateMessage() {
    const provider = new ethers.providers.Web3Provider(window.ethereum);
    const signer = provider.getSigner();

    const contract = new ethers.Contract(
      CONTRACT_ADDRESS,
      CONTRACT_ABI,
      signer
    );

    const tx = await contract.setMessage(newMessage);
    await tx.wait();

    alert("Message updated on blockchain");
    setNewMessage("");
  }

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Web3 Message dApp</h1>

      {!account ? (
        <button
          onClick={connectWallet}
          style={{ padding: "10px 20px", fontSize: "16px" }}
        >
          Connect Wallet
        </button>
      ) : (
        <p>
          <strong>Connected Wallet:</strong> {account}
        </p>
      )}

      <hr />

      <button onClick={readMessage} disabled={!account}>
        Read Message
      </button>

      <p>
        <strong>Stored Message:</strong> {message}
      </p>

      <input
        placeholder="Enter new message"
        value={newMessage}
        onChange={(e) => setNewMessage(e.target.value)}
      />

      <br /><br />

      <button onClick={updateMessage} disabled={!account || !newMessage}>
        Update Message
      </button>
    </div>
  );
}

export default App;
