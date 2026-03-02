export const CONTRACT_ADDRESSES = {
    // These will be updated after redeployment
    CONFIDENTIAL_POOL: "0xc088b7456E6c5dd5be6bD223E45395817acF8446",
    MODEL_FUSION: "0x1eA6da0C444be43aC326D75fd11674956D1f3b6e",
    CONFIDENTIAL_GOVERNANCE: "0xE2c0Cb21221b95138049B3BCBA6DA382833F934B",
    RISK_ENGINE: "0xEf749056feF59A13f9476bbA05eB163EEb280442",
    ACCESS_CONTROL: "0xAAf3A64b9E5A5B88e08D23b6f3fAdEb83E5435Ea"
};

export const ABIS = {
    CONFIDENTIAL_POOL: [
        { "inputs": [{ "internalType": "einput", "name": "encryptedValue", "type": "bytes32" }, { "internalType": "bytes", "name": "inputProof", "type": "bytes" }, { "internalType": "string", "name": "cid", "type": "string" }], "name": "deposit", "outputs": [], "stateMutability": "nonpayable", "type": "function" },
        { "inputs": [], "name": "getBalance", "outputs": [{ "internalType": "euint32", "name": "", "type": "uint32" }], "stateMutability": "view", "type": "function" },
        { "inputs": [], "name": "totalLiquidity", "outputs": [{ "internalType": "euint32", "name": "", "type": "uint32" }], "stateMutability": "view", "type": "function" },
        {
            "anonymous": false, "inputs": [
                { "indexed": true, "internalType": "address", "name": "lender", "type": "address" },
                { "indexed": true, "internalType": "uint256", "name": "assetId", "type": "uint256" },
                { "indexed": false, "internalType": "string", "name": "cid", "type": "string" }
            ], "name": "AssetDeposited", "type": "event"
        }
    ],
    MODEL_FUSION: [
        { "inputs": [{ "internalType": "uint256", "name": "modelId", "type": "uint256" }, { "internalType": "einput", "name": "encryptedWeight", "type": "bytes32" }, { "internalType": "bytes", "name": "inputProof", "type": "bytes" }], "name": "contributeWeight", "outputs": [], "stateMutability": "nonpayable", "type": "function" },
        { "inputs": [{ "internalType": "uint256", "name": "modelId", "type": "uint256" }], "name": "generateFusedModel", "outputs": [{ "internalType": "euint32", "name": "", "type": "uint32" }], "stateMutability": "view", "type": "function" },
        {
            "anonymous": false, "inputs": [
                { "indexed": true, "internalType": "uint256", "name": "modelId", "type": "uint256" },
                { "indexed": true, "internalType": "address", "name": "contributor", "type": "address" }
            ], "name": "ContributionAdded", "type": "event"
        }
    ],
    RISK_ENGINE: [
        { "inputs": [{ "internalType": "einput", "name": "encryptedScore", "type": "bytes32" }, { "internalType": "bytes", "name": "inputProof", "type": "bytes" }, { "internalType": "uint32", "name": "threshold", "type": "uint32" }], "name": "isQualified", "outputs": [{ "internalType": "ebool", "name": "result", "type": "uint256" }], "stateMutability": "nonpayable", "type": "function" }
    ],
    ACCESS_CONTROL: [
        { "inputs": [{ "internalType": "uint256", "name": "assetId", "type": "uint256" }, { "internalType": "address", "name": "user", "type": "address" }, { "internalType": "einput", "name": "permission", "type": "bytes32" }, { "internalType": "bytes", "name": "inputProof", "type": "bytes" }], "name": "setAccess", "outputs": [], "stateMutability": "nonpayable", "type": "function" },
        {
            "anonymous": false, "inputs": [
                { "indexed": true, "internalType": "uint256", "name": "assetId", "type": "uint256" },
                { "indexed": true, "internalType": "address", "name": "user", "type": "address" }
            ], "name": "AccessGranted", "type": "event"
        }
    ],
    CONFIDENTIAL_GOVERNANCE: [
        { "inputs": [{ "internalType": "uint256", "name": "proposalId", "type": "uint256" }, { "internalType": "einput", "name": "encryptedVote", "type": "bytes32" }, { "internalType": "bytes", "name": "inputProof", "type": "bytes" }], "name": "castVote", "outputs": [], "stateMutability": "nonpayable", "type": "function" },
        { "name": "getEncryptedResult", "inputs": [{ "internalType": "uint256", "name": "proposalId", "type": "uint256" }], "outputs": [{ "internalType": "euint32", "name": "", "type": "uint32" }], "stateMutability": "view", "type": "function" },
        {
            "anonymous": false, "inputs": [
                { "indexed": true, "internalType": "uint256", "name": "proposalId", "type": "uint256" },
                { "indexed": true, "internalType": "address", "name": "voter", "type": "address" }
            ], "name": "VoteCast", "type": "event"
        }
    ]
};

export const ZAMA_SEPOLIA_CONFIG = {
    kmsContractAddress: '0xbE0E383937d564D7FF0BC3b46c51f0bF8d5C311A',
    aclContractAddress: '0xf0Ffdc93b7E186bC2f8CB3dAA75D86d1930A433D',
    networkUrl: 'https://eth-sepolia.public.blastapi.io',
    gatewayUrl: 'https://relayer.testnet.zama.org',
    chainId: 11155111
};
