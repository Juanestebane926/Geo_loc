package com.eleve.inmobiliaria.repository;

import com.eleve.inmobiliaria.domain.Property;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repositorio de propiedades.
 *
 * Al extender JpaRepository ya obtenemos gratis save, findById, findAll,
 * deleteById, etc. Solo añadimos la consulta espacial personalizada.
 */
@Repository
public interface PropertyRepository extends JpaRepository<Property, Long> {

    /**
     * Busca propiedades dentro de un radio (en metros) alrededor de un punto.
     *
     * Usamos SQL NATIVO porque aprovechamos funciones específicas de PostGIS:
     *
     *  - ST_MakePoint(:lon, :lat) construye el punto de referencia.
     *  - ::geography lo convierte a geografía para que la distancia se mida
     *    en METROS reales sobre la superficie terrestre.
     *  - ST_DWithin(a, b, radio): devuelve true si a y b están a <= radio.
     *    Es la función eficiente: usa el índice GiST y NO calcula la
     *    distancia exacta de todas las filas, solo filtra por el radio.
     *  - ST_Distance(...) calcula la distancia exacta solo de las filas que
     *    ya pasaron el filtro, para poder ordenarlas y mostrarlas.
     *
     * Ordenamos por distancia ascendente: lo más cercano primero, ideal
     * para pintar pines en el mapa.
     */
    @Query(value = """
            SELECT
                p.id                              AS id,
                p.title                           AS title,
                p.description                     AS description,
                p.price                           AS price,
                p.area_hectares                   AS areaHectares,
                ST_Y(p.location::geometry)        AS latitude,
                ST_X(p.location::geometry)        AS longitude,
                ST_Distance(
                    p.location,
                    ST_SetSRID(ST_MakePoint(:lon, :lat), 4326)::geography
                )                                 AS distanceMeters
            FROM property p
            WHERE ST_DWithin(
                p.location,
                ST_SetSRID(ST_MakePoint(:lon, :lat), 4326)::geography,
                :radiusMeters
            )
            ORDER BY distanceMeters ASC
            """, nativeQuery = true)
    List<PropertyDistanceView> findNearby(
            @Param("lat") double latitude,
            @Param("lon") double longitude,
            @Param("radiusMeters") double radiusMeters);
}
