import { canonicalBowlPointers } from './sjb-asset-canonical';
import pieces from './sjb-illustrator-pieces.json';
import master from '@/assets/sjb-illustrator-pieces/san-juan-bowl-master-assets-v2.zip.asset.json';
import pack from '@/assets/sjb-illustrator-pieces/illustrator-pieces-v2.zip.asset.json';
const pointers = canonicalBowlPointers(import.meta.glob<{ url: string }>('../assets/sjb-illustrator-pieces/*.asset.json', { eager: true, import: 'default' }));
const url = (file: string) => pointers[`../assets/sjb-illustrator-pieces/${file}.asset.json`]?.url ?? '';
export const SJB_MASTER_ASSET_ZIP = master.url;
export const SJB_ILLUSTRATOR_PIECE_ZIP = pack.url;
export const SJB_ILLUSTRATOR_PIECES = pieces.map(p => ({ ...p, url: url(p.svg), image: url(p.preview) }));