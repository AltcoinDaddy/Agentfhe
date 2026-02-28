// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@fhevm/solidity/lib/FHE.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/**
 * @title ConfidentialPool
 * @dev Main vault for AgentFHE assets.
 * Uses Fully Homomorphic Encryption (FHE) to keep individual balances
 * and yield contributions private while allowing public aggregate tracking.
 */
contract ConfidentialPool is Ownable, ReentrancyGuard {
    // Total liquidity in the pool (encrypted)
    euint32 internal totalLiquidity;

    // Mapping of User Address => Encrypted Balance
    mapping(address => euint32) internal balances;

    // Mapping of Asset ID => Metadata CID (IPFS/Arweave)
    mapping(uint256 => string) public assetMetadata;

    // Mapping of Asset ID => Encrypted Quality Score (0-100)
    mapping(uint256 => euint32) internal assetQualityScores;

    event AssetDeposited(
        address indexed lender,
        uint256 indexed assetId,
        string cid
    );
    event YieldCalculated(address indexed lender);

    constructor() Ownable(msg.sender) {}

    /**
     * @dev Initialize the pool with FHE values.
     * Separated from constructor to avoid reverts during deployment on Sepolia.
     */
    function initializePool() external onlyOwner {
        totalLiquidity = FHE.asEuint32(0);
    }

    /**
     * @dev Deposit an encrypted value (handle) and its metadata CID.
     */
    function deposit(
        euint32 encryptedValue,
        string calldata cid
    ) external nonReentrant {
        uint256 assetId = uint256(
            keccak256(abi.encodePacked(block.timestamp, msg.sender))
        );

        balances[msg.sender] = FHE.add(balances[msg.sender], encryptedValue);
        totalLiquidity = FHE.add(totalLiquidity, encryptedValue);

        assetMetadata[assetId] = cid;
        // Default quality score: 50/100
        assetQualityScores[assetId] = FHE.asEuint32(50);

        emit AssetDeposited(msg.sender, assetId, cid);
    }

    /**
     * @dev Confidential yield calculation using homomorphic pro-rata + quality bonus.
     */
    function processWeightedYield(
        uint256 assetId,
        euint32 totalEarned
    ) external onlyOwner {
        euint32 quality = assetQualityScores[assetId];

        // Simple weight: earned * (quality / 100)
        euint32 weightedYield = FHE.div(
            FHE.mul(totalEarned, quality),
            uint32(100)
        );

        totalLiquidity = FHE.add(totalLiquidity, weightedYield);
    }

    /**
     * @dev Get encrypted balance handle.
     */
    function getBalance() external view returns (euint32) {
        return balances[msg.sender];
    }

    /**
     * @dev Internal helper to set encrypted quality score for an asset.
     */
    function _setAssetQuality(
        uint256 assetId,
        euint32 encryptedScore
    ) internal {
        assetQualityScores[assetId] = encryptedScore;
    }
}
