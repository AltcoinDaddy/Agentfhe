// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "fhevm/lib/TFHE.sol";
import "fhevm/config/ZamaFHEVMConfig.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title AccessControl
 * @dev Manages encrypted access rights for AI assets.
 */
contract AccessControl is SepoliaZamaFHEVMConfig, Ownable {
    // Mapping of Asset ID => User Address => Encrypted Permission Status
    mapping(uint256 => mapping(address => ebool)) internal permissions;

    event AccessGranted(uint256 indexed assetId, address indexed user);
    event AccessRevoked(uint256 indexed assetId, address indexed user);

    constructor() Ownable(msg.sender) {}

    /**
     * @dev Grant access to an asset using encrypted permission.
     */
    function setAccess(
        uint256 assetId,
        address user,
        einput permission,
        bytes calldata inputProof
    ) external {
        permissions[assetId][user] = TFHE.asEbool(permission, inputProof);
        emit AccessGranted(assetId, user);
    }

    /**
     * @dev Check if a user has access to an asset (returns ebool).
     */
    function hasAccess(
        uint256 assetId,
        address user
    ) external view returns (ebool) {
        return permissions[assetId][user];
    }

    /**
     * @dev Get access status for self.
     */
    function viewSelfAccess(uint256 assetId) external view returns (ebool) {
        return permissions[assetId][msg.sender];
    }
}
