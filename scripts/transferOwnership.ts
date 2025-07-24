import { ethers } from 'hardhat'
import { IdFactory__factory } from '../typechain-types'
import AddressBook from '../utils/AddressBook';

async function transferOwnership(){
  const [owner] = await ethers.getSigners();
  const newOwner = "0x614426F93254C2d65ec5402d3Dbff658C1954F54"; //TREXFactory

  const factory = IdFactory__factory.connect(AddressBook.get("IdFactory"), owner);
  let result = await factory.transferOwnership(newOwner);
  console.log(await result.wait());
}

transferOwnership().catch(console.log)