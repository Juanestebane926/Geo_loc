package com.eleve.inmobiliaria;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Punto de entrada de la aplicación.
 *
 * @SpringBootApplication combina tres anotaciones:
 *  - @Configuration: la clase puede definir beans.
 *  - @EnableAutoConfiguration: Spring Boot configura todo automáticamente
 *    según las dependencias del classpath (Tomcat, JPA, DataSource...).
 *  - @ComponentScan: escanea este paquete y los hijos buscando componentes
 *    (@Service, @Repository, @RestController) para registrarlos en el
 *    contenedor de inyección de dependencias.
 */
@SpringBootApplication
public class EleveInmobiliariaApplication {

    public static void main(String[] args) {
        SpringApplication.run(EleveInmobiliariaApplication.class, args);
    }
}
