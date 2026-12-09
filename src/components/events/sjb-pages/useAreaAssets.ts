import { useSuspenseQuery } from '@tanstack/react-query';
import { useSessionUser } from '@/hooks/use-session-user';
import { useSjbIsAdmin } from '../SjbPrivateAssets';
import { useSjbShare } from '../SjbShare';
import { set5RemovalsOptions } from '@/lib/sjb-set5-availability';
import { masterAssetRemovalsOptions } from '@/lib/sjb-master-asset-availability';
import { sjbMasterAssets } from '@/lib/sjb-asset-selection';
import { indexedMasterAssets } from '@/lib/sjb-asset-index';
export function useAreaAssets() {
  const user = useSessionUser(); const share = useSjbShare(); const admin = useSjbIsAdmin();
  const { data: removedSet5 } = useSuspenseQuery(set5RemovalsOptions);
  const { data: removedMaster } = useSuspenseQuery(masterAssetRemovalsOptions);
  return indexedMasterAssets(sjbMasterAssets(removedSet5, removedMaster), Boolean(user), share, admin).filter(asset => !removedMaster.includes(asset.id));
}
