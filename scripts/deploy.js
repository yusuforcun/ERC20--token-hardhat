const  {ethers} = require("hardhat");

async function main(){
    const NAME = "MyToken";
    const SYMBOL = "MTK";
    const INITIAL_SUPPLY = 1_000_000;

    const [deployer] = await ethers.getSigners();
    console.log("Deployer Address : ",deployer.address);
    console.log(
        "Budget:",
        (await ethers.provider.getBalance(deployer.address)).toString()
        );

        const MyToken = await ethers.getContractFactory("MyToken");
        const token = await MyToken.deploy(NAME,SYMBOL,INITIAL_SUPPLY);
        await token.waitForDeployment();

        console.log("Token Address :" , await token.getAddress());
}

main()
    .then(() =>process.exit(0))
    .catch((error)=>{
        console.error("Deploy Error:",error);
        process.exit(1);
    })