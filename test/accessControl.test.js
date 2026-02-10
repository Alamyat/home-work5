import { expect } from "chai";
import hardhat from "hardhat";

const { ethers } = hardhat;

describe("AccessControlExample", function () {
  it("Admin can add user and user can call doSomething", async function () {
    const [admin, user] = await ethers.getSigners();

    const AccessControlExample = await ethers.getContractFactory("AccessControlExample");
    const contract = await AccessControlExample.deploy(admin.address);

    await contract.connect(admin).addUser(user.address);
    await contract.connect(user).doSomething();

    expect(true).to.equal(true);
  });
});
