package com.eleve.inmobiliaria.exception;

/**
 * Excepción de dominio para cuando un recurso solicitado no existe.
 * El GlobalExceptionHandler la traduce a un HTTP 404.
 */
public class ResourceNotFoundException extends RuntimeException {

    public ResourceNotFoundException(String message) {
        super(message);
    }
}
