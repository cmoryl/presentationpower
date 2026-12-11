ALTER TABLE public.canva_asset_sync
  ADD COLUMN IF NOT EXISTS source_updated_at timestamptz;

COMMENT ON COLUMN public.canva_asset_sync.source_updated_at IS 'Canva edit timestamp represented by the exported picture bytes; synced_at remains the publication completion time.';