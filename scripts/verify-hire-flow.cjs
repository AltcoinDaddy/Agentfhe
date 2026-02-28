const { ethers } = require("hardhat");
const { CONTRACT_ADDRESSES, ABIS } = require("../lib/constants_cjs.cjs");

async function main() {
    const [deployer] = await ethers.getSigners();
    console.log("Testing with account:", deployer.address);

    const pool = await ethers.getContractAt("ConfidentialPool", CONTRACT_ADDRESSES.CONFIDENTIAL_POOL);
    const access = await ethers.getContractAt("AccessControl", CONTRACT_ADDRESSES.ACCESS_CONTROL);

    console.log("\n--- Checking Connectivity ---");
    try {
        const total = await pool.totalLiquidity();
        console.log("Total Liquidity call success (FHE Handle):", total);
    } catch (e) {
        console.error("Failed to call pool.totalLiquidity(). Check RPC/ABI.");
    }

    console.log("\n--- Testing Hire (setAccess) Task ---");
    try {
        const tx = await access.setAccess(
            BigInt(Math.floor(Date.now() / 1000)),
            "0x0000000000000000000000000000000000000000",
            "0x01"
        );
        console.log("Transaction sent! Hash:", tx.hash);
        const receipt = await tx.wait();
        console.log("Transaction confirmed in block:", receipt.blockNumber);
        console.log("HIRE TASK VERIFIED.");
    } catch (e) {
        console.error("Hire task failed:", e.message);
    }
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
