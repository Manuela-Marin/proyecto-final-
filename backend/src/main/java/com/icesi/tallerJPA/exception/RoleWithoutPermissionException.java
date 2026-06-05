package com.icesi.tallerJPA.exception;

public class RoleWithoutPermissionException extends RuntimeException {
    public RoleWithoutPermissionException(String message) {
        super(message);
    }
}