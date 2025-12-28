// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract OutageProof {
    struct Outage {
        string zone;
        uint256 startTime;
        uint256 endTime;
        bytes32[] affectedUsers;
    }

    Outage[] public outages;

    function reportOutage(
        string memory _zone,
        uint256 _start,
        uint256 _end,
        bytes32[] memory _users
    ) public {
        outages.push(Outage(_zone, _start, _end, _users));
    }

    function verifyUser(bytes32 userHash) public view returns (bool) {
        for (uint i = 0; i < outages.length; i++) {
            for (uint j = 0; j < outages[i].affectedUsers.length; j++) {
                if (outages[i].affectedUsers[j] == userHash) {
                    return true;
                }
            }
        }
        return false;
    }
}
