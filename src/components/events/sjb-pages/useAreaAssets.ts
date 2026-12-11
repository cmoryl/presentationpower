import { useSuspenseQuery } from '@tanstack/react-query';
import { useSessionUser } from '@/hooks/use-session-user';
import { useSjbIsAdmin } from '../SjbPrivateAssets';
import { useSjbShare } from '../SjbShare';
import { set5RemovalsOptions } from '@/lib/sjb-set5-availability';
import { masterAssetRemovalsOptions } from '@/lib/sjb-master-asset-availability';
import type { SjbAssetArea, SjbIndexedAsset } from '@/lib/sjb-asset-shared';

const publicAreaModules = import.meta.glob<{ default: readonly SjbIndexedAsset[] }>('../../../lib/sjb-area-public/*.json');

function removedByVisitor(asset: SjbIndexedAsset, removedSet5: readonly string[], removedMaster: readonly string[]) {
  if (removedMaster.includes(asset.id)) return true;
  return removedSet5.some(id => asset.id === `set5-${id}` || asset.id === `set5-${id}-vector`);
}

export function useAreaAssets(area: SjbAssetArea) {
  const user = useSessionUser(); const share = useSjbShare(); const admin = useSjbIsAdmin();
  const { data: removedSet5 } = useSuspenseQuery(set5RemovalsOptions);
  const { data: removedMaster } = useSuspenseQuery(masterAssetRemovalsOptions);
  const staff = Boolean(user) && !share;
  const { data } = useSuspenseQuery({
    queryKey: ['sjb-area-assets', area, staff, admin],
    queryFn: async (): Promise<readonly SjbIndexedAsset[]> => {
      if (!staff) {
        const key = `../../../lib/sjb-area-public/${area}.json`;
        const load = publicAreaModules[key];
        if (!load) throw new Error(`No public asset projection exists for ${area}`);
        return (await load()).default;
      }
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
