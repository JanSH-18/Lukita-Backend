ALTER TABLE lukita.usuarios
  ADD COLUMN IF NOT EXISTS rol VARCHAR(20) NOT NULL DEFAULT 'usuario';

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conname = 'usuarios_rol_check'
      AND conrelid = 'lukita.usuarios'::regclass
  ) THEN
    ALTER TABLE lukita.usuarios
      ADD CONSTRAINT usuarios_rol_check CHECK (rol IN ('usuario', 'admin'));
  END IF;
END;
$$;
