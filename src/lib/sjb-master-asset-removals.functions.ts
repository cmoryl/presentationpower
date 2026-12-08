import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';

export const listMasterAssetRemovals = createServerFn({ method: 'GET' }).handler(async () => {
  const { set5PublicClient } = await import('./sjb-set5-removals.server');
  const { data, error } = await set5PublicClient().from('sjb_master_asset_removals').select('asset_id');
  if (error) throw new Error('Asset availability cannot be checked. Please try again.');
  return (data ?? []).map(row => row.asset_id);
});

export const updateMasterAssetRemovals = createServerFn({ method: 'POST' })
  .middleware([requireSupabaseAuth])
  .inputValidator((raw: unknown) => z.object({
    assetIds: z.array(z.string().min(1).max(200)).min(1).max(500),
    action: z.enum(['remove', 'restore']),
  }).parse(raw))
  .handler(async ({ data, context }) => {
    const { updateMasterAssetRemoval } = await import('./sjb-master-asset-removals.server');
    return updateMasterAssetRemoval(context.supabase, context.userId, data.assetIds, data.action);
  });
