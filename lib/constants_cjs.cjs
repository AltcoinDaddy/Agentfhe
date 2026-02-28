// CJS version of constants for Hardhat scripts
const CONTRACT_ADDRESSES = {
    CONFIDENTIAL_POOL: '0x6A7882e51A3DD8D596ba301b7Ff6fD3138bF2583',
    MODEL_FUSION: '0xEe52aE583AB3cBa125f6D2cb1c897BECAee0b808',
    CONFIDENTIAL_GOVERNANCE: '0x0964b8Ec75dd193CAA9811b261E9a7804f77fBF9',
    RISK_ENGINE: '0x2226402953c6651604C01132B095D15D1EFe9516',
    ACCESS_CONTROL: '0xEb4B575BA34E9a917d1913459fBE2863C8edBc2A',
};

const ABIS = {
    CONFIDENTIAL_POOL: [
        { "inputs": [{ "internalType": "euint32", "name": "encryptedValue", "type": "bytes32" }, { "internalType": "string", "name": "cid", "type": "string" }], "name": "deposit", "outputs": [], "stateMutability": "nonpayable", "type": "function" },
        { "inputs": [], "name": "getBalance", "outputs": [{ "internalType": "euint32", "name": "", "type": "bytes32" }], "stateMutability": "view", "type": "function" },
        { "inputs": [], "name": "totalLiquidity", "outputs": [{ "internalType": "euint32", "name": "", "type": "bytes32" }], "stateMutability": "view", "type": "function" },
    ],
    ACCESS_CONTROL: [
        { "inputs": [{ "internalType": "uint256", "name": "assetId", "type": "uint256" }, { "internalType": "address", "name": "user", "type": "address" }, { "internalType": "ebool", "name": "permission", "type": "bytes32" }], "name": "setAccess", "outputs": [], "stateMutability": "nonpayable", "type": "function" },
    ]
};

module.exports = { CONTRACT_ADDRESSES, ABIS };
