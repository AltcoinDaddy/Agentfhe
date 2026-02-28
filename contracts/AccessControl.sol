// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@fhevm/solidity/lib/FHE.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title AccessControl
 * @dev Manages encrypted access rights for AI assets.
 * Uses ebool to store whether a user has permission to access an asset.
 */
contract AccessControl is Ownable {
    // Mapping of Asset ID => User Address => Encrypted Permission Status
    mapping(uint256 => mapping(address => ebool)) internal permissions;

    event AccessGranted(uint256 indexed assetId, address indexed user);
    event AccessRevoked(uint256 indexed assetId, address indexed user);

    constructor() Ownable(msg.sender) {}

    /**
     * @dev Grant encrypted access to an asset.
     * @param assetId The ID of the asset.
     * @param user The address of the user.
     * @param permission Encrypted permission status.
     */
    function setAccess(
        uint256 assetId,
        address user,
        ebool permission
    ) external onlyOwner {
        permissions[assetId][user] = permission;
        emit AccessGranted(assetId, user);
    }

    /**
     * @dev Check if a user has access to an asset (encrypted).
     * This result can be used in downstream FHE computations.
     */
    function hasAccess(
        uint256 assetId,
        address user
    ) external view returns (ebool) {
        return permissions[assetId][user];
    }

    /**
     * @dev Get encrypted access handle for self.
     */
    function viewSelfAccess(uint256 assetId) external view returns (ebool) {
        return permissions[assetId][msg.sender];
    }
}
