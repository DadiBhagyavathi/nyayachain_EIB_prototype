import { ethers } from "ethers";
import abi from "./abi.json";

const CONTRACT_ADDRESS = "PASTE_CONTRACT_ADDRESS";

function App() {
  async function checkImpact() {
    await window.ethereum.request({ method: "eth_requestAccounts" });
    const provider = new ethers.providers.Web3Provider(window.ethereum);
    const contract = new ethers.Contract(CONTRACT_ADDRESS, abi, provider);

    const userHash = ethers.utils.keccak256(
      ethers.utils.toUtf8Bytes("USER_101")
    );

    const result = await contract.verifyUser(userHash);
    alert(result ? "Affected User ✅" : "Not Affected ❌");
  }

  return (
    <div style={{ textAlign: "center", marginTop: "60px" }}>
      <h1>Proof of Outage</h1>
      <button onClick={checkImpact}>Check Impact</button>
    </div>
  );
}

export default App;
