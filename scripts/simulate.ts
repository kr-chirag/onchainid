import { ethers } from 'hardhat'
import {Identity__factory} from '../typechain-types'
import AddressBook from '../utils/AddressBook'

async function simulate(){
  const [identityOwnerSigner, issuerOwnerSigner] = await ethers.getSigners();
  const identityOwner = Identity__factory.connect(AddressBook.get("Identity"), identityOwnerSigner);

  console.log("version():", await identityOwner.version());
  // await identityOwner.initialize(identityOwnerSigner.address);
  const key = ethers.utils.keccak256(ethers.utils.defaultAbiCoder.encode(["address"], [identityOwnerSigner.address]));
  console.log(`\ngetKey(${key}):`, await identityOwner.getKey(key));
  
  
}

simulate().catch(error=>{
  try {
    console.log(error.code, error.reason);
  } catch (e) {
    console.log("Error parsing error response:.............................................");
    console.log(error);
  }
})