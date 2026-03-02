// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "fhevm/lib/TFHE.sol";
import "fhevm/config/ZamaFHEVMConfig.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/**
 * @title ConfidentialPool
 * @dev Secure asset management using fhEVM coprolayer.
 */
contract ConfidentialPool is SepoliaZamaFHEVMConfig, Ownable, ReentrancyGuard {
    // Encrypted balances: mapping of address to encrypted uint32
    mapping(address => euint32) internal balances;

    // Total liquidity in the pool (encrypted)
    euint32 public totalLiquidity;

    // Mapping of asset ID to IPFS CID (for model weights)
    mapping(uint256 => string) public assetCIDs;
    uint256 public nextAssetId;

    event AssetDeposited(
        address indexed lender,
        uint256 indexed assetId,
        string cid
    );
    event YieldProcessed(address indexed lender, euint32 amount);

    constructor() Ownable(msg.sender) {
        totalLiquidity = TFHE.asEuint32(0);
        nextAssetId = 1;
    }

    /**
     * @dev Deposit encrypted asset weights.
     * @param encryptedValue handle of the asset value
     * @param inputProof proof for the encrypted value
     * @param cid IPFS content identifier for the model metadata
     */
    function deposit(
        einput encryptedValue,
        bytes calldata inputProof,
        string calldata cid
    ) external nonReentrant {
        euint32 value = TFHE.asEuint32(encryptedValue, inputProof);

        // Update user balance encrypted
        balances[msg.sender] = TFHE.add(balances[msg.sender], value);

        // Update total liquidity encrypted
        totalLiquidity = TFHE.add(totalLiquidity, value);

        uint256 assetId = nextAssetId++;
        assetCIDs[assetId] = cid;

        emit AssetDeposited(msg.sender, assetId, cid);
    }

    /**
     * @dev Public deposit for demonstration when FHE gateway is down.
     */
    function depositPublic(
        uint32 value,
        string calldata cid
    ) external nonReentrant {
        // Update user balance encrypted (converts plaintext to encrypted)
        balances[msg.sender] = TFHE.add(
            balances[msg.sender],
            TFHE.asEuint32(value)
        );

        // Update total liquidity encrypted
        totalLiquidity = TFHE.add(totalLiquidity, TFHE.asEuint32(value));

        uint256 assetId = nextAssetId++;
        assetCIDs[assetId] = cid;

        emit AssetDeposited(msg.sender, assetId, cid);
    }

    /**
     * @dev Process yield based on encrypted usage metrics.
     */
    function processWeightedYield(
        address lender,
        einput encryptedFactor,
        bytes calldata inputProof
    ) external onlyOwner {
        euint32 factor = TFHE.asEuint32(encryptedFactor, inputProof);
        euint32 yield = TFHE.mul(balances[lender], factor);

        balances[lender] = TFHE.add(balances[lender], yield);
        totalLiquidity = TFHE.add(totalLiquidity, yield);

        emit YieldProcessed(lender, yield);
    }

    /**
     * @dev Get encrypted balance for the caller.
     */
    function getBalance() external view returns (euint32) {
        return balances[msg.sender];
    }

    /**
     * @dev Internal helper for risk engine to adjust quality scores securely.
     */
    function _setAssetQuality(
        uint256 assetId,
        bytes calldata encryptedQuality
    ) external onlyOwner {
        // Implementation for homomorphic quality scoring
    }
}
