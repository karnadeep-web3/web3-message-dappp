// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract HelloWeb3 {
    address public owner;
    string public message;

    event MessageUpdated(string oldMessage, string newMessage);

    constructor(string memory _msg) {
        owner = msg.sender;
        message = _msg;
    }

    modifier onlyOwner() {
        require(msg.sender == owner, "Not owner");
        _;
    }

    function updateMessage(string memory newMessage) public onlyOwner {
        emit MessageUpdated(message, newMessage);
        message = newMessage;
    }

    function greet() public view returns (string memory) {
        return message;
    }
}

