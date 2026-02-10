import { expect } from "chai";
import hardhat from "hardhat";

const { ethers } = hardhat;

describe("MyToken", function () {
  it("Should deploy and mint initial supply", async function () {
    const [owner] = await ethers.getSigners();

    const MyToken = await ethers.getContractFactory("MyToken");
    const token = await MyToken.deploy(ethers.utils.parseEther("1000"));

    const balance = await token.balanceOf(owner.address);
    expect(balance.toString()).to.equal(ethers.utils.parseEther("1000").toString());
  });

  it("Should allow permit to approve spending", async function () {
    const [owner, spender] = await ethers.getSigners();

    const MyToken = await ethers.getContractFactory("MyToken");
    const token = await MyToken.deploy(ethers.utils.parseEther("1000"));

    const value = ethers.utils.parseEther("100");
    const nonce = await token.nonces(owner.address);
    const deadline = Math.floor(Date.now() / 1000) + 3600; // 1 час

    const domain = {
      name: "MyToken",
      version: "1",
      chainId: await owner.getChainId(),
      verifyingContract: token.address,
    };

    const types = {
      Permit: [
        { name: "owner", type: "address" },
        { name: "spender", type: "address" },
        { name: "value", type: "uint256" },
        { name: "nonce", type: "uint256" },
        { name: "deadline", type: "uint256" },
      ],
    };

    const signature = await owner._signTypedData(domain, types, {
      owner: owner.address,
      spender: spender.address,
      value,
      nonce,
      deadline,
    });

    const { v, r, s } = ethers.utils.splitSignature(signature);

    await token.permit(owner.address, spender.address, value, deadline, v, r, s);

    const allowance = await token.allowance(owner.address, spender.address);
    expect(allowance.toString()).to.equal(value.toString());
  });
});
