import hre from "hardhat";

async function main() {
    console.log("🚀 Deploying AgentFHE Confidential Contracts to Sepolia...");

    const [deployer] = await hre.ethers.getSigners();
    console.log("Deploying with account:", deployer.address);

    const balance = await hre.ethers.provider.getBalance(deployer.address);
    console.log("Account balance:", hre.ethers.formatEther(balance), "ETH");

    // 1. Deploy ConfidentialPool
    const ConfidentialPool = await hre.ethers.getContractFactory("ConfidentialPool");
    const pool = await ConfidentialPool.deploy();
    await pool.waitForDeployment();
    const poolAddress = await pool.getAddress();
    console.log("✅ ConfidentialPool deployed to:", poolAddress);

    // 2. Deploy ModelFusion
    const ModelFusion = await hre.ethers.getContractFactory("ModelFusion");
    const fusion = await ModelFusion.deploy();
    await fusion.waitForDeployment();
    const fusionAddress = await fusion.getAddress();
    console.log("✅ ModelFusion deployed to:", fusionAddress);

    // 3. Deploy ConfidentialGovernance
    const ConfidentialGovernance = await hre.ethers.getContractFactory("ConfidentialGovernance");
    const gov = await ConfidentialGovernance.deploy();
    await gov.waitForDeployment();
    const govAddress = await gov.getAddress();
    console.log("✅ ConfidentialGovernance deployed to:", govAddress);

    // 4. Deploy RiskEngine
    const RiskEngine = await hre.ethers.getContractFactory("RiskEngine");
    const risk = await RiskEngine.deploy();
    await risk.waitForDeployment();
    const riskAddress = await risk.getAddress();
    console.log("✅ RiskEngine deployed to:", riskAddress);

    // 5. Deploy AccessControl
    const AccessControl = await hre.ethers.getContractFactory("AccessControl");
    const acl = await AccessControl.deploy();
    await acl.waitForDeployment();
    const aclAddress = await acl.getAddress();
    console.log("✅ AccessControl deployed to:", aclAddress);

    console.log("\n✨ Reality Deployment Complete! 🛡️");
    console.log("------------------------------------");
    console.log("Pool:", poolAddress);
    console.log("Fusion:", fusionAddress);
    console.log("Governance:", govAddress);
    console.log("RiskEngine:", riskAddress);
    console.log("AccessControl:", aclAddress);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
