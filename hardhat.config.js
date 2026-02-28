import "@nomicfoundation/hardhat-toolbox";
// import "@fhevm/hardhat-plugin";
import "dotenv/config";

/** @type import('hardhat/config').HardhatUserConfig */
export default {
    solidity: {
        version: "0.8.24",
        settings: {
            optimizer: {
                enabled: true,
                runs: 200,
            },
        },
    },
    networks: {
        zama: {
            url: "https://devnet.zama.ai", // Legacy
            accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
            chainId: 8009,
        },
        inco: {
            url: "https://testnet.inco.org", // Legacy
            accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
            chainId: 9090,
        },
        sepolia: {
            url: "https://ethereum-sepolia-rpc.publicnode.com",
            accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
            chainId: 11155111,
        },
        zamaSepolia: {
            url: "https://gateway.sepolia.zama.ai/",
            accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
            chainId: 11155111, // Zama Sepolia uses the same chain ID as standard Sepolia but a different RPC
        },
    },
    fhevm: {
        kmsContractAddress: "0xEb91396a8be44C4702E39d481682B637385a49D2",
        aclContractAddress: "0x787A5B96fD5E4e29C8B6488bc62C2E17Af1610Be",
        relayerUrl: "https://relayer.testnet.zama.cloud",
        gatewayUrl: "https://gateway.sepolia.zama.ai/",
    },
};
