package com.routerhealth.backend.exception;

public class RouterNotFoundException extends RuntimeException {
    public RouterNotFoundException(String message) {
        super(message);
    }
}
