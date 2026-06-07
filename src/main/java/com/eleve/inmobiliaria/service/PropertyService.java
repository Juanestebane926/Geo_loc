package com.eleve.inmobiliaria.service;

import com.eleve.inmobiliaria.domain.Property;
import com.eleve.inmobiliaria.dto.NearbyPropertyResponse;
import com.eleve.inmobiliaria.dto.PropertyRequest;
import com.eleve.inmobiliaria.dto.PropertyResponse;
import com.eleve.inmobiliaria.exception.ResourceNotFoundException;
import com.eleve.inmobiliaria.mapper.PropertyMapper;
import com.eleve.inmobiliaria.repository.PropertyRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Capa de servicio: contiene la lógica de negocio y orquesta el repositorio
 * y el mapper. El controlador NO debe hablar directamente con el repositorio;
 * pasa siempre por aquí. Así la lógica es testeable y reutilizable.
 */
@Service
public class PropertyService {

    private final PropertyRepository repository;
    private final PropertyMapper mapper;

    // Inyección por constructor (recomendada): hace las dependencias
    // explícitas, permite campos 'final' y facilita los tests.
    public PropertyService(PropertyRepository repository, PropertyMapper mapper) {
        this.repository = repository;
        this.mapper = mapper;
    }

    /** Registra una nueva propiedad. */
    @Transactional
    public PropertyResponse create(PropertyRequest request) {
        Property saved = repository.save(mapper.toEntity(request));
        return mapper.toResponse(saved);
    }

    /** Lista todas las propiedades. */
    @Transactional(readOnly = true)
    public List<PropertyResponse> findAll() {
        return repository.findAll().stream()
                .map(mapper::toResponse)
                .toList();
    }

    /** Obtiene una propiedad por id o lanza 404. */
    @Transactional(readOnly = true)
    public PropertyResponse findById(Long id) {
        return repository.findById(id)
                .map(mapper::toResponse)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "No existe la propiedad con id " + id));
    }

    /**
     * Busca propiedades dentro de un radio en KILÓMETROS alrededor de un
     * punto. Convertimos km -> metros porque PostGIS (geography) trabaja en
     * metros.
     */
    @Transactional(readOnly = true)
    public List<NearbyPropertyResponse> findNearby(double lat, double lon, double radiusKm) {
        double radiusMeters = radiusKm * 1000.0;
        return repository.findNearby(lat, lon, radiusMeters).stream()
                .map(mapper::toNearbyResponse)
                .toList();
    }
}
