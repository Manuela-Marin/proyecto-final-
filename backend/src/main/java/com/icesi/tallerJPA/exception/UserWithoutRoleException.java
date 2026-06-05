package com.icesi.tallerJPA.exception;

public class UserWithoutRoleException extends RuntimeException {
    public UserWithoutRoleException(String message) {
        super(message);
    }
}