const hre = require("hardhat");

async function main() {
  const OutageProof = await hre.ethers.getContractFactory("OutageProof");
  const contract = await OutageProof.deploy();

  await contract.deployed();

  console.log("Contract deployed to:", contract.address);

  // Fake demo data
  const users = [
    hre.ethers.utils.keccak256(
      hre.ethers.utils.toUtf8Bytes("USER_101")
    ),
    hre.ethers.utils.keccak256(
      hre.ethers.utils.toUtf8Bytes("USER_102")
    )
  ];

  await contract.reportOutage(
    "Zone-A",
    1700000000,
    1700003600,
    users
  );

  console.log("Fake outage data added");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

