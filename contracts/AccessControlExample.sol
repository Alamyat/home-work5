// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/AccessControl.sol";

contract AccessControlExample is AccessControl {
    bytes32 public constant USER_ROLE = keccak256("USER_ROLE");

    constructor(address admin) {
        // Назначаем администратора
        _grantRole(DEFAULT_ADMIN_ROLE, admin);
    }

    // Админ может добавлять пользователей
    function addUser(address user) public onlyRole(DEFAULT_ADMIN_ROLE) {
        _grantRole(USER_ROLE, user);
    }

    // Действие доступно только пользователю с ролью USER_ROLE
    function doSomething() public onlyRole(USER_ROLE) {
        // Здесь можно написать любую логику
    }
}

