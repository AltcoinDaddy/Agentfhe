const hre = require("hardhat");

async function main() {
    console.log("🚀 Executing PUBLIC Demonstration Transaction...");

    // 1. Redeploy updated contract to get the new 'depositPublic' function
    console.log("📦 Redeploying updated ConfidentialPool...");
    const ConfidentialPoolFactory = await hre.ethers.getContractFactory("ConfidentialPool");
    const pool = await ConfidentialPoolFactory.deploy();
    await pool.waitForDeployment();
    const poolAddress = await pool.getAddress();
    console.log("✅ New Pool Deployed at:", poolAddress);

    const [deployer] = await hre.ethers.getSigners();
    console.log("Account:", deployer.address);

    const depositAmount = 500;
    const cid = "QmPublicDemo" + Date.now();

    console.log(`📡 Sending public deposit (${depositAmount}) to Sepolia...`);
    try {
        const tx = await pool.depositPublic(depositAmount, cid, {
            gasLimit: 3000000
        });
        console.log("⏳ Transaction sent:", tx.hash);
        console.log("🔗 View on Etherscan: https://sepolia.etherscan.io/tx/" + tx.hash);

        console.log("Waiting for confirmation...");
        const receipt = await tx.wait();
        console.log("✅ Confirmed in block:", receipt.blockNumber);
        console.log("🎉 Public Transaction Successful!");
    } catch (error) {
        console.error("❌ Transaction Error:", error.message);
    }
}

main().catch(console.error);
