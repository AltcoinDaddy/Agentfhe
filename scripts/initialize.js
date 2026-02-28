import hre from "hardhat";

async function main() {
    const poolAddress = "0x6A7882e51A3DD8D596ba301b7Ff6fD3138bF2583";
    console.log("🛠️ Initializing ConfidentialPool at:", poolAddress);

    const ConfidentialPool = await hre.ethers.getContractAt("ConfidentialPool", poolAddress);

    // Check if it's already initialized by trying to call it
    try {
        const tx = await ConfidentialPool.initializePool();
        console.log("📡 Initialization transaction sent:", tx.hash);
        await tx.wait();
        console.log("✅ ConfidentialPool successfully initialized with FHE values!");
    } catch (error) {
        console.error("❌ Initialization failed:", error);
    }
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
