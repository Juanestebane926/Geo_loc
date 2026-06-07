package com.eleve.inmobiliaria.dto;

import java.math.BigDecimal;
import java.time.OffsetDateTime;

/**
 * DTO de salida estándar de una propiedad.
 *
 * Devolvemos latitud/longitud como números planos (no el Point interno),
 * que es justo lo que el frontend necesita para colocar el pin en el mapa.
 */
public record PropertyResponse(
        Long id,
        String title,
        String description,
        BigDecimal price,
        BigDecimal areaHectares,
        double latitude,
        double longitude,
        OffsetDateTime createdAt
) {
}
