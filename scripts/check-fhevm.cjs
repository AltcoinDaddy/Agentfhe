const hre = require("hardhat");

async function main() {
    console.log("HRE Keys:", Object.keys(hre).filter(k => k.toLowerCase().includes('fhe')));
    if (hre.fhevm) {
        console.log("fhevm properties:", Object.keys(hre.fhevm));
    }
}

main().catch(console.error);
