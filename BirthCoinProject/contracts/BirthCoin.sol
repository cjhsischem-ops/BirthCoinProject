// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract BirthCoin {
    mapping(address => uint256) public balances;

    function claimMonthlyCoin() public {
        balances[msg.sender] += 100 ether;
    }

    function getBalance(address user) public view returns (uint256) {
        return balances[user];
    }
}
