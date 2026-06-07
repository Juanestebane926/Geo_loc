package com.eleve.inmobiliaria.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;
import org.locationtech.jts.geom.Point;

import java.math.BigDecimal;
import java.time.OffsetDateTime;

/**
 * Entidad que representa una propiedad inmobiliaria (finca, lote, casa
 * campestre...).
 *
 * El campo clave es {@link #location}: un Point de JTS. Hibernate Spatial
 * se encarga de traducir este objeto Java al tipo geography(Point,4326)
 * de PostGIS y viceversa, de forma transparente.
 */
@Entity
@Table(name = "property")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Property {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false, precision = 15, scale = 2)
    private BigDecimal price;

    @Column(name = "area_hectares", nullable = false, precision = 10, scale = 2)
    private BigDecimal areaHectares;

    /**
     * Ubicación geográfica del predio.
     *
     * - org.locationtech.jts.geom.Point es el tipo que entiende JTS (la
     *   librería de geometría que usa Hibernate Spatial).
     * - columnDefinition fuerza el tipo PostGIS exacto para que la
     *   validación de esquema (ddl-auto: validate) cuadre con la migración.
     *
     * Importante: un Point se construye como (x = longitud, y = latitud).
     */
    @Column(nullable = false, columnDefinition = "geography(Point,4326)")
    private Point location;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private OffsetDateTime createdAt;
}
