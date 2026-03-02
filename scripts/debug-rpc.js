import hre from "hardhat";

async function main() {
    console.log("Checking connection to:", hre.network.name);
    try {
        const block = await hre.ethers.provider.getBlockNumber();
        console.log("Current block number:", block);
        const chainId = (await hre.ethers.provider.getNetwork()).chainId;
        console.log("Chain ID:", chainId.toString());
    } catch (error) {
        console.error("Connection failed:", error.message);
    }
}

main().catch(console.error);
