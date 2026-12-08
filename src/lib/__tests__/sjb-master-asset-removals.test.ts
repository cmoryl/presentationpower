import { describe, expect, it, vi } from 'vitest';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import { updateMasterAssetRemoval } from '../sjb-master-asset-removals.server';
import { groupSjbArtwork, selectedBowlAssets, sjbMasterAssets, SJB_SELECTABLE_ASSETS } from '../sjb-asset-selection';

function client(admin: boolean) {
  const upsert = vi.fn().mockResolvedValue({ error: null });
  const inIds = vi.fn().mockResolvedValue({ error: null });
  const remove = vi.fn().mockReturnValue({ in: inIds });
  const rpc = vi.fn().mockResolvedValue({ data: admin, error: null });
  const from = vi.fn().mockReturnValue({ upsert, delete: remove });
  return { sb: { rpc, from } as unknown as SupabaseClient<Database>, upsert, rpc, remove, inIds };
}

describe('Master Assets admin removals', () => {
  const first = SJB_SELECTABLE_ASSETS[0];
  const second = SJB_SELECTABLE_ASSETS[1];
  if (!first || !second) throw new Error('Expected registered master assets.');

  it('allows an admin to bulk-remove registered files once each', async () => {
    const { sb, rpc, upsert } = client(true);
    expect(await updateMasterAssetRemoval(sb, 'admin-user', [first.id, second.id, first.id], 'remove')).toEqual({ assetIds: [first.id, second.id], action: 'remove' });
    expect(rpc).toHaveBeenCalledWith('has_role', { _user_id: 'admin-user', _role: 'admin' });
    expect(upsert).toHaveBeenCalledWith([{ asset_id: first.id }, { asset_id: second.id }], { onConflict: 'asset_id', ignoreDuplicates: true });
  });
  it('denies non-admin removal without writing', async () => {
    const { sb, upsert } = client(false);
    await expect(updateMasterAssetRemoval(sb, 'viewer-user', [first.id], 'remove')).rejects.toThrow('Only admins');
    expect(upsert).not.toHaveBeenCalled();
  });
  it('rejects unregistered asset IDs without writing', async () => {
    const { sb, upsert } = client(true);
    await expect(updateMasterAssetRemoval(sb, 'admin-user', ['not-registered'], 'remove')).rejects.toThrow('no longer registered');
    expect(upsert).not.toHaveBeenCalled();
  });
  it('allows an admin to bulk-restore removed files', async () => {
    const { sb, remove, inIds } = client(true);
    await updateMasterAssetRemoval(sb, 'admin-user', [first.id, second.id], 'restore');
    expect(remove).toHaveBeenCalled();
    expect(inIds).toHaveBeenCalledWith('asset_id', [first.id, second.id]);
  });
  it('removes files from browsing and custom ZIP selection without deleting registry entries', () => {
    const available = sjbMasterAssets([], [first.id]);
    expect(available.some(asset => asset.id === first.id)).toBe(false);
    expect(selectedBowlAssets([first.id], available)).toEqual([]);
    expect(SJB_SELECTABLE_ASSETS.some(asset => asset.id === first.id)).toBe(true);
  });
  it('keeps other file versions visible when only one grouped file is removed', () => {
    const grouped = groupSjbArtwork(SJB_SELECTABLE_ASSETS).find(item => item.assets.length > 1);
    if (!grouped) throw new Error('Expected a grouped artwork preview.');
    const removed = grouped.assets[0];
    if (!removed) throw new Error('Expected a grouped file.');
    const remaining = groupSjbArtwork(sjbMasterAssets([], [removed.id])).find(item => item.key === grouped.key);
    expect(remaining?.assets.map(asset => asset.id)).toEqual(grouped.assets.slice(1).map(asset => asset.id));
  });
});
