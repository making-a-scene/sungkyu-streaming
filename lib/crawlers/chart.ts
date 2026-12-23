import type { ChartEntry, ChartResult } from '../../src/data/charts';

export type { ChartEntry, ChartResult };

export type ArtistFilter = string | readonly string[];
const DEFAULT_ARTISTS = ['김성규', '인피니트'];

export function joinArtists(names: (string | undefined)[] = []) {
  // 멜론은 같은 아티스트 목록을 화면용과 숨김용으로 두 번 제공한다.
  const artists = names.map(name => name?.replace(/\s+/g, ' ').trim()).filter(Boolean);
  return Array.from(new Set(artists)).join(', ');
}

export function chartResult(
  chartName: string,
  entries: ChartEntry[],
  artists: ArtistFilter = DEFAULT_ARTISTS,
): ChartResult {
  const targets = typeof artists === 'string' ? [artists] : artists;
  return {
    chart_name: chartName,
    artist_ranks: entries.filter(entry => targets.some(name => name && entry.artist.includes(name))),
  };
}

export function albumInfo(name: unknown, imageUrl: unknown) {
  // 지니의 //image.genie.co.kr/... 주소도 HTTPS로 저장한다.
  const url = typeof imageUrl === 'string' ? imageUrl.trim().replace(/^\/\//, 'https://') : '';
  return {
    albumName: typeof name === 'string' ? name.trim() || undefined : undefined,
    albumArt: url.startsWith('https://') ? url : undefined,
  };
}
