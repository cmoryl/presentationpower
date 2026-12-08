import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import { SJB_SELECTABLE_ASSETS } from './sjb-asset-selection';
import { logLearningSignal } from './learning.server';

export async function updateMasterAssetRemoval(
  sb: SupabaseClient<Database>,
  userId: string,
  assetIds: readonly string[],
  action: 'remove' | 'restore',
) {
  const { data: admin, error: roleError } = await sb.rpc('has_role', { _user_id: userId, _role: 'admin' });
  if (roleError || admin !== true) throw new Error('Only admins can remove or restore assets.');
  const ids = [...new Set(assetIds)];
  const registered = new Set(SJB_SELECTABLE_ASSETS.map(asset => asset.id));
  if (!ids.length || ids.some(id => !registered.has(id))) throw new Error('One or more assets are no longer registered.');

  if (action === 'remove') {
    const { error } = await sb.from('sjb_master_asset_removals').upsert(
      ids.map(asset_id => ({ asset_id })),
      { onConflict: 'asset_id', ignoreDuplicates: true },
    );
    if (error) throw new Error('The selected assets could not be removed. Please try again.');
  } else {
    const { error } = await sb.from('sjb_master_asset_removals').delete().in('asset_id', ids);
    if (error) throw new Error('The selected assets could not be restored. Please try again.');
  }

  await logLearningSignal(sb, userId, {
    source: 'edit',
    subjectType: 'master_asset',
    subjectId: ids.join(','),
    eventId: 'san-juan-bowl',
    summary: `${action === 'remove' ? 'Removed' : 'Restored'} ${ids.length} Master Assets ${ids.length === 1 ? 'item' : 'items'}`,
    detail: { operation: action, originalsPreserved: true },
  });
  return { assetIds: ids, action };
}
