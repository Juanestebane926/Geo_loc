package com.eleve.inmobiliaria.dto;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

import java.math.BigDecimal;

/**
 * DTO de entrada para registrar una propiedad.
 *
 * Separar el DTO de la entidad es buena práctica: el cliente nunca expone
 * ni manipula directamente el modelo de persistencia, y aquí declaramos las
 * validaciones de entrada con Bean Validation (se activan con @Valid en el
 * controlador).
 *
 * En vez de pedir un objeto geométrico, pedimos latitud y longitud sueltas,
 * que es lo natural para un frontend de mapas (el "pin").
 */
public record PropertyRequest(

        @NotBlank(message = "El título es obligatorio")
        @Size(max = 150, message = "El título no puede superar 150 caracteres")
        String title,

        String description,

        @NotNull(message = "El precio es obligatorio")
        @Positive(message = "El precio debe ser mayor a 0")
        BigDecimal price,

        @NotNull(message = "El área es obligatoria")
        @Positive(message = "El área debe ser mayor a 0")
        BigDecimal areaHectares,

        @NotNull(message = "La latitud es obligatoria")
        @DecimalMin(value = "-90.0", message = "Latitud fuera de rango")
        @DecimalMax(value = "90.0", message = "Latitud fuera de rango")
        Double latitude,

        @NotNull(message = "La longitud es obligatoria")
        @DecimalMin(value = "-180.0", message = "Longitud fuera de rango")
        @DecimalMax(value = "180.0", message = "Longitud fuera de rango")
        Double longitude
) {
}
