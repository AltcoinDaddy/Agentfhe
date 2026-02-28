export const CONTRACT_ADDRESSES = {
    CONFIDENTIAL_POOL: '0x8e73AE04A1f14723F85AEA0c8A6D3cf63a07570e',
    MODEL_FUSION: '0xe223B5741378ba446887145C644271f9aF0feF19',
    CONFIDENTIAL_GOVERNANCE: '0x8C4c50F2eE0580b93bB76F36c25D1f620D93D7a2',
    RISK_ENGINE: '0x31d188cc7EEADAe66C8cb699F415d3dbFe4964bF',
    ACCESS_CONTROL: '0x94BE51dbBB0228976Ca943116c4c442234D73aBA',
};

export const ABIS = {
    CONFIDENTIAL_POOL: [
        { "inputs": [{ "internalType": "euint32", "name": "encryptedValue", "type": "bytes32" }, { "internalType": "string", "name": "cid", "type": "string" }], "name": "deposit", "outputs": [], "stateMutability": "nonpayable", "type": "function" },
        { "inputs": [], "name": "getBalance", "outputs": [{ "internalType": "euint32", "name": "", "type": "bytes32" }], "stateMutability": "view", "type": "function" },
        { "inputs": [], "name": "totalLiquidity", "outputs": [{ "internalType": "euint32", "name": "", "type": "bytes32" }], "stateMutability": "view", "type": "function" },
        {
            "anonymous": false, "inputs": [
                { "indexed": true, "internalType": "address", "name": "lender", "type": "address" },
                { "indexed": true, "internalType": "uint256", "name": "assetId", "type": "uint256" },
                { "indexed": false, "internalType": "string", "name": "cid", "type": "string" }
            ], "name": "AssetDeposited", "type": "event"
        }
    ],
    MODEL_FUSION: [
        { "inputs": [{ "internalType": "uint256", "name": "fusionId", "type": "uint256" }, { "internalType": "euint32", "name": "encryptedWeight", "type": "bytes32" }], "name": "contributeWeight", "outputs": [], "stateMutability": "nonpayable", "type": "function" },
        { "inputs": [{ "internalType": "uint256", "name": "fusionId", "type": "uint256" }], "name": "generateFusedModel", "outputs": [{ "internalType": "euint32", "name": "", "type": "bytes32" }], "stateMutability": "nonpayable", "type": "function" },
        {
            "anonymous": false, "inputs": [
                { "indexed": true, "internalType": "uint256", "name": "fusionId", "type": "uint256" },
                { "indexed": true, "internalType": "address", "name": "agent", "type": "address" },
                { "indexed": false, "internalType": "uint256", "name": "index", "type": "uint256" }
            ], "name": "WeightContributed", "type": "event"
        }
    ],
    RISK_ENGINE: [
        { "inputs": [{ "internalType": "euint32", "name": "score", "type": "bytes32" }, { "internalType": "uint32", "name": "threshold", "type": "uint32" }], "name": "isQualified", "outputs": [{ "internalType": "ebool", "name": "", "type": "bytes32" }], "stateMutability": "nonpayable", "type": "function" }
    ],
    ACCESS_CONTROL: [
        { "inputs": [{ "internalType": "uint256", "name": "assetId", "type": "uint256" }, { "internalType": "address", "name": "user", "type": "address" }, { "internalType": "ebool", "name": "permission", "type": "bytes32" }], "name": "setAccess", "outputs": [], "stateMutability": "nonpayable", "type": "function" },
        {
            "anonymous": false, "inputs": [
                { "indexed": true, "internalType": "uint256", "name": "assetId", "type": "uint256" },
                { "indexed": true, "internalType": "address", "name": "user", "type": "address" }
            ], "name": "AccessGranted", "type": "event"
        }
    ],
    CONFIDENTIAL_GOVERNANCE: [
        { "inputs": [{ "internalType": "uint256", "name": "proposalId", "type": "uint256" }, { "internalType": "euint32", "name": "vote", "type": "bytes32" }], "name": "castVote", "outputs": [], "stateMutability": "nonpayable", "type": "function" },
        {
            "anonymous": false, "inputs": [
                { "indexed": true, "internalType": "uint256", "name": "proposalId", "type": "uint256" },
                { "indexed": true, "internalType": "address", "name": "voter", "type": "address" }
            ], "name": "VoteCast", "type": "event"
        }
    ]
};

export const ZAMA_SEPOLIA_CONFIG = {
    kmsContractAddress: '0x9D688eC69903Ba963F9E8204E9d60EBC82672BA7',
    aclContractAddress: '0x787A5B96fD5E4e29C8B6488bc62C2E17Af1610Be',
    networkUrl: 'https://gateway.sepolia.zama.ai/',
    chainId: 11155111
};
