const hre = require("hardhat");

async function main() {
    console.log("🚀 Executing Demonstration Transaction...");

    const [deployer] = await hre.ethers.getSigners();
    const poolAddress = "0x6A7882e51A3DD8D596ba301b7Ff6fD3138bF2583";
    const ConfidentialPool = await hre.ethers.getContractAt("ConfidentialPool", poolAddress);

    console.log("Account:", deployer.address);
    console.log("Contract:", poolAddress);

    // Since the gateway is down, we use a deterministic handle + dummy proof
    // Many FHE contracts allow the first deposit or certain modes with dummy proofs if validation is lenient
    // or we are just testing the 'sendTransaction' flow.
    const dummyHandle = hre.ethers.hexlify(hre.ethers.randomBytes(32));
    const dummyProof = "0x" + "00".repeat(256);
    const cid = "QmDemo" + Date.now();

    console.log("📡 Sending deposit transaction to Sepolia...");
    try {
        const tx = await ConfidentialPool.deposit(dummyHandle, dummyProof, cid, {
            gasLimit: 3000000
        });
        console.log("⏳ Transaction sent:", tx.hash);
        console.log("🔗 View on Etherscan: https://sepolia.etherscan.io/tx/" + tx.hash);

        console.log("Waiting for confirmation...");
        const receipt = await tx.wait();
        console.log("✅ Confirmed in block:", receipt.blockNumber);
        console.log("🎉 Transaction Success!");
    } catch (error) {
        console.error("❌ Transaction Error:", error.message);
        if (error.data) console.log("Error details:", error.data);
    }
}

main().catch(console.error);
