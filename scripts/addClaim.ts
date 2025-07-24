import { ethers } from 'hardhat'
import { Identity__factory } from '../typechain-types'

async function addClaim() {
  const [issuer] = await ethers.getSigners();
  console.log(issuer.address);
  

  const identityAddress = "0xB762A33bfCeA397Ef80CB489919322976CcbA325";
  const topic = 1249;
  const data = "0x00";

  const identity = Identity__factory.connect(identityAddress, issuer);

  const encodedData = ethers.utils.defaultAbiCoder.encode(
    ["address", "uint256", "bytes"],
    [identityAddress, topic, data]
  );
  const dataHash = ethers.utils.arrayify(ethers.utils.keccak256(encodedData));
  const signature = await issuer.signMessage(dataHash);
  console.log(ethers.utils.recoverAddress(ethers.utils.hashMessage(dataHash), signature));


  console.log(1249, 1, "0xFC474e6d6dF18CFE6730e9F2A1d08f0f869305f7", signature, data, "");
  console.log("key:", ethers.utils.keccak256(ethers.utils.defaultAbiCoder.encode(["address"], [issuer.address])));
  
  
  let result = await identity.addClaim(1249, 1, "0xFC474e6d6dF18CFE6730e9F2A1d08f0f869305f7", signature, data, "");
  console.log(await result.wait());

  // const claim = identity.getClaim("0x0");

  
}

addClaim().catch(console.log)