ALTER TABLE negocio_sistema ADD COLUMN IF NOT EXISTS extra_fields TEXT NULL;
ALTER TABLE aplicaciones_sistema ADD COLUMN IF NOT EXISTS extra_fields TEXT NULL;
ALTER TABLE infraestructura_servidor ADD COLUMN IF NOT EXISTS extra_fields TEXT NULL;
ALTER TABLE informacion_bd ADD COLUMN IF NOT EXISTS extra_fields TEXT NULL;
ALTER TABLE infra_red_balanceo ADD COLUMN IF NOT EXISTS extra_fields TEXT NULL;
ALTER TABLE seguridad_bd ADD COLUMN IF NOT EXISTS extra_fields TEXT NULL;
