// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@fhevm/solidity/lib/FHE.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title ModelFusion
 * @dev Enables homomorphic averaging of multiple encrypted model weights.
 * This contract demonstrates how multiple agents can contribute to a global model
 * without revealing their individual refined weights.
 */
contract ModelFusion is Ownable {
    // Mapping of Fusion ID => Index => Encrypted Weight
    mapping(uint256 => mapping(uint256 => euint32)) internal fusionWeights;
    // Mapping of Fusion ID => Number of weight sets contributed
    mapping(uint256 => uint256) public contributionCount;

    event WeightContributed(
        uint256 indexed fusionId,
        address indexed agent,
        uint256 index
    );
    event FusionResultGenerated(uint256 indexed fusionId);

    constructor() Ownable(msg.sender) {}

    /**
     * @dev Add an encrypted weight set to a fusion process.
     * @param fusionId The ID of the fusion session.
     */
    function contributeWeight(
        uint256 fusionId,
        euint32 encryptedWeight
    ) external {
        uint256 index = contributionCount[fusionId];
        fusionWeights[fusionId][index] = encryptedWeight;
        contributionCount[fusionId] = index + 1;
        emit WeightContributed(fusionId, msg.sender, index);
    }

    /**
     * @dev Homomorphically average the contributed weights.
     * Average = Sum(weights) / Count
     * @param fusionId The ID of the fusion session.
     */
    function generateFusedModel(uint256 fusionId) external returns (euint32) {
        uint256 count = contributionCount[fusionId];
        require(count > 0, "No contributions");

        euint32 sum = fusionWeights[fusionId][0];
        for (uint256 i = 1; i < count; i++) {
            sum = FHE.add(sum, fusionWeights[fusionId][i]);
        }

        return FHE.div(sum, uint32(count));
    }

    /**
     * @dev Get the fused result handle.
     */
    function viewFusedResult(uint256 fusionId) external returns (euint32) {
        return this.generateFusedModel(fusionId);
    }
}
