package com.eleve.inmobiliaria.dto;

import java.math.BigDecimal;

/**
 * DTO de salida para la búsqueda por radio.
 *
 * Es como PropertyResponse pero añade la distancia (en metros y en km)
 * desde el punto de búsqueda, útil para mostrar "a 2.3 km de ti".
 */
public record NearbyPropertyResponse(
        Long id,
        String title,
        String description,
        BigDecimal price,
        BigDecimal areaHectares,
        double latitude,
        double longitude,
        double distanceMeters,
        double distanceKm
) {
}
