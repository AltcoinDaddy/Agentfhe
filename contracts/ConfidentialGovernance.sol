// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "fhevm/lib/TFHE.sol";
import "fhevm/config/ZamaFHEVMConfig.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title ConfidentialGovernance
 * @dev Secure on-chain voting using fhEVM.
 */
contract ConfidentialGovernance is SepoliaZamaFHEVMConfig, Ownable {
    // proposalId => encrypted total votes
    mapping(uint256 => euint32) internal proposalVotes;

    event VoteCast(uint256 indexed proposalId, address indexed voter);

    constructor() Ownable(msg.sender) {}

    /**
     * @dev Cast an encrypted vote for a proposal.
     * @param proposalId The ID of the proposal
     * @param encryptedVote handle of the vote value
     * @param inputProof proof for the encrypted vote
     */
    function castVote(
        uint256 proposalId,
        einput encryptedVote,
        bytes calldata inputProof
    ) external {
        euint32 vote = TFHE.asEuint32(encryptedVote, inputProof);
        proposalVotes[proposalId] = TFHE.add(proposalVotes[proposalId], vote);

        emit VoteCast(proposalId, msg.sender);
    }

    /**
     * @dev Get the encrypted result of a proposal.
     */
    function getEncryptedResult(
        uint256 proposalId
    ) external view returns (euint32) {
        return proposalVotes[proposalId];
    }
}
