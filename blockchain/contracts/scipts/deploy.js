async function main() {
  const OutageProof = await ethers.getContractFactory("OutageProof");
  const contract = await OutageProof.deploy();
  await contract.deployed();
  console.log("Contract deployed to:", contract.address);
}

main();
