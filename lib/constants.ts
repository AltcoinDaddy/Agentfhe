export const CONTRACT_ADDRESSES = {
    CONFIDENTIAL_POOL: '0x6A7882e51A3DD8D596ba301b7Ff6fD3138bF2583',
    MODEL_FUSION: '0xEe52aE583AB3cBa125f6D2cb1c897BECAee0b808',
    CONFIDENTIAL_GOVERNANCE: '0x0964b8Ec75dd193CAA9811b261E9a7804f77fBF9',
    RISK_ENGINE: '0x2226402953c6651604C01132B095D15D1EFe9516',
    ACCESS_CONTROL: '0xEb4B575BA34E9a917d1913459fBE2863C8edBc2A',
};

export const ABIS = {
    CONFIDENTIAL_POOL: [
        { "inputs": [{ "internalType": "euint32", "name": "encryptedValue", "type": "bytes32" }, { "internalType": "string", "name": "cid", "type": "string" }], "name": "deposit", "outputs": [], "stateMutability": "nonpayable", "type": "function" },
        { "inputs": [], "name": "getBalance", "outputs": [{ "internalType": "euint32", "name": "", "type": "bytes32" }], "stateMutability": "view", "type": "function" },
        { "inputs": [], "name": "totalLiquidity", "outputs": [{ "internalType": "euint32", "name": "", "type": "bytes32" }], "stateMutability": "view", "type": "function" }
    ],
    MODEL_FUSION: [
        { "inputs": [{ "internalType": "uint256", "name": "fusionId", "type": "uint256" }, { "internalType": "euint32", "name": "encryptedWeight", "type": "bytes32" }], "name": "contributeWeight", "outputs": [], "stateMutability": "nonpayable", "type": "function" },
        { "inputs": [{ "internalType": "uint256", "name": "fusionId", "type": "uint256" }], "name": "generateFusedModel", "outputs": [{ "internalType": "euint32", "name": "", "type": "bytes32" }], "stateMutability": "nonpayable", "type": "function" }
    ],
    RISK_ENGINE: [
        { "inputs": [{ "internalType": "euint32", "name": "score", "type": "bytes32" }, { "internalType": "uint32", "name": "threshold", "type": "uint32" }], "name": "isQualified", "outputs": [{ "internalType": "ebool", "name": "", "type": "bytes32" }], "stateMutability": "nonpayable", "type": "function" }
    ]
};

export const ZAMA_SEPOLIA_CONFIG = {
    kmsContractAddress: '0x9D688eC69903Ba963F9E8204E9d60EBC82672BA7',
    aclContractAddress: '0x787A5B96fD5E4e29C8B6488bc62C2E17Af1610Be',
    networkUrl: 'https://rpc.sepolia.org',
    chainId: 11155111
};
