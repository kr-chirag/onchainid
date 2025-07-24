import {ethers} from "hardhat";
import AddressBook from "../utils/AddressBook";

async function main() {
  const [claimIssuerOwner] = await ethers.getSigners();

  const claimIssuer = await ethers.deployContract("ClaimIssuer", [claimIssuerOwner.address]);

  console.log(`Deploying Claim Issuer with owner ${claimIssuerOwner.address} at ${claimIssuer.address} ...`);

  await claimIssuer.deployed();
  AddressBook.set("Issuer", claimIssuer.address);
  console.log(`Deployed Claim Issuer with owner ${claimIssuerOwner.address} at ${claimIssuer.address} !`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
