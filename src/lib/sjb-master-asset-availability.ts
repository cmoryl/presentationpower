import { queryOptions } from '@tanstack/react-query';
import { listMasterAssetRemovals } from './sjb-master-asset-removals.functions';

export const masterAssetRemovalsOptions = queryOptions({
  queryKey: ['sjb-master-asset-removals'],
  queryFn: () => listMasterAssetRemovals(),
  staleTime: 0,
  refetchInterval: 30_000,
});
