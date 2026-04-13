-- ============================================================
-- Migración: tabla para tokens de recuperación de contraseña
-- Ejecutar UNA VEZ en la base de datos resterp
-- ============================================================

CREATE TABLE IF NOT EXISTS password_reset_tokens (
  id          SERIAL PRIMARY KEY,
  usuario_id  INTEGER NOT NULL REFERENCES usuarios(id_usuarios) ON DELETE CASCADE,
  token       VARCHAR(8) NOT NULL,          -- código de 6-8 dígitos visible en pantalla
  expira_en   TIMESTAMPTZ NOT NULL DEFAULT (NOW() + INTERVAL '15 minutes'),
  usado       BOOLEAN NOT NULL DEFAULT FALSE,
  creado_en   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Índice para búsquedas rápidas por token
CREATE INDEX IF NOT EXISTS idx_prt_token ON password_reset_tokens(token);

-- Índice para limpiar tokens viejos
CREATE INDEX IF NOT EXISTS idx_prt_expira ON password_reset_tokens(expira_en);
