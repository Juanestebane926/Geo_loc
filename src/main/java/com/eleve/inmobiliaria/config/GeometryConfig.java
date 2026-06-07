package com.eleve.inmobiliaria.config;

import org.locationtech.jts.geom.GeometryFactory;
import org.locationtech.jts.geom.PrecisionModel;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * Expone un {@link GeometryFactory} como bean reutilizable e inyectable.
 *
 * El factory se configura con el SRID 4326 (WGS84). Así, cada Point que
 * creemos llevará ya marcado el sistema de referencia correcto y coincidirá
 * con la columna geography(Point,4326) de la base de datos.
 *
 * Crear el factory una sola vez (es thread-safe) y reutilizarlo es buena
 * práctica en lugar de instanciarlo en cada llamada.
 */
@Configuration
public class GeometryConfig {

    public static final int SRID_WGS84 = 4326;

    @Bean
    public GeometryFactory geometryFactory() {
        return new GeometryFactory(new PrecisionModel(), SRID_WGS84);
    }
}
