import {ethers} from "hardhat";
import AddressBook from "../utils/AddressBook";

async function main() {
  const [identityOwner] = await ethers.getSigners();

  const Identity = await ethers.getContractFactory("Identity");
  const identity = await Identity.connect(identityOwner).deploy("0x6ee7b2cFdDcA903A049Cc445E8ac1388E58f5220", false);

  console.log(`Deploying identity for ${identityOwner.address} at ${identity.address} ...`);

  await identity.deployed();
  AddressBook.set("Identity", identity.address);
  console.log(`Deployed identity for ${identityOwner.address} at ${identity.address} !`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
