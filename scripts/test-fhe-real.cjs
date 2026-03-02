const { createInstance } = require('fhevmjs/node');
const hre = require("hardhat");

async function main() {
    console.log("🚀 Initializing Real FHE Transaction Test...");

    // 1. Setup Provider and Signer
    const [deployer] = await hre.ethers.getSigners();
    console.log("Using account:", deployer.address);

    // 2. Create FHE Instance
    const network = hre.network.config;
    console.log("Connecting to network:", hre.network.name);

    // Get Zama config from constants or hardcoded
    const ZAMA_SEPOLIA_CONFIG = {
        kmsContractAddress: '0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A',
        aclContractAddress: '0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D',
        networkUrl: network.url,
        chainId: network.chainId
    };

    console.log("📡 Fetching KMS Public Key and creating FHE instance...");
    const instance = await createInstance({
        networkUrl: ZAMA_SEPOLIA_CONFIG.networkUrl,
        chainId: ZAMA_SEPOLIA_CONFIG.chainId,
        kmsContractAddress: ZAMA_SEPOLIA_CONFIG.kmsContractAddress,
        aclContractAddress: ZAMA_SEPOLIA_CONFIG.aclContractAddress
    });
    console.log("✅ FHE Instance Created!");

    // 3. Get Contract
    const poolAddress = "0x6A7882e51A3DD8D596ba301b7Ff6fD3138bF2583";
    const ConfidentialPool = await hre.ethers.getContractAt("ConfidentialPool", poolAddress);

    // 4. Encrypt Data
    console.log("🔐 Encrypting deposit value (100)...");
    const input = instance.createInput(poolAddress, deployer.address);
    input.add32(100);
    const { handles, inputProof } = await input.generate();

    const handle = '0x' + Buffer.from(handles[0]).toString('hex');
    const proof = '0x' + Buffer.from(inputProof).toString('hex');
    const dummyCid = "QmNodeTest" + Date.now();

    // 5. Send Transaction
    console.log("📡 Sending real FHE deposit transaction...");
    try {
        const tx = await ConfidentialPool.deposit(handle, proof, dummyCid, {
            gasLimit: 3000000
        });
        console.log("⏳ Transaction sent:", tx.hash);
        console.log("🔗 View on Etherscan: https://sepolia.etherscan.io/tx/" + tx.hash);

        const receipt = await tx.wait();
        console.log("✅ Transaction confirmed in block:", receipt.blockNumber);
    } catch (error) {
        console.error("❌ Transaction failed:", error.message);
        if (error.cause) {
            console.error("Cause:", error.cause.message);
            if (error.cause.cause) console.error("Underlying cause:", error.cause.cause.message);
        }
        if (error.data) console.error("Error data:", error.data);
    }
}

main().catch(console.error);
