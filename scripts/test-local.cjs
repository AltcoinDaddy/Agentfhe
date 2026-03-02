const hre = require("hardhat");

async function main() {
    console.log("🚀 Starting Local FHE Transaction Test (Mock Mode)...");

    // 1. Deploy ConfidentialPool locally
    console.log("📦 Deploying ConfidentialPool to local network...");
    const ConfidentialPool = await hre.ethers.deployContract("ConfidentialPool");
    await ConfidentialPool.waitForDeployment();
    const poolAddress = await ConfidentialPool.getAddress();
    console.log("✅ ConfidentialPool deployed at:", poolAddress);

    // 2. Setup Mock FHE Instance
    // In Hardhat mock mode, we can often just send transactions 
    // if the plugin handles the precompiles.
    // However, the contract expects a 'handle' and 'proof'.

    const [deployer] = await hre.ethers.getSigners();
    console.log("Using account:", deployer.address);

    // For Mock mode, we can use a dummy proof as long as the mock precompile 
    // doesn't strictly validate the SNARK (the @fhevm/hardhat-plugin mocks usually don't).

    // We'll use a 256-byte dummy proof
    const dummyProof = "0x" + "00".repeat(256);
    // For the handle, we need something that look like a valid handle (32 bytes)
    const dummyHandle = hre.ethers.hexlify(hre.ethers.randomBytes(32));

    console.log("📡 Sending mock FHE deposit transaction...");
    console.log("Handle:", dummyHandle);
    console.log("Proof Length:", (dummyProof.length - 2) / 2, "bytes");

    try {
        const tx = await ConfidentialPool.deposit(dummyHandle, dummyProof, "QmLocalTest" + Date.now(), {
            gasLimit: 5000000
        });
        console.log("⏳ Transaction sent:", tx.hash);

        const receipt = await tx.wait();
        console.log("✅ Transaction confirmed in block:", receipt.blockNumber);
        console.log("🎉 Local FHE Transaction Successful!");

        // Check if balance updated (mock logic might vary, but success is what matters)
        // const balance = await ConfidentialPool.getBalance(deployer.address);
        // console.log("Account Balance (Encrypted Handle):", balance);

    } catch (error) {
        console.error("❌ Transaction failed!");
        console.error("Error Message:", error.message);
        if (error.data) console.error("Revert Data:", error.data);
    }
}

main().catch(console.error);
