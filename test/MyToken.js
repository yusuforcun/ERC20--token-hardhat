const {expect} = require("chai");
const {ethers} = require("hardhat");

describe("MyToken",function(){

    const NAME = "MyToken";
    const SYMBOL = "MTK";
    const INITIAL_SUPPLY = 1_000_000;

    it("After deployment, the correct supply and balance should be correct",async function (){
        const [owner,addr1] = await ethers.getSigners();

        const   MyToken = await ethers.getContractFactory("MyToken");
        const token = await MyToken.deploy(NAME,SYMBOL,INITIAL_SUPPLY);
        await token.waitForDeployment();

        const decimals = await token.decimals();
        const totalSupply = await token.totalSupply();
        const ownerBalance = await token.balanceOf(owner.address);

        const expected = BigInt(INITIAL_SUPPLY)*10n **BigInt(decimals);

        expect(totalSupply).to.equal(expected);
        expect(ownerBalance).to.equal(expected);
    });
    it("owner mint yapabilmeli",async function(){
        const [owner,addr1] = await ethers.getSigners();

        const MyToken = await ethers.getContractFactory("MyToken");
        const token = await MyToken.deploy(NAME,SYMBOL,INITIAL_SUPPLY);
        await token.waitForDeployment();

        await token.mint(addr1.address,1000);
        const decimals = await token.decimals();
        const balance = await token.balanceOf(addr1.address);

        expect(balance).to.equal(1000n * 10n ** BigInt(decimals))
    });
});