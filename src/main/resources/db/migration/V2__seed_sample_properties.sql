-- =====================================================================
-- V2: Datos de ejemplo (propiedades rurales en Colombia) para poder
-- probar las búsquedas por radio sin tener que registrar a mano.
-- ST_MakePoint recibe (longitud, latitud) -> ¡en ese orden!
-- =====================================================================

INSERT INTO property (title, description, price, area_hectares, location) VALUES
('Finca cafetera en Salento',
 'Hermosa finca productora de café cerca al Valle del Cocora.',
 850000000, 12.50,
 ST_SetSRID(ST_MakePoint(-75.5708, 4.6378), 4326)),

('Lote campestre vereda La Honda',
 'Lote plano con quebrada propia, ideal para casa de descanso.',
 220000000, 3.20,
 ST_SetSRID(ST_MakePoint(-75.6810, 4.5339), 4326)),  -- cerca de Armenia

('Casa campestre en Filandia',
 'Casa rural con vista a la cordillera y bosque nativo.',
 540000000, 5.00,
 ST_SetSRID(ST_MakePoint(-75.6611, 4.6749), 4326)),

('Hacienda ganadera en Montería',
 'Amplia hacienda con pastos mejorados y bodegas.',
 1900000000, 80.00,
 ST_SetSRID(ST_MakePoint(-75.8814, 8.7479), 4326));  -- lejos (Córdoba)
