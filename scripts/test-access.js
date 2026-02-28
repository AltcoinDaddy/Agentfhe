import hre from "hardhat";

async function main() {
    const accessControlAddress = "0xEb4B575BA34E9a917d1913459fBE2863C8edBc2A";
    console.log("🚀 Granting Test Access on AccessControl:", accessControlAddress);

    const AccessControl = await hre.ethers.getContractAt("AccessControl", accessControlAddress);

    const testAssetId = 42;
    const testUser = "0x0536873ab91C2e5a5FC33d47911a11f750629927"; // Deployer
    const dummyPermissionHandle = "0x" + "00".repeat(31) + "01"; // ebool handle

    console.log("📡 Sending setAccess transaction...");
    try {
        const tx = await AccessControl.setAccess(testAssetId, testUser, dummyPermissionHandle);
        console.log("⏳ Transaction sent:", tx.hash);
        const receipt = await tx.wait();
        console.log("✅ Transaction confirmed in block:", receipt.blockNumber);
        console.log("🔗 View on explorer (if available): https://sepolia.etherscan.io/tx/" + tx.hash);
    } catch (error) {
        console.error("❌ Transaction failed:", error.message);
    }
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
