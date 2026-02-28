// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@fhevm/solidity/lib/FHE.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title ConfidentialGovernance
 * @dev Allows encrypted voting on pool parameters.
 * Only the owner can trigger the final decryption of the aggregate result.
 */
contract ConfidentialGovernance is Ownable {
    // Mapping of proposal ID to encrypted "Yes" vote count
    mapping(uint256 => euint32) internal yesVotes;
    // Mapping of proposal ID to encrypted "No" vote count
    mapping(uint256 => euint32) internal noVotes;

    // Track who has voted to prevent double voting
    mapping(uint256 => mapping(address => bool)) public hasVoted;

    event VoteCast(uint256 indexed proposalId, address indexed voter);
    event ProposalLaunched(uint256 indexed proposalId, string description);

    constructor() Ownable(msg.sender) {}

    /**
     * @dev Cast an encrypted vote.
     * @param proposalId ID of the proposal.
     * @param vote Encrypted vote (1 for Yes, 0 for No).
     */
    function castVote(uint256 proposalId, euint32 vote) external {
        require(!hasVoted[proposalId][msg.sender], "Already voted");

        // Homomorphically add to Yes/No buckets
        // yesVotes = yesVotes + vote
        // noVotes = noVotes + (1 - vote)
        yesVotes[proposalId] = FHE.add(yesVotes[proposalId], vote);

        euint32 one = FHE.asEuint32(1);
        euint32 antiVote = FHE.sub(one, vote);
        noVotes[proposalId] = FHE.add(noVotes[proposalId], antiVote);

        hasVoted[proposalId][msg.sender] = true;
        emit VoteCast(proposalId, msg.sender);
    }

    /**
     * @dev Get encrypted result handles for a proposal.
     */
    function getEncryptedResult(
        uint256 proposalId
    ) external view returns (euint32 yes, euint32 no) {
        yes = yesVotes[proposalId];
        no = noVotes[proposalId];
    }
}
