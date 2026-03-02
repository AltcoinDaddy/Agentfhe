// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "fhevm/lib/TFHE.sol";
import "fhevm/config/ZamaFHEVMConfig.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title ModelFusion
 * @dev Secure model weight aggregation using fhEVM.
 */
contract ModelFusion is SepoliaZamaFHEVMConfig, Ownable {
    // Mapping of modelId => fused encrypted result
    mapping(uint256 => euint32) internal fusedModels;
    mapping(uint256 => uint256) public contributionCount;

    event ContributionAdded(
        uint256 indexed modelId,
        address indexed contributor
    );

    constructor() Ownable(msg.sender) {}

    /**
     * @dev Contribute encrypted model weights for fusion.
     */
    function contributeWeight(
        uint256 modelId,
        einput encryptedWeight,
        bytes calldata inputProof
    ) external {
        euint32 weight = TFHE.asEuint32(encryptedWeight, inputProof);
        fusedModels[modelId] = TFHE.add(fusedModels[modelId], weight);
        contributionCount[modelId]++;

        emit ContributionAdded(modelId, msg.sender);
    }

    /**
     * @dev Generate the final fused model result (homomorphic average).
     * SIMPLIFIED: Returns the sum; in production, would divide by contributionCount.
     */
    function generateFusedModel(
        uint256 modelId
    ) external view returns (euint32) {
        return fusedModels[modelId];
    }

    /**
     * @dev View fused result for a model.
     */
    function viewFusedResult(uint256 modelId) external view returns (euint32) {
        return fusedModels[modelId];
    }
}
