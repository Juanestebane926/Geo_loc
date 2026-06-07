package com.eleve.inmobiliaria.repository;

import java.math.BigDecimal;

/**
 * Proyección de Spring Data (interface-based projection).
 *
 * Spring Data crea automáticamente una implementación que mapea cada
 * columna del SELECT nativo a estos getters por nombre (alias). Nos sirve
 * para devolver, además de los datos de la propiedad, la DISTANCIA
 * calculada en la consulta, que no es un campo de la entidad.
 */
public interface PropertyDistanceView {

    Long getId();

    String getTitle();

    String getDescription();

    BigDecimal getPrice();

    BigDecimal getAreaHectares();

    Double getLatitude();

    Double getLongitude();

    /** Distancia en metros desde el punto de búsqueda hasta la propiedad. */
    Double getDistanceMeters();
}
