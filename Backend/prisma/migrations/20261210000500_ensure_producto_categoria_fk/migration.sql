DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE contype = 'f'
      AND conrelid = 'public."Producto"'::regclass
      AND confrelid = 'public."Categoria"'::regclass
      AND conkey = ARRAY[
        (
          SELECT attnum
          FROM pg_attribute
          WHERE attrelid = 'public."Producto"'::regclass
            AND attname = 'categoriaId'
            AND NOT attisdropped
        )
      ]::smallint[]
  ) THEN
    ALTER TABLE public."Producto"
      ADD CONSTRAINT "Producto_categoriaId_fkey"
      FOREIGN KEY ("categoriaId")
      REFERENCES public."Categoria"(id);
  END IF;
END;
$$;
