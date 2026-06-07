package com.eleve.inmobiliaria.mapper;

import com.eleve.inmobiliaria.config.GeometryConfig;
import com.eleve.inmobiliaria.domain.Property;
import com.eleve.inmobiliaria.dto.PropertyRequest;
import com.eleve.inmobiliaria.dto.PropertyResponse;
import org.junit.jupiter.api.Test;
import org.locationtech.jts.geom.GeometryFactory;
import org.locationtech.jts.geom.Point;
import org.locationtech.jts.geom.PrecisionModel;

import java.math.BigDecimal;

import static org.assertj.core.api.Assertions.assertThat;

/**
 * Tests unitarios del mapper. No requieren base de datos: validan que la
 * conversión lat/lon <-> Point sea correcta, que es la parte más delicada
 * (el orden longitud/latitud es una fuente clásica de bugs geoespaciales).
 */
class PropertyMapperTest {

    private final GeometryFactory geometryFactory =
            new GeometryFactory(new PrecisionModel(), GeometryConfig.SRID_WGS84);
    private final PropertyMapper mapper = new PropertyMapper(geometryFactory);

    @Test
    void toEntity_construyePointConOrdenLonLatYSrid() {
        // Salento, Quindío
        double lat = 4.6378;
        double lon = -75.5708;
        PropertyRequest request = new PropertyRequest(
                "Finca cafetera", "Hermosa finca",
                new BigDecimal("850000000"), new BigDecimal("12.50"),
                lat, lon);

        Property entity = mapper.toEntity(request);
        Point location = entity.getLocation();

        // X = longitud, Y = latitud
        assertThat(location.getX()).isEqualTo(lon);
        assertThat(location.getY()).isEqualTo(lat);
        assertThat(location.getSRID()).isEqualTo(GeometryConfig.SRID_WGS84);
        assertThat(entity.getTitle()).isEqualTo("Finca cafetera");
    }

    @Test
    void toResponse_extraeLatLonDelPoint() {
        double lat = 4.6378;
        double lon = -75.5708;
        Point point = geometryFactory.createPoint(
                new org.locationtech.jts.geom.Coordinate(lon, lat));
        Property entity = Property.builder()
                .id(1L)
                .title("Finca")
                .price(new BigDecimal("100"))
                .areaHectares(new BigDecimal("5"))
                .location(point)
                .build();

        PropertyResponse response = mapper.toResponse(entity);

        assertThat(response.latitude()).isEqualTo(lat);
        assertThat(response.longitude()).isEqualTo(lon);
        assertThat(response.id()).isEqualTo(1L);
    }
}
