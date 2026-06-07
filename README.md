# eLeVé Inmobiliaria — API REST Geoespacial

API REST (MVP) para una plataforma inmobiliaria cuyo núcleo es **100% geoespacial**:
las propiedades rurales (fincas, lotes, casas campestres) no tienen dirección oficial,
así que se ubican con un **pin en el mapa** (latitud/longitud) en lugar de un formulario
de dirección de texto.

---

## 1. Arquitectura y decisiones técnicas

### ¿Por qué PostgreSQL + PostGIS?

El requisito central es **buscar propiedades dentro de un radio de X km** de forma rápida
y precisa. Esto descarta el modelo tradicional de texto (calle/carrera/barrio).

- **PostgreSQL** es la base relacional open-source más robusta y con mejor soporte
  geoespacial del mercado.
- **PostGIS** es la extensión que convierte a PostgreSQL en una base de datos espacial
  de primer nivel: añade tipos geográficos (`Point`, `Polygon`), funciones de distancia
  reales sobre la curvatura de la Tierra (`ST_DWithin`, `ST_Distance`) e **índices
  espaciales GiST** que hacen que las búsquedas por radio sigan siendo veloces aunque
  haya millones de registros.

> Alternativas como MongoDB tienen índices `2dsphere`, pero perderíamos la solidez
> transaccional y las relaciones (usuarios, agentes, fotos…) que una inmobiliaria sí
> necesita. PostGIS nos da **lo mejor de ambos mundos**: SQL relacional + potencia GIS.

### ¿`geography` o `geometry`?

Usamos el tipo **`geography(Point, 4326)`**:

- `4326` es el SRID de **WGS84**, el sistema de coordenadas de los GPS y de Google/Mapbox.
- `geography` calcula distancias **en metros reales** sobre el elipsoide terrestre, sin
  que nosotros tengamos que reproyectar coordenadas. Para "propiedades a ≤ 10 km" es
  exactamente lo que queremos.

### ¿Qué dependencias de Spring?

- **Spring Web** → controladores REST.
- **Spring Data JPA / Hibernate** → ORM.
- **Hibernate Spatial** → la pieza clave: enseña a Hibernate a mapear el tipo Java
  `org.locationtech.jts.geom.Point` (librería **JTS**) a la columna PostGIS y viceversa.
- **Driver PostgreSQL**.
- **Flyway** → migraciones versionadas; crea la extensión PostGIS, la tabla y el índice
  de forma reproducible.
- **Bean Validation** → validación declarativa de la entrada (`@NotNull`, `@Positive`…).
- **SpringDoc OpenAPI** → Swagger UI para probar sin Postman.
- **Lombok** → reduce boilerplate (getters/setters/builder).

### Estructura del proyecto (arquitectura en capas)

```
controller  ->  service  ->  repository  ->  PostGIS
     |             |
    dto          mapper  (DTO  <->  entidad / Point)
```

| Capa | Responsabilidad |
|------|-----------------|
| **controller** | Recibe HTTP, valida entrada, delega y arma la respuesta. "Delgado". |
| **service** | Lógica de negocio y transacciones. Único que orquesta repos/mappers. |
| **repository** | Acceso a datos. Aquí vive la consulta espacial nativa. |
| **domain** | La entidad JPA `Property` con el campo `Point location`. |
| **dto** | Objetos de entrada/salida (records). El cliente nunca ve la entidad. |
| **mapper** | Conversión DTO ⇄ entidad, incluida la construcción del `Point`. |
| **exception** | Manejo centralizado de errores (RFC 7807 `ProblemDetail`). |

---

## 2. Casos de uso (endpoints)

Base: `http://localhost:8080/api/v1/properties`

| Método | Ruta | Descripción |
|--------|------|-------------|
| `POST` | `/` | Registrar una propiedad (incluye lat/lon del pin) |
| `GET`  | `/` | Listar todas las propiedades |
| `GET`  | `/{id}` | Obtener una propiedad |
| `GET`  | `/nearby?lat=&lon=&radiusKm=` | **Buscar propiedades en un radio (km)** |

Swagger UI: `http://localhost:8080/swagger-ui.html`

---

## 3. Cómo ejecutarlo en local

### Requisitos
- Java 21, Maven 3.9+, Docker.

### Paso 1 — Levantar la base de datos (PostGIS)
```bash
docker compose up -d
```
Esto arranca PostgreSQL 16 + PostGIS 3.4 en `localhost:5432` (db/usuario/clave:
`eleve` / `eleve` / `eleve_secret`).

### Paso 2 — Arrancar la API
```bash
mvn spring-boot:run
```
Al arrancar, **Flyway** crea la extensión PostGIS, la tabla `property`, el índice
espacial y carga 4 propiedades de ejemplo.

---

## 4. Probar la API (cURL)

**Registrar una propiedad**
```bash
curl -X POST http://localhost:8080/api/v1/properties \
  -H "Content-Type: application/json" \
  -d '{
        "title": "Finca en Pereira",
        "description": "Lote con nacimiento de agua",
        "price": 320000000,
        "areaHectares": 4.5,
        "latitude": 4.8133,
        "longitude": -75.6961
      }'
```

**Listar todas**
```bash
curl http://localhost:8080/api/v1/properties
```

**Buscar cercanas** — propiedades a ≤ 30 km de Armenia (Quindío):
```bash
curl "http://localhost:8080/api/v1/properties/nearby?lat=4.5339&lon=-75.6811&radiusKm=30"
```
Devuelve cada propiedad con su `distanceMeters` y `distanceKm`, ordenadas de la más
cercana a la más lejana — listo para pintar pines en el mapa.

---

## 5. Notas de mentoría (para retomar Spring)

- **Inyección de dependencias por constructor**: en vez de `new` o `@Autowired` en
  campos, declaramos las dependencias en el constructor y Spring las inyecta. Permite
  campos `final`, deja claras las dependencias y facilita los tests.
- **DTO ≠ entidad**: nunca exponemos la entidad JPA directamente. El DTO define el
  contrato de la API y nos protege de filtrar detalles internos o de acoplar el JSON a
  la base de datos.
- **El "gotcha" geoespacial #1**: un `Point` se construye como `(x = longitud,
  y = latitud)`, ¡al revés de como solemos decir "lat, lon"! En PostGIS `ST_MakePoint`
  también es `(lon, lat)`. Por eso hay un test dedicado a verificar este orden.
- **`ddl-auto: validate`**: dejamos que **Flyway** sea el dueño del esquema e Hibernate
  solo verifica que las entidades cuadren. Evita que dos mecanismos peleen por crear
  tablas.
- **`ST_DWithin` vs `ST_Distance`**: `ST_DWithin` es el que *filtra* usando el índice
  (rápido); `ST_Distance` se usa solo sobre los ya filtrados para ordenar. Calcular la
  distancia de toda la tabla sería lento.
- **Proyecciones de Spring Data** (`PropertyDistanceView`): permiten devolver columnas
  calculadas (la distancia) que no existen en la entidad, sin inventar una entidad falsa.

---

## 6. Próximos pasos sugeridos (post-MVP)
- Autenticación (Spring Security + JWT) y dueños/agentes de cada propiedad.
- Paginación en el listado y en la búsqueda por radio.
- Fotos de la propiedad (almacenamiento de objetos + URLs).
- Búsqueda dentro de un **polígono** dibujado en el mapa (`ST_Within`).
- Tests de integración con **Testcontainers** (levanta PostGIS real en cada build).
