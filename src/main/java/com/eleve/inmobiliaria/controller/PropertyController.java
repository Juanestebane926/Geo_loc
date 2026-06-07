package com.eleve.inmobiliaria.controller;

import com.eleve.inmobiliaria.dto.NearbyPropertyResponse;
import com.eleve.inmobiliaria.dto.PropertyRequest;
import com.eleve.inmobiliaria.dto.PropertyResponse;
import com.eleve.inmobiliaria.service.PropertyService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Positive;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.net.URI;
import java.util.List;

/**
 * Controlador REST de propiedades. Expone los casos de uso del MVP.
 *
 * @RestController = @Controller + @ResponseBody (cada retorno se serializa
 * a JSON automáticamente). El controlador es "delgado": solo recibe la
 * petición, delega en el servicio y construye la respuesta HTTP.
 */
@RestController
@RequestMapping("/api/v1/properties")
@Validated
public class PropertyController {

    private final PropertyService service;

    public PropertyController(PropertyService service) {
        this.service = service;
    }

    /**
     * Registrar una nueva propiedad.
     * POST /api/v1/properties
     */
    @PostMapping
    public ResponseEntity<PropertyResponse> create(@Valid @RequestBody PropertyRequest request) {
        PropertyResponse created = service.create(request);
        // 201 Created + cabecera Location apuntando al nuevo recurso (REST).
        URI location = URI.create("/api/v1/properties/" + created.id());
        return ResponseEntity.created(location).body(created);
    }

    /**
     * Listar todas las propiedades.
     * GET /api/v1/properties
     */
    @GetMapping
    public List<PropertyResponse> findAll() {
        return service.findAll();
    }

    /**
     * Obtener una propiedad por id.
     * GET /api/v1/properties/{id}
     */
    @GetMapping("/{id}")
    public PropertyResponse findById(@PathVariable Long id) {
        return service.findById(id);
    }

    /**
     * Buscar propiedades cercanas a un punto.
     * GET /api/v1/properties/nearby?lat=4.63&lon=-75.57&radiusKm=10
     */
    @GetMapping("/nearby")
    public List<NearbyPropertyResponse> findNearby(
            @RequestParam double lat,
            @RequestParam double lon,
            @RequestParam(defaultValue = "10") @Positive double radiusKm) {
        return service.findNearby(lat, lon, radiusKm);
    }
}
