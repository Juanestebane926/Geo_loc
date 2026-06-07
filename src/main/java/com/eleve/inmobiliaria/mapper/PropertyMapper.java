package com.eleve.inmobiliaria.mapper;

import com.eleve.inmobiliaria.domain.Property;
import com.eleve.inmobiliaria.dto.NearbyPropertyResponse;
import com.eleve.inmobiliaria.dto.PropertyRequest;
import com.eleve.inmobiliaria.dto.PropertyResponse;
import com.eleve.inmobiliaria.repository.PropertyDistanceView;
import org.locationtech.jts.geom.Coordinate;
import org.locationtech.jts.geom.GeometryFactory;
import org.locationtech.jts.geom.Point;
import org.springframework.stereotype.Component;

/**
 * Convierte entre las distintas representaciones: DTO de entrada -> entidad,
 * entidad -> DTO de salida, y proyección -> DTO de búsqueda.
 *
 * Centralizar estas conversiones en un único componente mantiene el resto
 * del código limpio y evita duplicación.
 */
@Component
public class PropertyMapper {

    private final GeometryFactory geometryFactory;

    // Inyección por constructor: el GeometryFactory (bean) llega aquí
    // automáticamente. Es la forma recomendada de inyección en Spring.
    public PropertyMapper(GeometryFactory geometryFactory) {
        this.geometryFactory = geometryFactory;
    }

    /** Construye la entidad a partir del request, creando el Point. */
    public Property toEntity(PropertyRequest request) {
        // OJO: Coordinate(x, y) = (longitud, latitud).
        Point location = geometryFactory.createPoint(
                new Coordinate(request.longitude(), request.latitude()));

        return Property.builder()
                .title(request.title())
                .description(request.description())
                .price(request.price())
                .areaHectares(request.areaHectares())
                .location(location)
                .build();
    }

    /** Entidad -> DTO de salida estándar. */
    public PropertyResponse toResponse(Property property) {
        Point location = property.getLocation();
        return new PropertyResponse(
                property.getId(),
                property.getTitle(),
                property.getDescription(),
                property.getPrice(),
                property.getAreaHectares(),
                location.getY(),   // Y = latitud
                location.getX(),   // X = longitud
                property.getCreatedAt());
    }

    /** Proyección de la consulta espacial -> DTO de búsqueda por radio. */
    public NearbyPropertyResponse toNearbyResponse(PropertyDistanceView view) {
        double meters = view.getDistanceMeters();
        return new NearbyPropertyResponse(
                view.getId(),
                view.getTitle(),
                view.getDescription(),
                view.getPrice(),
                view.getAreaHectares(),
                view.getLatitude(),
                view.getLongitude(),
                meters,
                Math.round(meters / 10.0) / 100.0); // metros -> km con 2 decimales
    }
}
