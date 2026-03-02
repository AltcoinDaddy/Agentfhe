const hre = require("hardhat");

async function main() {
    const poolAddress = "0x6A7882e51A3DD8D596ba301b7Ff6fD3138bF2583";
    console.log("🔍 Verifying ConfidentialPool at:", poolAddress);

    // We'll just try to get the owner or some public state
    try {
        const [deployer] = await hre.ethers.getSigners();
        const code = await hre.ethers.provider.getCode(poolAddress);
        if (code === "0x") {
            console.log("❌ No contract found at address!");
        } else {
            console.log("✅ Contract code exists at address.");
            console.log("Bytecode length:", (code.length - 2) / 2);
        }
    } catch (error) {
        console.error("❌ Verification failed:", error.message);
    }
}

main().catch(console.error);
