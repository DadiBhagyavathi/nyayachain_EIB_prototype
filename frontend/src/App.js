import { useEffect, useState } from "react";
import { ethers } from "ethers";
import abi from "./abi.json";

const contractAddress = "0x0000000000000000000000000000000000000000"; // demo

function App() {
  const [status, setStatus] = useState("");

  async function connect() {
    if (!window.ethereum) {
      setStatus("MetaMask not found");
      return;
    }

    const provider = new ethers.BrowserProvider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    const signer = await provider.getSigner();

    const contract = new ethers.Contract(
      contractAddress,
      abi,
      signer
    );

    setStatus("Connected successfully");
    console.log(contract);
  }

  useEffect(() => {
    connect();
  }, []);

  return (
    <div>
      <h2>NyayaChain – Proof of Outage</h2>
      <p>{status}</p>
    </div>
  );
}

export default App;
