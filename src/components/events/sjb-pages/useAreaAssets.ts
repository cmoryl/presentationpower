import { useSuspenseQuery } from '@tanstack/react-query';
import { useSessionUser } from '@/hooks/use-session-user';
import { useSjbIsAdmin } from '../SjbPrivateAssets';
import { useSjbShare } from '../SjbShare';
import { set5RemovalsOptions } from '@/lib/sjb-set5-availability';
import { masterAssetRemovalsOptions } from '@/lib/sjb-master-asset-availability';
import publicAreaAssets from '@/lib/sjb-area-public.json';
import type { SjbIndexedAsset } from '@/lib/sjb-asset-shared';

const publicAssets = publicAreaAssets as SjbIndexedAsset[];

function removedByVisitor(asset: SjbIndexedAsset, removedSet5: readonly string[], removedMaster: readonly string[]) {
  if (removedMaster.includes(asset.id)) return true;
  return removedSet5.some(id => asset.id === `set5-${id}` || asset.id === `set5-${id}-vector`);
}

export function useAreaAssets() {
  const user = useSessionUser(); const share = useSjbShare(); const admin = useSjbIsAdmin();
  const { data: removedSet5 } = useSuspenseQuery(set5RemovalsOptions);
  const { data: removedMaster } = useSuspenseQuery(masterAssetRemovalsOptions);
  const staff = Boolean(user) && !share;
  const { data } = useSuspenseQuery({
    queryKey: ['sjb-area-assets', staff, admin],
    queryFn: async (): Promise<readonly SjbIndexedAsset[]> => {
      if (!staff) return publicAssets;
      const [{ indexedMasterAssets }, { sjbMasterAssets }] = await Promise.all([
        import('@/lib/sjb-asset-index'),
        import('@/lib/sjb-asset-selection'),
      ]);
      return indexedMasterAssets(sjbMasterAssets(), true, false, admin);
    },
    staleTime: 60_000,
  });
  return data.filter(asset => !removedByVisitor(asset, removedSet5, removedMaster));
}
