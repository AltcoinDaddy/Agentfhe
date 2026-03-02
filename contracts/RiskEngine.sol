// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "fhevm/lib/TFHE.sol";
import "fhevm/config/ZamaFHEVMConfig.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title RiskEngine
 * @dev Confidential risk assessment using homomorphic comparisons.
 */
contract RiskEngine is SepoliaZamaFHEVMConfig, Ownable {
    constructor() Ownable(msg.sender) {}

    /**
     * @dev Check if an encrypted score meets a threshold without revealing the score.
     * @param encryptedScore handle of the score
     * @param inputProof proof for the encrypted score
     * @param threshold Public threshold for comparison
     * @return result Encrypted boolean result
     */
    function isQualified(
        einput encryptedScore,
        bytes calldata inputProof,
        uint32 threshold
    ) external returns (ebool result) {
        euint32 score = TFHE.asEuint32(encryptedScore, inputProof);
        result = TFHE.gt(score, threshold);
    }

    /**
     * @dev Compute aggregate risk score from multiple encrypted inputs.
     */
    function computeAggregateScore(
        einput[] calldata handles,
        bytes calldata inputProof
    ) external returns (euint32 aggregate) {
        aggregate = TFHE.asEuint32(0);
        for (uint i = 0; i < handles.length; i++) {
            aggregate = TFHE.add(
                aggregate,
                TFHE.asEuint32(handles[i], inputProof)
            );
        }
    }
}
